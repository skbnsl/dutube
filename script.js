class RichTextEditor {
    constructor() {
        this.editor = document.getElementById('editor');
        this.toolbar = document.querySelector('.toolbar');
        this.history = [];
        this.historyIndex = -1;
        this.maxHistorySize = 50;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.saveState();
        this.updateToolbar();
    }

    setupEventListeners() {
        // Toolbar button clicks
        this.toolbar.addEventListener('click', (e) => {
            if (e.target.classList.contains('toolbar-btn')) {
                const command = e.target.dataset.command;
                if (command) {
                    this.executeCommand(command);
                }
            }
        });

        // Heading select
        const headingSelect = document.getElementById('headingSelect');
        headingSelect.addEventListener('change', (e) => {
            this.formatBlock(e.target.value);
        });

        // Color pickers
        document.getElementById('textColor').addEventListener('change', (e) => {
            this.executeCommand('foreColor', e.target.value);
        });

        document.getElementById('backgroundColor').addEventListener('change', (e) => {
            this.executeCommand('backColor', e.target.value);
        });

        // Link button
        document.getElementById('linkBtn').addEventListener('click', () => {
            this.showLinkModal();
        });

        // Export buttons
        document.getElementById('exportHtml').addEventListener('click', () => {
            this.exportContent('html');
        });

        document.getElementById('exportText').addEventListener('click', () => {
            this.exportContent('text');
        });

        // Editor events
        this.editor.addEventListener('input', () => {
            this.saveState();
            this.updateToolbar();
        });

        this.editor.addEventListener('keyup', () => {
            this.updateToolbar();
        });

        this.editor.addEventListener('mouseup', () => {
            this.updateToolbar();
        });

        // Modal events
        this.setupModalEvents();
    }

    setupKeyboardShortcuts() {
        this.editor.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + B for bold
            if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
                e.preventDefault();
                this.executeCommand('bold');
            }
            // Ctrl/Cmd + I for italic
            else if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
                e.preventDefault();
                this.executeCommand('italic');
            }
            // Ctrl/Cmd + U for underline
            else if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
                e.preventDefault();
                this.executeCommand('underline');
            }
            // Ctrl/Cmd + Z for undo
            else if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
                e.preventDefault();
                this.undo();
            }
            // Ctrl/Cmd + Y or Ctrl/Cmd + Shift + Z for redo
            else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
                e.preventDefault();
                this.redo();
            }
            // Ctrl/Cmd + K for link
            else if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.showLinkModal();
            }
        });
    }

    setupModalEvents() {
        const modal = document.getElementById('linkModal');
        const closeBtn = document.querySelector('.close');
        const insertBtn = document.getElementById('insertLink');
        const cancelBtn = document.getElementById('cancelLink');

        closeBtn.addEventListener('click', () => {
            this.hideLinkModal();
        });

        cancelBtn.addEventListener('click', () => {
            this.hideLinkModal();
        });

        insertBtn.addEventListener('click', () => {
            this.insertLink();
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.hideLinkModal();
            }
        });

        // Handle Enter key in modal inputs
        document.getElementById('linkUrl').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.insertLink();
            }
        });

        document.getElementById('linkText').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.insertLink();
            }
        });
    }

    executeCommand(command, value = null) {
        document.execCommand(command, false, value);
        this.editor.focus();
        this.updateToolbar();
    }

    formatBlock(tag) {
        document.execCommand('formatBlock', false, tag);
        this.editor.focus();
        this.updateToolbar();
    }

    saveState() {
        const state = this.editor.innerHTML;
        
        // Remove the current state if we're not at the end of history
        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }
        
        // Add new state
        this.history.push(state);
        this.historyIndex++;
        
        // Limit history size
        if (this.history.length > this.maxHistorySize) {
            this.history.shift();
            this.historyIndex--;
        }
    }

    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.editor.innerHTML = this.history[this.historyIndex];
            this.updateToolbar();
        }
    }

    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.editor.innerHTML = this.history[this.historyIndex];
            this.updateToolbar();
        }
    }

    updateToolbar() {
        // Update button states based on current selection
        const commands = ['bold', 'italic', 'underline', 'strikeThrough'];
        
        commands.forEach(command => {
            const button = document.querySelector(`[data-command="${command}"]`);
            if (button) {
                const isActive = document.queryCommandState(command);
                button.classList.toggle('active', isActive);
            }
        });

        // Update heading select
        const headingSelect = document.getElementById('headingSelect');
        const currentBlock = this.getCurrentBlockElement();
        if (currentBlock) {
            const tagName = currentBlock.tagName.toLowerCase();
            if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].includes(tagName)) {
                headingSelect.value = tagName;
            } else {
                headingSelect.value = 'p';
            }
        }

        // Update undo/redo buttons
        const undoBtn = document.querySelector('[data-command="undo"]');
        const redoBtn = document.querySelector('[data-command="redo"]');
        
        if (undoBtn) {
            undoBtn.disabled = this.historyIndex <= 0;
        }
        if (redoBtn) {
            redoBtn.disabled = this.historyIndex >= this.history.length - 1;
        }
    }

    getCurrentBlockElement() {
        const selection = window.getSelection();
        if (selection.rangeCount === 0) return null;
        
        let node = selection.getRangeAt(0).commonAncestorContainer;
        
        // If it's a text node, get its parent
        if (node.nodeType === Node.TEXT_NODE) {
            node = node.parentNode;
        }
        
        // Find the block element
        while (node && node !== this.editor) {
            if (['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'DIV'].includes(node.tagName)) {
                return node;
            }
            node = node.parentNode;
        }
        
        return null;
    }

    showLinkModal() {
        const modal = document.getElementById('linkModal');
        const urlInput = document.getElementById('linkUrl');
        const textInput = document.getElementById('linkText');
        
        // Get selected text
        const selection = window.getSelection();
        const selectedText = selection.toString();
        
        if (selectedText) {
            textInput.value = selectedText;
        }
        
        modal.style.display = 'block';
        urlInput.focus();
    }

    hideLinkModal() {
        const modal = document.getElementById('linkModal');
        modal.style.display = 'none';
        
        // Clear inputs
        document.getElementById('linkUrl').value = '';
        document.getElementById('linkText').value = '';
    }

    insertLink() {
        const url = document.getElementById('linkUrl').value.trim();
        const text = document.getElementById('linkText').value.trim();
        
        if (!url) {
            alert('Please enter a URL');
            return;
        }
        
        if (!text) {
            alert('Please enter link text');
            return;
        }
        
        // Create link
        const link = document.createElement('a');
        link.href = url;
        link.textContent = text;
        
        // Insert link
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            range.deleteContents();
            range.insertNode(link);
        }
        
        this.hideLinkModal();
        this.editor.focus();
    }

    exportContent(format) {
        let content;
        let filename;
        let mimeType;
        
        if (format === 'html') {
            content = this.editor.innerHTML;
            filename = 'document.html';
            mimeType = 'text/html';
        } else if (format === 'text') {
            content = this.editor.textContent;
            filename = 'document.txt';
            mimeType = 'text/plain';
        }
        
        // Create and download file
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // Public methods for external access
    getContent() {
        return this.editor.innerHTML;
    }

    setContent(content) {
        this.editor.innerHTML = content;
        this.saveState();
        this.updateToolbar();
    }

    clear() {
        this.editor.innerHTML = '<p>Start typing here to begin editing...</p>';
        this.saveState();
        this.updateToolbar();
    }

    focus() {
        this.editor.focus();
    }
}

// Initialize the editor when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.editor = new RichTextEditor();
    
    // Add some demo content
    setTimeout(() => {
        if (window.editor.editor.innerHTML === '<p>Start typing here to begin editing...</p>') {
            window.editor.setContent(`
                <h1>Welcome to the Rich Text Editor</h1>
                <p>This is a powerful rich text editor with features similar to CKEditor 5. Here are some things you can do:</p>
                <ul>
                    <li><strong>Format text</strong> with bold, italic, underline, and strikethrough</li>
                    <li>Create <em>headings</em> of different sizes</li>
                    <li>Add <u>underlined text</u> and <s>strikethrough text</s></li>
                    <li>Create ordered and unordered lists</li>
                    <li>Align text left, center, right, or justify</li>
                    <li>Add <a href="https://example.com">links</a> to your content</li>
                    <li>Change text and background colors</li>
                    <li>Use keyboard shortcuts (Ctrl+B, Ctrl+I, etc.)</li>
                </ul>
                <h2>Try it out!</h2>
                <p>Select some text and use the toolbar buttons above to format it. You can also use keyboard shortcuts for common formatting commands.</p>
            `);
        }
    }, 100);
});

// Add some utility functions
window.RichTextEditor = RichTextEditor;