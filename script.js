class RichTextEditor {
    constructor() {
        this.editor = document.getElementById('editor');
        this.toolbar = document.querySelector('.toolbar');
        this.wordCountElement = document.getElementById('wordCount');
        this.charCountElement = document.getElementById('charCount');
        
        // History for undo/redo
        this.history = [];
        this.historyIndex = -1;
        this.maxHistorySize = 50;
        
        // Initialize the editor
        this.init();
    }

    init() {
        this.setupToolbarEvents();
        this.setupEditorEvents();
        this.setupModalEvents();
        this.setupKeyboardShortcuts();
        this.updateCounts();
        this.saveState();
    }

    setupToolbarEvents() {
        // Handle toolbar button clicks
        this.toolbar.addEventListener('click', (e) => {
            const button = e.target.closest('.toolbar-btn');
            if (button) {
                e.preventDefault();
                const command = button.dataset.command;
                this.executeCommand(command, button);
            }
        });

        // Handle select changes
        this.toolbar.addEventListener('change', (e) => {
            if (e.target.classList.contains('toolbar-select')) {
                const command = e.target.dataset.command;
                const value = e.target.value;
                this.executeCommand(command, null, value);
            }
        });

        // Handle color picker changes
        document.getElementById('textColor').addEventListener('change', (e) => {
            this.executeCommand('foreColor', null, e.target.value);
        });

        document.getElementById('highlightColor').addEventListener('change', (e) => {
            this.executeCommand('hiliteColor', null, e.target.value);
        });
    }

    setupEditorEvents() {
        // Update toolbar state on selection change
        this.editor.addEventListener('mouseup', () => this.updateToolbarState());
        this.editor.addEventListener('keyup', () => {
            this.updateToolbarState();
            this.updateCounts();
        });

        // Save state for undo/redo
        this.editor.addEventListener('input', () => {
            this.saveState();
            this.updateCounts();
        });

        // Handle paste events
        this.editor.addEventListener('paste', (e) => {
            e.preventDefault();
            const text = e.clipboardData.getData('text/plain');
            this.insertText(text);
        });

        // Prevent default behavior for some keys
        this.editor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                this.insertText('    '); // Insert 4 spaces
            }
        });
    }

    setupModalEvents() {
        // Link modal
        const linkModal = document.getElementById('linkModal');
        const linkBtn = document.querySelector('[data-command="createLink"]');
        const insertLinkBtn = document.getElementById('insertLink');
        const cancelLinkBtn = document.getElementById('cancelLink');

        document.querySelectorAll('.close').forEach(closeBtn => {
            closeBtn.addEventListener('click', () => {
                closeBtn.closest('.modal').style.display = 'none';
            });
        });

        insertLinkBtn.addEventListener('click', () => {
            this.insertLink();
            linkModal.style.display = 'none';
        });

        cancelLinkBtn.addEventListener('click', () => {
            linkModal.style.display = 'none';
        });

        // Image modal
        const imageModal = document.getElementById('imageModal');
        const insertImageBtn = document.getElementById('insertImageBtn');
        const cancelImageBtn = document.getElementById('cancelImage');

        insertImageBtn.addEventListener('click', () => {
            this.insertImage();
            imageModal.style.display = 'none';
        });

        cancelImageBtn.addEventListener('click', () => {
            imageModal.style.display = 'none';
        });

        // Table modal
        const tableModal = document.getElementById('tableModal');
        const insertTableBtn = document.getElementById('insertTableBtn');
        const cancelTableBtn = document.getElementById('cancelTable');

        insertTableBtn.addEventListener('click', () => {
            this.insertTable();
            tableModal.style.display = 'none';
        });

        cancelTableBtn.addEventListener('click', () => {
            tableModal.style.display = 'none';
        });

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.style.display = 'none';
            }
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch (e.key.toLowerCase()) {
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
    }

    executeCommand(command, button, value) {
        this.editor.focus();

        switch (command) {
            case 'createLink':
                this.showLinkModal();
                break;
            case 'insertImage':
                this.showImageModal();
                break;
            case 'insertTable':
                this.showTableModal();
                break;
            case 'undo':
                this.undo();
                break;
            case 'redo':
                this.redo();
                break;
            case 'formatBlock':
                if (value) {
                    document.execCommand('formatBlock', false, `<${value}>`);
                } else {
                    document.execCommand('formatBlock', false, '<p>');
                }
                break;
            default:
                document.execCommand(command, false, value);
                break;
        }

        this.updateToolbarState();
        this.saveState();
    }

    showLinkModal() {
        const selection = window.getSelection();
        const selectedText = selection.toString();
        
        document.getElementById('linkText').value = selectedText;
        document.getElementById('linkUrl').value = '';
        document.getElementById('linkTarget').checked = false;
        document.getElementById('linkModal').style.display = 'block';
        
        if (selectedText) {
            document.getElementById('linkUrl').focus();
        } else {
            document.getElementById('linkText').focus();
        }
    }

    insertLink() {
        const linkText = document.getElementById('linkText').value;
        const linkUrl = document.getElementById('linkUrl').value;
        const linkTarget = document.getElementById('linkTarget').checked;

        if (!linkUrl) {
            alert('Please enter a URL');
            return;
        }

        const selection = window.getSelection();
        const selectedText = selection.toString();

        if (selectedText && !linkText) {
            // Use selected text
            document.execCommand('createLink', false, linkUrl);
        } else {
            // Insert new link
            const linkElement = `<a href="${linkUrl}"${linkTarget ? ' target="_blank"' : ''}>${linkText || linkUrl}</a>`;
            this.insertHTML(linkElement);
        }

        // Set target attribute if needed
        if (linkTarget) {
            const links = this.editor.querySelectorAll('a[href="' + linkUrl + '"]');
            links.forEach(link => link.setAttribute('target', '_blank'));
        }
    }

    showImageModal() {
        document.getElementById('imageUrl').value = '';
        document.getElementById('imageAlt').value = '';
        document.getElementById('imageWidth').value = '';
        document.getElementById('imageModal').style.display = 'block';
        document.getElementById('imageUrl').focus();
    }

    insertImage() {
        const imageUrl = document.getElementById('imageUrl').value;
        const imageAlt = document.getElementById('imageAlt').value;
        const imageWidth = document.getElementById('imageWidth').value;

        if (!imageUrl) {
            alert('Please enter an image URL');
            return;
        }

        let imgHTML = `<img src="${imageUrl}" alt="${imageAlt}"`;
        if (imageWidth) {
            imgHTML += ` width="${imageWidth}"`;
        }
        imgHTML += '>';

        this.insertHTML(imgHTML);
    }

    showTableModal() {
        document.getElementById('tableRows').value = '3';
        document.getElementById('tableCols').value = '3';
        document.getElementById('tableHeaders').checked = true;
        document.getElementById('tableModal').style.display = 'block';
        document.getElementById('tableRows').focus();
    }

    insertTable() {
        const rows = parseInt(document.getElementById('tableRows').value);
        const cols = parseInt(document.getElementById('tableCols').value);
        const hasHeaders = document.getElementById('tableHeaders').checked;

        if (rows < 1 || cols < 1) {
            alert('Please enter valid row and column numbers');
            return;
        }

        let tableHTML = '<table>';
        
        for (let i = 0; i < rows; i++) {
            tableHTML += '<tr>';
            for (let j = 0; j < cols; j++) {
                if (i === 0 && hasHeaders) {
                    tableHTML += '<th>Header</th>';
                } else {
                    tableHTML += '<td>Cell</td>';
                }
            }
            tableHTML += '</tr>';
        }
        
        tableHTML += '</table>';
        this.insertHTML(tableHTML);
    }

    insertHTML(html) {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            range.deleteContents();
            const div = document.createElement('div');
            div.innerHTML = html;
            const fragment = document.createDocumentFragment();
            while (div.firstChild) {
                fragment.appendChild(div.firstChild);
            }
            range.insertNode(fragment);
        }
    }

    insertText(text) {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            range.deleteContents();
            const textNode = document.createTextNode(text);
            range.insertNode(textNode);
            range.setStartAfter(textNode);
            range.setEndAfter(textNode);
            selection.removeAllRanges();
            selection.addRange(range);
        }
    }

    updateToolbarState() {
        const buttons = this.toolbar.querySelectorAll('.toolbar-btn[data-command]');
        buttons.forEach(button => {
            const command = button.dataset.command;
            if (document.queryCommandState(command)) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });

        // Update format block select
        const formatSelect = this.toolbar.querySelector('select[data-command="formatBlock"]');
        const parentElement = this.getSelectionParentElement();
        if (parentElement) {
            const tagName = parentElement.tagName.toLowerCase();
            formatSelect.value = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName) ? tagName : '';
        }
    }

    getSelectionParentElement() {
        const selection = window.getSelection();
        if (selection.rangeCount > 0) {
            let element = selection.getRangeAt(0).commonAncestorContainer;
            if (element.nodeType === Node.TEXT_NODE) {
                element = element.parentElement;
            }
            return element;
        }
        return null;
    }

    updateCounts() {
        const text = this.editor.innerText || this.editor.textContent || '';
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const chars = text.length;

        this.wordCountElement.textContent = words;
        this.charCountElement.textContent = chars;
    }

    saveState() {
        const content = this.editor.innerHTML;
        
        // Don't save if content hasn't changed
        if (this.history.length > 0 && this.history[this.historyIndex] === content) {
            return;
        }

        // Remove any states after current index (when we're in the middle of history)
        this.history = this.history.slice(0, this.historyIndex + 1);
        
        // Add new state
        this.history.push(content);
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
            this.updateToolbarState();
            this.updateCounts();
        }
    }

    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.editor.innerHTML = this.history[this.historyIndex];
            this.updateToolbarState();
            this.updateCounts();
        }
    }

    // Public methods for external use
    getContent() {
        return this.editor.innerHTML;
    }

    setContent(content) {
        this.editor.innerHTML = content;
        this.saveState();
        this.updateCounts();
        this.updateToolbarState();
    }

    getTextContent() {
        return this.editor.innerText || this.editor.textContent || '';
    }

    focus() {
        this.editor.focus();
    }

    clear() {
        this.editor.innerHTML = '<p><br></p>';
        this.saveState();
        this.updateCounts();
        this.updateToolbarState();
    }
}

// Initialize the editor when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.richTextEditor = new RichTextEditor();
    
    // Add some demo functionality
    console.log('Rich Text Editor initialized!');
    console.log('Available methods:');
    console.log('- richTextEditor.getContent() - Get HTML content');
    console.log('- richTextEditor.setContent(html) - Set HTML content');
    console.log('- richTextEditor.getTextContent() - Get plain text');
    console.log('- richTextEditor.clear() - Clear editor content');
    console.log('- richTextEditor.focus() - Focus the editor');
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RichTextEditor;
}