export const modalTemplate = (modalcontent) => `<style>
    :host {
        position: fixed;
        display: flex;
        top:0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        z-index: 1000;
        background-color: rgba(5, 6, 9, 0.72);
    }
    .modaldiv {
        margin: auto;
        text-align: center;
        padding: 24px;
        background-color: #12141a;
        border: 1px solid #2a2f3a;
        color: #e6e8ec;
        font-family: inherit;
        font-size: 16px;
        max-width: 800px;
        border-radius: 12px;
        box-shadow: 0 12px 32px rgba(0,0,0,0.5);
    }
    button, textarea, select {
        font-family: inherit;
        background-color: #1a1d23;
        border: 1px solid #2a2f3a;
        color: #e6e8ec;
        padding: 10px 14px;
        font-size: 16px;
        border-radius: 8px;
        white-space: nowrap;
        margin: 2px;
        user-select: none;
        cursor: pointer;
    }
    button:hover, select:hover { background-color: #22262e; border-color: #3a3f4d; }
    textarea {
        width: 80%;
        height: 80px;
        background-color: #0b0d10;
        color: #e6e8ec;
    }
    select { min-width: 240px; }
    h3 { margin: 0 0 12px 0; font-size: 18px; }
    p { margin: 8px 0; color: #9aa3b2; }
</style>
<div class="modaldiv">
    ${modalcontent}
</div>`;