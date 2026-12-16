import { getGLContext } from './glcontext.js';
"use strict";
const fragmentShaderSource = `
precision mediump float;
uniform vec2 resolution;
uniform float uTime;
uniform float uLevel;
void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    vec2 p = uv - 0.5;
    p.x *= resolution.x / resolution.y;
    float t = uTime * 0.22;
    float w1 = sin(p.x * 3.0 + t + sin(p.y * 4.0 - t * 1.3));
    float w2 = sin(p.y * 5.0 - t * 0.8 + sin(p.x * 2.0 + t));
    float plasma = 0.5 + 0.5 * sin(w1 + w2 + sin(length(p) * 4.0 - t * 1.5));
    float barGlow = smoothstep(0.0, 0.22, uv.y) * 0.12;
    float vig = 1.0 - dot(p, p) * 0.55;
    vec3 deep = vec3(0.02, 0.03, 0.07);
    vec3 mid = vec3(0.10, 0.18, 0.45);
    vec3 hi = vec3(0.45, 0.65, 1.0);
    vec3 col = mix(deep, mid, plasma);
    col = mix(col, hi, pow(plasma, 3.0) * 0.35);
    col += vec3(0.15, 0.25, 0.55) * barGlow;
    col *= vig;
    col *= (0.55 + uLevel * 1.1);
    col += vec3(0.10, 0.20, 0.45) * uLevel * plasma;
    col += 0.012 * sin(uv.y * resolution.y * 1.5 + t * 10.0);
    gl_FragColor = vec4(col, 1.0);
}`;

const vertexShaderSource = `
attribute vec4 a_position;
void main() {
    gl_Position = a_position;
}
`;

const targetNoteStates = new Array(128).fill(-1);
const synthState = new Float32Array(64).fill(0);
let animationFrameRequest = null;
let gl;
let currentTimeSeconds;
let useDefaultVisualizer = true;
let timeUniformLocation = null;
let resolutionUniformLocation = null;
let levelUniformLocation = null;
let visualizerProgram = null;
let visualizerPositionLocation = null;
let backgroundBuffer = null;
let noteBuffer = null;
let currentLevel = 0;
const visualizerStartTime = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;

const backgroundPositions = new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, 1, 0]);

const positions = new Float32Array(128 * 9);
export function clearPositions() {
    for (let note = 0; note < 128; note++) {
        const x = ((note * 2) / 128) - 1;
        const ndx = note * 9;
        positions[ndx] = x - 0.1;
        positions[ndx + 1] = -1;
        positions[ndx + 2] = 1;
        positions[ndx + 3] = x;
        positions[ndx + 4] = -1;
        positions[ndx + 5] = 1;
        positions[ndx + 6] = x + 0.1;
        positions[ndx + 7] = -1;
        positions[ndx + 8] = 1;
    }
}
clearPositions();

export async function initVisualizer(componentRoot) {
    const canvas = componentRoot.querySelector("#glCanvas");
    canvas.style.opacity = "1";
    canvas.style.display = "block";
    canvas.style.zIndex = "0";
    canvas.style.pointerEvents = "none";
    gl = getGLContext(canvas);
    gl.clearColor(0.0, 0.0, 0.0, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    setupShaders();
    if (useDefaultVisualizer && !animationFrameRequest) {
        animationFrameRequest = requestAnimationFrame(repaint);
    }
    const appContainer = componentRoot.querySelector("#appcontainer");
    if (appContainer) appContainer.classList.add('visualizer-on');
}

function setupShaders() {
    function createShader(gl, type, source) {
        var shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        var success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
        if (success) {
            return shader;
        }
        gl.deleteShader(shader);
    }
    function createProgram(gl, vertexShader, fragmentShader) {
        var program = gl.createProgram();
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        var success = gl.getProgramParameter(program, gl.LINK_STATUS);
        if (success) {
            return program;
        }
        gl.deleteProgram(program);
    }
    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
    const program = createProgram(gl, vertexShader, fragmentShader);
    visualizerProgram = program;
    gl.useProgram(program);
    resolutionUniformLocation = gl.getUniformLocation(program, "resolution");
    timeUniformLocation = gl.getUniformLocation(program, "uTime");
    levelUniformLocation = gl.getUniformLocation(program, "uLevel");
    if (resolutionUniformLocation) {
        gl.uniform2f(resolutionUniformLocation, gl.canvas.width || 1, gl.canvas.height || 1);
    }
    if (timeUniformLocation) {
        gl.uniform1f(timeUniformLocation, 0.0);
    }
    if (levelUniformLocation) {
        gl.uniform1f(levelUniformLocation, 0.0);
    }
    visualizerPositionLocation = gl.getAttribLocation(program, "a_position");
    backgroundBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, backgroundBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, backgroundPositions, gl.STATIC_DRAW);
    noteBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, noteBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(visualizerPositionLocation);
}

