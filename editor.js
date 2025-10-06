// Rich Text Editor - CKEditor 5 Style
// Core functionality and utilities

class RichTextEditor {
    constructor() {
        this.contentArea = document.querySelector('.editor-content');
        this.toolbarButtons = document.querySelectorAll('.toolbar-btn');
        this.headingSelect = document.getElementById('heading');
        this.wordCount = document.getElementById('word-count');
        this.charCount = document.getElementById('char-count');

        this.history = [];
        this.historyIndex = -1;
        this.isUndoRedo = false;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.saveState();

        // Prevent default browser shortcuts in content area
        this.contentArea.addEventListener('keydown', this.handleKeydown.bind(this));

        // Track changes for undo/redo
        this.contentArea.addEventListener('input', this.debounce(this.saveState.bind(this), 300));
        this.contentArea.addEventListener('input', this.debounce(this.updateWordCount.bind(this), 100));

        // Handle paste events
        this.contentArea.addEventListener('paste', this.handlePaste.bind(this));
    }

    setupEventListeners() {
        // Text formatting buttons
        document.getElementById('bold').addEventListener('click', () => this.executeCommand('bold'));
        document.getElementById('italic').addEventListener('click', () => this.executeCommand('italic'));
        document.getElementById('underline').addEventListener('click', () => this.executeCommand('underline'));
        document.getElementById('strikethrough').addEventListener('click', () => this.executeCommand('strikeThrough'));

        // Heading selection
        this.headingSelect.addEventListener('change', () => this.setHeading());

        // Lists
        document.getElementById('unordered-list').addEventListener('click', () => this.insertList('unordered'));
        document.getElementById('ordered-list').addEventListener('click', () => this.insertList('ordered'));

        // Alignment
        document.getElementById('justify-left').addEventListener('click', () => this.setAlignment('left'));
        document.getElementById('justify-center').addEventListener('click', () => this.setAlignment('center'));
        document.getElementById('justify-right').addEventListener('click', () => this.setAlignment('right'));

        // Links and media
        document.getElementById('link').addEventListener('click', () => this.insertLink());
        document.getElementById('image').addEventListener('click', () => this.insertImage());
        document.getElementById('table').addEventListener('click', () => this.insertTable());

        // Code
        document.getElementById('code').addEventListener('click', () => this.insertCodeBlock());
        document.getElementById('inline-code').addEventListener('click', () => this.insertInlineCode());

        // Undo/Redo
        document.getElementById('undo').addEventListener('click', () => this.undo());
        document.getElementById('redo').addEventListener('click', () => this.redo());

        // Special actions
        document.getElementById('clear').addEventListener('click', () => this.clearFormatting());

        // Update toolbar state on selection change
        this.contentArea.addEventListener('keyup', () => this.updateToolbarState());
        this.contentArea.addEventListener('mouseup', () => this.updateToolbarState());
    }

    // Execute browser commands
    executeCommand(command, value = null) {
        document.execCommand(command, false, value);
        this.contentArea.focus();
        this.saveState();
        this.updateToolbarState();
    }

    // Get current selection
    getSelection() {
        return window.getSelection();
    }

    // Get selected text
    getSelectedText() {
        const selection = this.getSelection();
        return selection.toString();
    }

    // Save current state for undo/redo
    saveState() {
        if (this.isUndoRedo) return;

        const content = this.contentArea.innerHTML;

        // Remove future history if we're not at the end
        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }

        this.history.push(content);

        // Limit history size
        if (this.history.length > 50) {
            this.history.shift();
        } else {
            this.historyIndex++;
        }

