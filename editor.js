(() => {
  const editor = document.getElementById('editor');
  const sourceView = document.getElementById('source-view');

  const toolbar = document.querySelector('.toolbar');
  const blockFormatSelect = document.getElementById('block-format');
  const foreColorInput = document.getElementById('fore-color');
  const backColorInput = document.getElementById('back-color');
  const pastePlainToggle = document.getElementById('paste-plain-toggle');

  const toggleSourceBtn = document.getElementById('toggle-source');
  const exportHtmlBtn = document.getElementById('export-html');

  const imageFileInput = document.getElementById('image-file-input');

  const wordCountEl = document.getElementById('word-count');
  const charCountEl = document.getElementById('char-count');
  const selectionInfoEl = document.getElementById('selection-info');

  document.execCommand('defaultParagraphSeparator', false, 'p');

  function exec(command, value = null) {
    editor.focus();
    document.execCommand(command, false, value);
    updateState();
    updateCounts();
  }

  function applyBlock(tag) {
    if (tag === 'pre') {
      // For code block, wrap selection in <pre><code>
      // First attempt to set PRE block
      document.execCommand('formatBlock', false, 'pre');
      // Ensure a code element exists
      const sel = window.getSelection();
      if (sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        let container = range.commonAncestorContainer;
        if (container.nodeType === Node.TEXT_NODE) container = container.parentElement;
        const pre = container.closest ? container.closest('pre') : null;
        if (pre && pre.firstElementChild?.tagName !== 'CODE') {
          const code = document.createElement('code');
          while (pre.firstChild) code.appendChild(pre.firstChild);
          pre.appendChild(code);
        }
      }
    } else if (tag === 'blockquote') {
      document.execCommand('formatBlock', false, 'blockquote');
    } else if (tag === 'p') {
      document.execCommand('formatBlock', false, 'p');
    } else if (tag === 'h1' || tag === 'h2' || tag === 'h3') {
      document.execCommand('formatBlock', false, tag);
    }
    updateState();
  }

  function getSelectionBlockTag() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return 'p';
    let node = sel.anchorNode;
    if (node && node.nodeType === Node.TEXT_NODE) node = node.parentElement;
    while (node && node !== editor) {
      const tag = node.tagName?.toLowerCase();
      if (tag === 'p' || tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'blockquote' || tag === 'pre') {
        return tag;
      }
      node = node.parentElement;
    }
    return 'p';
  }

  function updateCounts() {
    const text = editor.innerText || '';
    const words = text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
    const chars = text.replace(/\s/g, '').length;
    wordCountEl.textContent = String(words);
    charCountEl.textContent = String(chars);
  }

  function updateSelectionInfo() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      selectionInfoEl.textContent = '—';
      return;
    }
    const isCollapsed = sel.isCollapsed;
    selectionInfoEl.textContent = isCollapsed ? 'Caret' : 'Range';
  }

  function updateState() {
    const buttons = toolbar.querySelectorAll('button[data-command]');
    buttons.forEach(btn => {
      const cmd = btn.getAttribute('data-command');
      let active = false;
      try {
        active = document.queryCommandState(cmd);
      } catch (e) {
        active = false;
      }
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) btn.classList.add('active'); else btn.classList.remove('active');
    });

    // Block select
    const currentBlock = getSelectionBlockTag();
    if (blockFormatSelect.value !== currentBlock) {
      blockFormatSelect.value = currentBlock;
    }
  }

  // Toolbar clicks for execCommand buttons
  toolbar.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target) return;

    const cmd = target.getAttribute('data-command');
    const action = target.getAttribute('data-action');

    if (cmd) {
      exec(cmd);
      e.preventDefault();
      return;
    }

    if (action) {
      switch (action) {
        case 'createLink':
          createLink();
          break;
        case 'unlink':
          exec('unlink');
          break;
        case 'insertImageUrl':
          insertImageByUrl();
          break;
        case 'insertTable':
          insertTablePrompt();
          break;
        default:
          break;
      }
      e.preventDefault();
    }
  });

  // Block format change
  blockFormatSelect.addEventListener('change', () => {
    applyBlock(blockFormatSelect.value);
  });

  // Color pickers
  foreColorInput.addEventListener('input', () => {
    exec('foreColor', foreColorInput.value);
  });
  backColorInput.addEventListener('input', () => {
    // hiliteColor for Firefox, backColor for others
    if (!document.queryCommandSupported('hiliteColor')) {
      exec('backColor', backColorInput.value);
    } else {
      exec('hiliteColor', backColorInput.value);
    }
  });

  // Image from file
  imageFileInput.addEventListener('change', () => {
    const file = imageFileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl === 'string') {
        insertImageHtml(`<img src="${dataUrl}" alt="" />`);
      }
      imageFileInput.value = '';
    };
    reader.readAsDataURL(file);
  });

  function createLink() {
    const url = prompt('Enter URL');
    if (!url) return;
    exec('createLink', url);
  }

  function insertImageByUrl() {
    const url = prompt('Enter image URL');
    if (!url) return;
    insertImageHtml(`<img src="${url}" alt="" />`);
  }

  function insertImageHtml(html) {
    editor.focus();
    document.execCommand('insertHTML', false, html);
    updateCounts();
  }

  function insertTablePrompt() {
    const rows = parseInt(prompt('Rows?', '2') || '0', 10);
    const cols = parseInt(prompt('Columns?', '2') || '0', 10);
    if (!rows || !cols) return;
    const table = createTableHtml(rows, cols);
    editor.focus();
    document.execCommand('insertHTML', false, table);
  }

  function createTableHtml(rows, cols) {
    let html = '<table><tbody>';
    for (let r = 0; r < rows; r++) {
      html += '<tr>';
      for (let c = 0; c < cols; c++) {
        html += '<td> </td>';
      }
      html += '</tr>';
    }
    html += '</tbody></table>';
    return html;
  }

  // Toggle source view
  toggleSourceBtn.addEventListener('click', () => {
    if (sourceView.style.display === 'block') {
      // Apply HTML back to editor
      editor.innerHTML = sourceView.value;
      sourceView.style.display = 'none';
      editor.style.display = 'block';
      toggleSourceBtn.classList.remove('active');
      editor.focus();
    } else {
      sourceView.value = editor.innerHTML;
      sourceView.style.display = 'block';
      editor.style.display = 'none';
      toggleSourceBtn.classList.add('active');
      sourceView.focus();
    }
    updateCounts();
  });

  // Export HTML
  exportHtmlBtn.addEventListener('click', () => {
    const html = prettifyHtml(editor.innerHTML);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });

  function prettifyHtml(html) {
    // Basic pretty-print by re-parsing and serializing with indentation
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(`<div>${html}</div>`, 'text/html');
      const root = doc.body.firstElementChild;
      return formatNode(root, 0).join('\n');
    } catch {
      return html;
    }
  }

  function formatNode(node, depth) {
    const indent = '  '.repeat(depth);
    const lines = [];
    node.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent?.replace(/\s+/g, ' ').trim();
        if (text) lines.push(indent + text);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const el = child;
        const tag = el.tagName.toLowerCase();
        const attrs = [...el.attributes].map(a => `${a.name}="${a.value}"`).join(' ');
        const open = attrs ? `<${tag} ${attrs}>` : `<${tag}>`;
        const close = `</${tag}>`;
        const hasChildren = el.childNodes.length > 0;
        if (!hasChildren) {
          lines.push(indent + open + close);
        } else {
          lines.push(indent + open);
          lines.push(...formatNode(el, depth + 1));
          lines.push(indent + close);
        }
      }
    });
    return lines;
  }

  // Keyboard shortcuts
  editor.addEventListener('keydown', (e) => {
    const isAccel = e.ctrlKey || e.metaKey;
    if (isAccel && !e.shiftKey) {
      if (e.key === 'b' || e.key === 'B') { e.preventDefault(); exec('bold'); }
      if (e.key === 'i' || e.key === 'I') { e.preventDefault(); exec('italic'); }
      if (e.key === 'u' || e.key === 'U') { e.preventDefault(); exec('underline'); }
      if (e.key === 'k' || e.key === 'K') { e.preventDefault(); createLink(); }
      if (e.key === 'z' || e.key === 'Z') { /* allow native undo */ }
      if (e.key === 'y' || e.key === 'Y') { /* allow native redo */ }
    }
    if ((e.ctrlKey || e.metaKey) && e.shiftKey) {
      if (e.key === 'x' || e.key === 'X') { e.preventDefault(); exec('strikeThrough'); }
    }

    // Tab handling for lists
    if (e.key === 'Tab') {
      const inList = isInsideTag('li');
      if (inList) {
        e.preventDefault();
        if (e.shiftKey) exec('outdent'); else exec('indent');
      }
    }
  });

  function isInsideTag(tag) {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return false;
    let node = sel.anchorNode;
    if (node?.nodeType === Node.TEXT_NODE) node = node.parentElement;
    while (node && node !== editor) {
      if (node.tagName?.toLowerCase() === tag) return true;
      node = node.parentElement;
    }
    return false;
  }

  // Paste handling
  editor.addEventListener('paste', (e) => {
    if (!pastePlainToggle.checked) return;
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, text);
  });

  // Track selection changes to update toolbar state and selection info
  document.addEventListener('selectionchange', () => {
    if (!document.contains(editor)) return;
    if (sourceView.style.display === 'block') return;
    updateState();
    updateSelectionInfo();
  });

  // Initial content and state
  editor.innerHTML = '<p><strong>Welcome!</strong> This is a lightweight rich text editor. Start typing…</p>';
  updateCounts();
  updateState();

})();
