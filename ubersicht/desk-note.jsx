// Desk note: one sticky note on the desktop.
// Drag the title bar to move. Click the title to rename, click the body to type.
// Title, text and position are saved in localStorage.
export const command = "";
export const refreshFrequency = false;

const TEXT_KEY = "desk-note-v1";
const TITLE_KEY = "desk-note-title-v1";
const POS_KEY = "desk-note-pos-v1";
const DEFAULT_POS = { left: 40, top: 60 };

// Wrapper is a zero-size anchor; the note positions itself inside it.
export const className = `
  left: 0;
  top: 0;
`;

const loadPos = () => {
  try {
    return JSON.parse(localStorage.getItem(POS_KEY)) || DEFAULT_POS;
  } catch (e) {
    return DEFAULT_POS;
  }
};

const setupNote = (el) => {
  if (!el || el.dataset.loaded) return;
  el.dataset.loaded = "1";
  const pos = loadPos();
  el.style.left = pos.left + "px";
  el.style.top = pos.top + "px";
};

const loadInto = (key, fallback) => (el) => {
  if (el && !el.dataset.loaded) {
    el.dataset.loaded = "1";
    el.innerText = localStorage.getItem(key) || fallback;
  }
};

const beginTitleEdit = (titleEl) => {
  titleEl.contentEditable = "true";
  titleEl.style.cursor = "text";
  titleEl.focus();
  const range = document.createRange();
  range.selectNodeContents(titleEl);
  range.collapse(false);
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
};

const endTitleEdit = (e) => {
  e.currentTarget.contentEditable = "false";
  e.currentTarget.style.cursor = "grab";
};

// Drag by the whole title bar. A click without movement edits the title.
const startDrag = (e) => {
  const titleEl = e.currentTarget.querySelector("[data-title]");
  if (titleEl.isContentEditable && e.target === titleEl) return; // editing: let the caret work
  const note = e.currentTarget.closest("[data-note]");
  const startX = e.clientX;
  const startY = e.clientY;
  const startLeft = note.offsetLeft;
  const startTop = note.offsetTop;
  const clickedTitle = e.target === titleEl;
  let moved = false;

  const onMove = (ev) => {
    const dx = ev.clientX - startX;
    const dy = ev.clientY - startY;
    if (!moved && Math.hypot(dx, dy) < 4) return;
    moved = true;
    note.style.left = Math.max(0, startLeft + dx) + "px";
    note.style.top = Math.max(0, startTop + dy) + "px";
  };
  const onUp = () => {
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseup", onUp);
    if (moved) {
      localStorage.setItem(
        POS_KEY,
        JSON.stringify({ left: note.offsetLeft, top: note.offsetTop })
      );
    } else if (clickedTitle) {
      beginTitleEdit(titleEl);
    }
  };
  document.addEventListener("mousemove", onMove);
  document.addEventListener("mouseup", onUp);
  e.preventDefault();
};

// Title is one line: Enter confirms instead of adding a newline.
const titleKeyDown = (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    e.currentTarget.blur();
  }
};

export const render = () => (
  <div
    data-note="1"
    ref={setupNote}
    style={{
      position: "absolute",
      width: 260,
      background: "#fff4a8",
      color: "#3a3320",
      font: '15px/1.4 -apple-system, "SF Pro Text", sans-serif',
      borderRadius: 4,
      boxShadow: "0 6px 18px rgba(0, 0, 0, 0.25)",
      transform: "rotate(-1.5deg)",
    }}
  >
    <div
      onMouseDown={startDrag}
      title="Drag to move, click title to rename"
      style={{
        display: "flex",
        alignItems: "center",
        height: 32,
        background: "#f0dd6e",
        borderRadius: "4px 4px 0 0",
        cursor: "grab",
        userSelect: "none",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          flex: "none",
        }}
      >
        <span
          style={{
            display: "block",
            width: 12,
            height: 18,
            margin: "7px 10px",
            backgroundImage:
              "radial-gradient(circle, rgba(58, 51, 32, 0.75) 1.6px, transparent 1.8px)",
            backgroundSize: "6px 6px",
          }}
        />
      </div>
      <div
        data-title="1"
        spellCheck={false}
        ref={loadInto(TITLE_KEY, "Note")}
        onKeyDown={titleKeyDown}
        onBlur={endTitleEdit}
        onInput={(e) => localStorage.setItem(TITLE_KEY, e.currentTarget.innerText)}
        style={{
          flex: 1,
          minWidth: 0,
          height: 32,
          lineHeight: "32px",
          padding: "0 12px 0 0",
          fontWeight: 600,
          whiteSpace: "nowrap",
          overflow: "hidden",
          outline: "none",
          cursor: "grab",
          userSelect: "text",
        }}
      />
    </div>
    <div
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      ref={loadInto(TEXT_KEY, "Click to write a note")}
      onInput={(e) => localStorage.setItem(TEXT_KEY, e.currentTarget.innerText)}
      style={{
        outline: "none",
        minHeight: 120,
        padding: "12px 16px 16px",
        whiteSpace: "pre-wrap",
        cursor: "text",
      }}
    />
  </div>
);