        this.updateUndoRedoButtons();
        this.updateWordCount();
    }

    // Undo functionality
    undo() {
        if (this.historyIndex > 0) {
            this.isUndoRedo = true;
            this.historyIndex--;
            this.contentArea.innerHTML = this.history[this.historyIndex];
            this.updateUndoRedoButtons();
            this.updateWordCount();
            this.isUndoRedo = false;
        }
    }

    // Redo functionality
    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.isUndoRedo = true;
            this.historyIndex++;
            this.contentArea.innerHTML = this.history[this.historyIndex];
            this.updateUndoRedoButtons();
            this.updateWordCount();
            this.isUndoRedo = false;
        }
    }

    // Update undo/redo button states
    updateUndoRedoButtons() {
        const undoBtn = document.getElementById('undo');
        const redoBtn = document.getElementById('redo');

        undoBtn.style.opacity = this.historyIndex > 0 ? '1' : '0.5';
        redoBtn.style.opacity = this.historyIndex < this.history.length - 1 ? '1' : '0.5';
    }

    // Set heading format
    setHeading() {
        const heading = this.headingSelect.value;
        if (heading) {
            document.execCommand('formatBlock', false, heading);
        } else {
            document.execCommand('formatBlock', false, 'div');
        }
        this.contentArea.focus();
        this.saveState();
    }

    // Insert list
    insertList(type) {
        const command = type === 'ordered' ? 'insertOrderedList' : 'insertUnorderedList';
        document.execCommand(command);
        this.contentArea.focus();
        this.saveState();
    }

    // Set text alignment
    setAlignment(alignment) {
        document.execCommand(`justify${alignment}`);
        this.contentArea.focus();
        this.saveState();
    }

    // Insert link
    insertLink() {
        const url = prompt('Enter URL:');
        if (url) {
            document.execCommand('createLink', false, url);
            this.contentArea.focus();
            this.saveState();
        }
    }

    // Insert image
    insertImage() {
        const url = prompt('Enter image URL:');
        if (url) {
            document.execCommand('insertImage', false, url);
            this.contentArea.focus();
            this.saveState();
        }
    }

    // Insert table
    insertTable() {
        const rows = prompt('Number of rows:', '3');
        const cols = prompt('Number of columns:', '3');

        if (rows && cols) {
            let tableHTML = '<table>';
            for (let i = 0; i < parseInt(rows); i++) {
                tableHTML += '<tr>';
                for (let j = 0; j < parseInt(cols); j++) {
                    tableHTML += '<td>&nbsp;</td>';
                }
                tableHTML += '</tr>';
            }
            tableHTML += '</table>';

            document.execCommand('insertHTML', false, tableHTML);
            this.contentArea.focus();
            this.saveState();
        }
    }

    // Insert code block
    insertCodeBlock() {
        const code = prompt('Enter code:');
        if (code) {
            const codeBlock = `<pre><code>${this.escapeHtml(code)}</code></pre>`;
            document.execCommand('insertHTML', false, codeBlock);
            this.contentArea.focus();
            this.saveState();
        }
    }

    // Insert inline code
    insertInlineCode() {
        const code = prompt('Enter code:');
        if (code) {
            const inlineCode = `<code>${this.escapeHtml(code)}</code>`;
            document.execCommand('insertHTML', false, inlineCode);
            this.contentArea.focus();
            this.saveState();
        }
    }

    // Clear formatting
    clearFormatting() {
        document.execCommand('removeFormat');
        this.contentArea.focus();
        this.saveState();
    }

    // Handle paste events
    handlePaste(e) {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        document.execCommand('insertText', false, text);
        this.saveState();
    }

    // Handle keyboard shortcuts
    handleKeydown(e) {
        // Handle common shortcuts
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
                    if (e.shiftKey) {
                        e.preventDefault();
                        this.redo();
                    } else {
                        e.preventDefault();
                        this.undo();
                    }
                    break;
            }
        }
    }

    // Update toolbar button states based on current selection
    updateToolbarState() {
        // This is a simplified version - in a full implementation,
        // you'd check the current selection state for each formatting option
        // For now, we'll just remove active states
        this.toolbarButtons.forEach(btn => btn.classList.remove('active'));
    }

    // Update word and character count
    updateWordCount() {
        const text = this.contentArea.textContent.trim();
        const words = text.split(/\s+/).filter(word => word.length > 0).length;
        const characters = text.length;

        this.wordCount.textContent = `Words: ${words}`;
        this.charCount.textContent = `Characters: ${characters}`;
    }

    // Utility function to escape HTML
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Utility function for debouncing
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Get current HTML content
    getContent() {
        return this.contentArea.innerHTML;
    }

    // Set HTML content
    setContent(html) {
        this.contentArea.innerHTML = html;
        this.saveState();
    }

    // Get plain text content
    getText() {
        return this.contentArea.textContent;
    }

    // Focus the editor
    focus() {
        this.contentArea.focus();
    }
}

// Initialize the editor when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.editor = new RichTextEditor();

    // Make editor globally accessible
    window.RichTextEditor = RichTextEditor;
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RichTextEditor;
}