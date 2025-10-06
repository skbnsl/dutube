# Rich Text Editor

A modern, feature-rich text editor built with vanilla JavaScript, similar to CKEditor 5. This editor provides a comprehensive set of formatting tools and a clean, intuitive interface.

## Features

### ✨ Text Formatting
- **Bold, Italic, Underline, Strikethrough** - Basic text styling
- **Text and Highlight Colors** - Custom color selection
- **Clear Formatting** - Remove all formatting from selected text

### 📝 Paragraph Formatting
- **Headings** - H1 through H6 support
- **Lists** - Bulleted and numbered lists
- **Text Alignment** - Left, center, right, and justify alignment
- **Horizontal Rules** - Insert divider lines

### 🔗 Rich Content
- **Links** - Insert and edit hyperlinks with custom text and target options
- **Images** - Insert images with URL, alt text, and width options
- **Tables** - Create tables with customizable rows, columns, and headers

### ⚡ Advanced Features
- **Undo/Redo** - Full history management with keyboard shortcuts
- **Keyboard Shortcuts** - Standard shortcuts (Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+Z, Ctrl+Y)
- **Word/Character Count** - Real-time statistics in the status bar
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Paste Support** - Clean text pasting
- **Tab Support** - Insert spaces with Tab key

## Usage

### Getting Started
1. Open `index.html` in a web browser
2. Start typing in the editor area
3. Use the toolbar buttons to format your text
4. Access advanced features through modal dialogs

### Keyboard Shortcuts
- `Ctrl+B` - Bold
- `Ctrl+I` - Italic  
- `Ctrl+U` - Underline
- `Ctrl+Z` - Undo
- `Ctrl+Y` or `Ctrl+Shift+Z` - Redo
- `Tab` - Insert 4 spaces

### JavaScript API
The editor exposes a global `richTextEditor` object with the following methods:

```javascript
// Get HTML content
const content = richTextEditor.getContent();

// Set HTML content
richTextEditor.setContent('<p>Hello <strong>world</strong>!</p>');

// Get plain text content
const text = richTextEditor.getTextContent();

// Clear all content
richTextEditor.clear();

// Focus the editor
richTextEditor.focus();
```

## File Structure

```
├── index.html          # Main HTML file with editor structure
├── styles.css          # Complete CSS styling and responsive design
├── script.js           # JavaScript functionality and API
└── README.md          # This documentation
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Features Overview

### Toolbar Groups
1. **Text Formatting** - Bold, italic, underline, strikethrough
2. **Paragraph Type** - Headings dropdown selector
3. **Lists** - Bullet and numbered lists
4. **Alignment** - Left, center, right, justify
5. **Insert** - Links, images, tables
6. **History** - Undo and redo
7. **Colors** - Text and highlight colors
8. **Tools** - Clear formatting, horizontal rule

### Modal Dialogs
- **Link Dialog** - URL input, link text, and target options
- **Image Dialog** - URL input, alt text, and width settings
- **Table Dialog** - Row/column count and header options

### Status Bar
- Real-time word count
- Real-time character count

## Customization

The editor is built with CSS custom properties and can be easily themed. Key CSS classes:

- `.editor-wrapper` - Main container
- `.toolbar` - Toolbar styling
- `.editor-content` - Content area
- `.toolbar-btn` - Toolbar buttons
- `.modal` - Modal dialogs

## Technical Details

- Built with vanilla JavaScript (no dependencies)
- Uses `contentEditable` for rich text editing
- Implements `document.execCommand` for formatting
- Custom history management for undo/redo
- Event-driven architecture
- Mobile-first responsive design

## License

Open source - feel free to use and modify as needed.
