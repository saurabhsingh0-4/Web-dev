async function autoType() {
  try {
    // Clipboard से code पढ़ो
    const text = await navigator.clipboard.readText();

    // 1️⃣ Try Monaco editor (fastest)
    if (window.monaco && monaco.editor) {
        const models = monaco.editor.getModels();
        if (models.length) {
            models[0].setValue(text);  // instant paste
            const mEl = document.querySelector(".monaco-editor");
            if (mEl) mEl.focus();
            return;
        }
    }

    // 2️⃣ Fallback: .view-lines
    const editor = document.querySelector(".view-lines");
    if (editor) {
        editor.focus();
        document.execCommand("selectAll", false, null);
        document.execCommand("insertText", false, text); // instant insert
        return;
    }

    alert("LeetCode editor नहीं मिला 😕");
  } catch (err) {
    alert("Clipboard read नहीं हो पाया ❌\n" + err);
  }
}

// Shortcut: Ctrl+Shift+V
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.code === "KeyV") {
    e.preventDefault();
    autoType();
  }
});

// Optional: auto paste on page load
// window.addEventListener("load", () => {
//   setTimeout(autoType, 1500); // wait editor load
// });
