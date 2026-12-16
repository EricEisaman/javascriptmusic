export default /*html*/ `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.18/codemirror.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.18/addon/dialog/dialog.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.18/addon/lint/lint.css">
<link rel="stylesheet" type="text/css" href="codemirror-monokai.css">
<link rel="stylesheet" type="text/css" href="style.css">
<div id="appcontainer">
  <style>
    .toolbar, .subtoolbar { display: flex !important; flex-wrap: nowrap !important; align-items: center; gap: 6px; overflow-x: auto; white-space: nowrap; }
    .toolbar label, .subtoolbar label { display: inline-flex !important; align-items: center; gap: 6px; color: #e6e8ec !important; font-size: 13px; white-space: nowrap !important; flex-shrink: 0; }
    .toolbar label span, .subtoolbar label span { display: inline !important; color: inherit !important; }
    .toolbar button, .subtoolbar button, .toolbar input, .subtoolbar input, .toolbar select, .subtoolbar select { flex-shrink: 0; }
    #appcontainer.visualizer-on .editors { background: rgba(11,13,16,0.55) !important; }
    #appcontainer.visualizer-on .editor { background: rgba(13,15,19,0.55) !important; }
    #appcontainer.visualizer-on .CodeMirror { background: rgba(13,15,19,0.55) !important; }
    #appcontainer.shader-on .editors,
    #appcontainer.shader-on .editor,
    #appcontainer.shader-on .CodeMirror,
    #appcontainer.shader-on .CodeMirror-scroll,
    #appcontainer.shader-on .CodeMirror-sizer,
    #appcontainer.shader-on .CodeMirror-lines {
      background: rgba(13,15,19,0.55) !important;
      background-color: rgba(13,15,19,0.55) !important;
    }
    /* Custom quality checkboxes */
    #appcontainer input[type="checkbox"] {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      min-width: 18px;
      min-height: 18px;
      margin: 0;
      padding: 0;
      border-radius: 5px;
      border: 1.5px solid #3a3f4a;
      background: #1a1d24;
      box-shadow: inset 0 1px 2px rgba(0,0,0,0.45);
      cursor: pointer;
      position: relative;
      flex-shrink: 0;
      vertical-align: middle;
      transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, transform 0.12s ease;
    }
    #appcontainer input[type="checkbox"]:hover {
      border-color: #6b7280;
      background: #22262f;
    }
    #appcontainer input[type="checkbox"]:active {
      transform: scale(0.94);
    }
    #appcontainer input[type="checkbox"]:checked {
      background: linear-gradient(135deg, #4f7cff 0%, #7a5cff 100%);
      border-color: transparent;
      box-shadow: 0 2px 8px rgba(79,124,255,0.35), inset 0 1px 0 rgba(255,255,255,0.2);
    }
    #appcontainer input[type="checkbox"]:checked::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: 10px;
      height: 6px;
      border-left: 2.2px solid #fff;
      border-bottom: 2.2px solid #fff;
      transform: translate(-50%, -60%) rotate(-45deg);
    }
    #appcontainer input[type="checkbox"]:focus-visible {
      outline: 2px solid #4f7cff;
      outline-offset: 2px;
    }
    #appcontainer input[type="checkbox"]:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .toolbar label:hover input[type="checkbox"], .subtoolbar label:hover input[type="checkbox"] {
      border-color: #6b7280;
    }
  
    /* Top buttons must stay visible */
    .toolbar button, .subtoolbar button {
      color: #e6e8ec !important;
      background: #1a1d24 !important;
      border: 1px solid #2a2e38 !important;
      opacity: 1 !important;
      visibility: visible !important;
    }
    .toolbar button svg, .subtoolbar button svg {
      fill: #e6e8ec !important;
      stroke: #e6e8ec !important;
      color: #e6e8ec !important;
    }
    .toolbar button img, .subtoolbar button img {
      filter: invert(1) brightness(1.6) !important;
    }
    .toolbar button span, .subtoolbar button span {
      color: inherit !important;
    }
    #startaudioworkletbutton, #startaudioworkletbutton * {
      color: #e6e8ec !important;
    }
    /* Shader background must stay behind editors but above host */
    #glCanvas {
      z-index: 0 !important;
      opacity: 1 !important;
      display: block !important;
      pointer-events: none !important;
      position: absolute !important;
    }
    .editors, .editor {
      position: relative;
      z-index: 1;
    }
    #appcontainer.visualizer-on .editors,
    #appcontainer.visualizer-on .editor,
    #appcontainer.visualizer-on .CodeMirror,
    #appcontainer.visualizer-on .CodeMirror-scroll,
    #appcontainer.visualizer-on .CodeMirror-sizer,
    #appcontainer.visualizer-on .CodeMirror-lines,
    #appcontainer.visualizer-on .CodeMirror-gutters,
    #appcontainer.visualizer-on .CodeMirror-gutter {
      background: rgba(13,15,19,0.55) !important;
      background-color: rgba(13,15,19,0.55) !important;
    }
  
    /* Virtual keyboard must stay readable */
    #vkeyboardinputelement, #virtualkeyboard, input[placeholder="Virtual keyboard"], #virtualkeyboardinput {
      color: #e6e8ec !important;
      background: #1a1d24 !important;
      opacity: 1 !important;
      -webkit-text-fill-color: #e6e8ec !important;
    }
    #vkeyboardinputelement::placeholder, #virtualkeyboard::placeholder, input[placeholder="Virtual keyboard"]::placeholder, #virtualkeyboardinput::placeholder {
      color: #c8cdd6 !important;
      opacity: 1 !important;
    }
    #vkeyboardinputelement:disabled, #virtualkeyboard:disabled, input[placeholder="Virtual keyboard"]:disabled {
      color: #e6e8ec !important;
      opacity: 1 !important;
      -webkit-text-fill-color: #e6e8ec !important;
    }

    /* No shader panel, no overlap */
    #shadereditor { display: none !important; width: 0 !important; min-width: 0 !important; max-width: 0 !important; flex: 0 0 0 !important; overflow: hidden !important; visibility: hidden !important; }
    .editors { display: flex !important; flex-direction: row !important; flex-wrap: nowrap !important; overflow: hidden !important; }
    .editor { flex: 1 1 0 !important; min-width: 0 !important; max-width: none !important; overflow: hidden !important; position: relative !important; }
  </style>
  <div class="toolbar">
    <button id="startaudiobutton" onclick="startaudio()" disabled title="start synth">&#x25B6;</button>
    <button id="stopaudiobutton" onclick="stopaudio()" title="stop synth" style="display: none">&#9724;</button>
    <button id="savesongbutton" disabled title="save song (clears recorded data)">&#x1f4be;</button>
    <button onclick="insertRecording()" title="insert recording at cursor" style="height: 31px">&#128203;</button>

    <label>
      <select id="midichannelmappingselection" title="select instrument"
        onchange="currentMidiChannelMapping=this.value">
      </select>
    </label>

    <input id="vkeyboardinputelement" title="use your computer keyboard to play notes" placeholder="Virtual keyboard" />

    <label title="toggle sequencer">
      <input id="toggleSongPlayCheckbox" type="checkbox" checked onclick="toggleSongPlay(this.checked)" />
      <span>sequencer</span>
    </label>

    &nbsp;

    <label title="toggle screen and audio capture">
      <input id="toggleCaptureCheckbox" type="checkbox" onclick="toggleCapture(this.checked)" />
      <span>capture</span>
    </label>

    &nbsp;

    <label title="toggle visualizer">
      <input id="toggleVisualizerCheckbox" type="checkbox" checked onclick="toggleVisualizer(this.checked)" />
      <span>visualizer</span>
    </label>

    &nbsp;

    <label title="optimize AssemblyScript on save (slower compile, faster wasm — needed for heavy DSPs like master_me)">
      <input id="toggleOptimizeAsCheckbox" type="checkbox" />
      <span>Optimize AssemblyScript</span>
    </label>

    <div style="flex-grow: 1"></div>
    <button id="exportbutton" onclick="compileSong(true)" title="Export">&#x21E9;</button>
  </div>
  <br />
  <div id="subtoolbar1" class="subtoolbar">
    <label title="song editor">
      <input type="checkbox" id="songeditortogglecheckbox" checked onclick="toggleEditors('editor', this.checked)" />
      <span>song</span>
    </label>
    <label title="synth editor">
      <input type="checkbox" id="syntheditortogglecheckbox" checked
        onclick="toggleEditors('assemblyscripteditor', this.checked)" />
      <span>synth</span>
    </label>
    <label title="presets">
      <input type="checkbox" id="preseteditortogglecheckbox" onclick="toggleEditors('presetsui', this.checked)" />
      <span>presets</span>
    </label>
    <label title="shader">
      <input type="checkbox" id="shadereditortogglecheckbox" onclick="toggleBackgroundShader(this.checked)" />
      <span>shader</span>
    </label>
    <label title="faust dsp editor">
      <input type="checkbox" id="fausteditortogglecheckbox" onclick="toggleEditors('fausteditor', this.checked)" />
      <span>faust</span>
    </label>
    <span style="flex-grow: 1"></span>
    <label title="studio agent (AI assistant)">
      <input type="checkbox" id="studioagenttogglecheckbox" onclick="toggleStudioAgent(this.checked)" />
      <span>agent</span>
    </label>
  </div>
  <div class="editors">
    <div id="editor" class="editor"></div>
    <div id="assemblyscripteditor" class="editor"></div>
    <div id="presetsui" class="editor" style="display: none"><span>Not available</span></div>
    <div id="shadereditor" class="editor"></div>
    <div id="fausteditor" class="editor" style="display: none">
      <div class="fausteditortoolbar" style="display: flex; gap: 4px; padding: 4px; align-items: center; background: #2d2d2d; color: #ddd;">
        <label style="font-size: 12px;">file:
          <select id="faustfileselect"></select>
        </label>
        <button id="faustnewfilebutton" style="font-size: 12px;">New file…</button>
        <span style="flex-grow: 1"></span>
        <span id="faustsavestatus" style="font-size: 12px; color: #aaa;"></span>
      </div>
      <div id="faustcodemirror" style="flex-grow: 1; height: calc(100% - 32px);"></div>
    </div>
  </div>

  <div id="studioagentpanel" style="display: none">
    <div class="sa-statusbar">
      <div id="studioagentstatus" class="sa-status">agent: connecting…</div>
      <button type="button" id="studioagentaccount" title="use your own NEAR AI account for the studio agent">NEAR AI account</button>
    </div>
    <div id="studioagentlog" class="sa-log"></div>
    <form id="studioagentform" class="sa-form">
      <textarea id="studioagentinput" rows="2"
        placeholder="Ask the studio agent…  e.g. 'make a song with a four-on-the-floor beat and a bassline'"></textarea>
      <button type="submit" id="studioagentsend">Send</button>
      <button type="button" id="studioagentstop" style="display: none"
        title="stop the current turn — the music keeps playing">Stop</button>
    </form>
  </div>

  <div id="errormessages">
    <button style="position: absolute; right: 10px" onclick="this.parentElement.style.display='none'">close</button
      onclick="this.parent.style.display='none'">
    <span></span>
  </div>
  <script>
    window.visualizeNoteOn = function () { }
  </script>
  <canvas id="glCanvas" style="position: absolute;
        bottom: 20px;
        top: 20px;
        left: 0px;
        right: 0px;
        width: 100%;
        height: 100%;
        z-index: 0"></canvas>

  <input id="timeindicator" type="range" value="0" min="0" max="180000" />

  <div class="footer">
    <span id="copyrighttoyear" style="display: none"></span>
    <span style="flex-grow: 1"></span>
    <span id="timespan"></span>
  </div>
</div>
`;