class RichTextEditor {
    constructor() {
        this.editor = document.getElementById('editor');
        this.toolbar = document.querySelector('.editor-toolbar');
        this.history = [];
        this.historyIndex = -1;
        this.maxHistorySize = 50;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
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
        const textColor = document.getElementById('textColor');
        const backgroundColor = document.getElementById('backgroundColor');
        
        textColor.addEventListener('change', (e) => {
            this.executeCommand('foreColor', e.target.value);
        });
        
        backgroundColor.addEventListener('change', (e) => {
            this.executeCommand('backColor', e.target.value);
        });

        // Link functionality
        const linkBtn = document.getElementById('linkBtn');
        const unlinkBtn = document.getElementById('unlinkBtn');
        
        linkBtn.addEventListener('click', () => {
            this.showLinkModal();
        });
        
        unlinkBtn.addEventListener('click', () => {
            this.executeCommand('unlink');
        });

        // Undo/Redo
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        
        undoBtn.addEventListener('click', () => {
            this.undo();
        });
        
        redoBtn.addEventListener('click', () => {
            this.redo();
        });

        // Clear formatting
        const clearFormatBtn = document.getElementById('clearFormatBtn');
        clearFormatBtn.addEventListener('click', () => {
            this.executeCommand('removeFormat');
        });

        // Editor events
        this.editor.addEventListener('input', () => {
            this.saveState();
            this.updateToolbar();
        });

        this.editor.addEventListener('keydown', (e) => {
            // Handle keyboard shortcuts
            if (e.ctrlKey || e.metaKey) {
                switch (e.key) {
                    case 'b':
                        e.preventDefault();
                        this.executeCommand('bold');
                        break;
                    case 'i':
                        e.preventDefault();
                        this.executeCommand('italic');
                        break;
                    case 'u':
                        e.preventDefault();
                        this.executeCommand('underline');
                        break;
                    case 'z':
                        e.preventDefault();
                        if (e.shiftKey) {
                            this.redo();
                        } else {
                            this.undo();
                        }
                        break;
                    case 'y':
                        e.preventDefault();
                        this.redo();
                        break;
                }
            }
        });

        this.editor.addEventListener('selectionchange', () => {
            this.updateToolbar();
        });

        // Link modal
        this.setupLinkModal();
    }

    executeCommand(command, value = null) {
        document.execCommand(command, false, value);
        this.editor.focus();
        this.updateToolbar();
    }

    formatBlock(tagName) {
        if (tagName === 'div') {
            this.executeCommand('formatBlock', 'div');
        } else {
            this.executeCommand('formatBlock', tagName);
        }
    }

    showLinkModal() {
        const modal = document.getElementById('linkModal');
        const linkUrl = document.getElementById('linkUrl');
        const linkText = document.getElementById('linkText');
        
        // Get selected text
        const selection = window.getSelection();
        const selectedText = selection.toString();
        
        linkText.value = selectedText;
        linkUrl.value = '';
        
        modal.style.display = 'block';
        linkUrl.focus();
    }

    setupLinkModal() {
        const modal = document.getElementById('linkModal');
        const closeBtn = document.querySelector('.close');
        const insertLinkBtn = document.getElementById('insertLinkBtn');
        const cancelLinkBtn = document.getElementById('cancelLinkBtn');
        const linkUrl = document.getElementById('linkUrl');
        const linkText = document.getElementById('linkText');

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        cancelLinkBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        insertLinkBtn.addEventListener('click', () => {
            const url = linkUrl.value.trim();
            const text = linkText.value.trim();
            
            if (url) {
                if (text) {
                    // Insert link with custom text
                    this.executeCommand('insertHTML', `<a href="${url}">${text}</a>`);
                } else {
                    // Insert link with selected text
                    this.executeCommand('createLink', url);
                }
            }
            
            modal.style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Handle Enter key in modal
        [linkUrl, linkText].forEach(input => {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    insertLinkBtn.click();
                }
            });
        });
    }

    updateToolbar() {
        // Update button states based on current selection
        const commands = ['bold', 'italic', 'underline', 'strikeThrough'];
        
        commands.forEach(command => {
            const button = this.toolbar.querySelector(`[data-command="${command}"]`);
            if (button) {
                const isActive = document.queryCommandState(command);
                button.classList.toggle('active', isActive);
            }
        });

        // Update alignment buttons
        const alignments = ['justifyLeft', 'justifyCenter', 'justifyRight', 'justifyFull'];
        alignments.forEach(alignment => {
            const button = this.toolbar.querySelector(`[data-command="${alignment}"]`);
            if (button) {
                const isActive = document.queryCommandState(alignment);
                button.classList.toggle('active', isActive);
            }
        });

        // Update heading select
        const headingSelect = document.getElementById('headingSelect');
        const currentBlock = this.getCurrentBlockElement();
        if (currentBlock) {
            const tagName = currentBlock.tagName.toLowerCase();
            if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName)) {
                headingSelect.value = tagName;
            } else {
                headingSelect.value = 'div';
            }
        }

        // Update undo/redo buttons
        const undoBtn = document.getElementById('undoBtn');
        const redoBtn = document.getElementById('redoBtn');
        
        undoBtn.disabled = this.historyIndex <= 0;
        redoBtn.disabled = this.historyIndex >= this.history.length - 1;
    }

    getCurrentBlockElement() {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            let node = selection.getRangeAt(0).commonAncestorContainer;
            while (node && node !== this.editor) {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    const tagName = node.tagName.toLowerCase();
                    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div'].includes(tagName)) {
                        return node;
                    }
                }
                node = node.parentNode;
            }
        }
        return null;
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

    // Public methods for external access
    getContent() {
        return this.editor.innerHTML;
    }

    setContent(content) {
        this.editor.innerHTML = content;
        this.saveState();
        this.updateToolbar();
    }

    getTextContent() {
        return this.editor.textContent;
    }

    clear() {
        this.editor.innerHTML = '<p>Start typing here to begin editing...</p>';
        this.saveState();
        this.updateToolbar();
    }
}

// Initialize the editor when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.editor = new RichTextEditor();
    
    // Add some example content
    setTimeout(() => {
        const exampleContent = `
            <h1>Welcome to the Rich Text Editor</h1>
            <p>This is a powerful rich text editor with features similar to CKEditor 5. You can:</p>
            <ul>
                <li><strong>Format text</strong> with bold, italic, underline, and strikethrough</li>
                <li>Create <em>headings</em> of different sizes</li>
                <li>Add <a href="https://example.com">links</a> to your content</li>
                <li>Create ordered and unordered lists</li>
                <li>Align text left, center, right, or justify</li>
                <li>Change text and background colors</li>
                <li>Use keyboard shortcuts (Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+Z, Ctrl+Y)</li>
            </ul>
            <p>Try selecting text and using the toolbar buttons above!</p>
        `;
        window.editor.setContent(exampleContent);
    }, 100);
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RichTextEditor;
}