function repaint() {
    animationFrameRequest = null;
    if (!gl || !useDefaultVisualizer) return;
    const canvas = gl.canvas;
    if (canvas && canvas.clientWidth > 0 && canvas.width !== canvas.clientWidth) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
    }
    for (let noteIndex = 0; noteIndex < 128; noteIndex++) {
        const levelIndex = noteIndex * 9 + 4;
        if (targetNoteStates[noteIndex] > positions[levelIndex]) {
            const inc = (targetNoteStates[noteIndex] - positions[levelIndex]) / 2;
            positions[levelIndex] += inc;
        } else if (positions[levelIndex] > -1) {
            positions[levelIndex] -= 0.02;
        }
    }
    let sum = 0;
    let count = 0;
    for (let n = 0; n < 128; n++) {
        if (targetNoteStates[n] > -1) {
            sum += (targetNoteStates[n] + 1) / 2;
            count++;
        }
    }
    const targetLevel = count ? sum / count : 0;
    currentLevel += (targetLevel - currentLevel) * 0.2;
    if (visualizerProgram) gl.useProgram(visualizerProgram);
    if (resolutionUniformLocation) {
        gl.uniform2f(resolutionUniformLocation, gl.canvas.width || 1, gl.canvas.height || 1);
    }
    if (timeUniformLocation) {
        const now = (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000;
        gl.uniform1f(timeUniformLocation, now - visualizerStartTime);
    }
    if (levelUniformLocation) {
        gl.uniform1f(levelUniformLocation, currentLevel);
    }
    if (backgroundBuffer) {
        gl.bindBuffer(gl.ARRAY_BUFFER, backgroundBuffer);
        gl.vertexAttribPointer(visualizerPositionLocation, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    if (noteBuffer) {
        gl.bindBuffer(gl.ARRAY_BUFFER, noteBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
        gl.vertexAttribPointer(visualizerPositionLocation, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, positions.length / 3);
    }
    animationFrameRequest = requestAnimationFrame(repaint);
}

export function visualizeNoteOn(note, velocity) {
    targetNoteStates[note] = ((velocity / 127) * 2 - 1);
    if (useDefaultVisualizer && !animationFrameRequest) {
        animationFrameRequest = requestAnimationFrame(repaint);
    }
}

export function clearVisualization() {
    targetNoteStates.fill(-1);
    synthState.fill(0);
}

export function getTargetNoteStates() {
    return targetNoteStates;
}

export function setSynthState(values) {
    for (let i = 0; i < synthState.length && i < values.length; i++) {
        synthState[i] = values[i];
    }
}

export function getSynthState() {
    return synthState;
}

if (typeof window !== 'undefined') {
    window.getSynthState = getSynthState;
}

export function setCurrentTimeSeconds(timeSeconds) {
    currentTimeSeconds = timeSeconds;
}

export function getCurrentTimeSeconds() {
    return currentTimeSeconds;
}

export function setUseDefaultVisualizer(state) {
    useDefaultVisualizer = state;
    if (state) {
        setupShaders();
        if (!animationFrameRequest) {
            animationFrameRequest = requestAnimationFrame(repaint);
        }
    } else if (animationFrameRequest) {
        cancelAnimationFrame(animationFrameRequest);
        animationFrameRequest = null;
    }
}

export function getUseDefaultVisualizer() {
    return useDefaultVisualizer;
}
