# Rich Text Editor - CKEditor 5 Style

A modern, feature-rich text editor built with vanilla HTML, CSS, and JavaScript that provides a CKEditor 5-like experience.

## Features

### Text Formatting
- **Bold**, *Italic*, <u>Underline</u>, ~~Strikethrough~~
- Headings (H1-H6)
- Text alignment (Left, Center, Right)

### Lists
- Unordered lists (•)
- Ordered lists (1, 2, 3...)

### Media & Links
- Insert links
- Insert images
- Create tables

### Code
- Inline code (`code`)
- Code blocks (```)

### Advanced Features
- Undo/Redo functionality (50-step history)
- Word and character count in real-time
- Keyboard shortcuts (Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+Z, Ctrl+Y)
- Clean, modern UI with dark mode support
- Responsive design

## Usage

1. Open `index.html` in a web browser
2. Start typing in the content area
3. Use the toolbar buttons to format your text
4. Try keyboard shortcuts for faster editing

## Keyboard Shortcuts

- `Ctrl/Cmd + B` - Bold
- `Ctrl/Cmd + I` - Italic
- `Ctrl/Cmd + U` - Underline
- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Shift + Z` - Redo

## Browser Compatibility

Works in all modern browsers that support:
- `contentEditable`
- `document.execCommand`
- CSS Grid and Flexbox

## Architecture

- **HTML**: Semantic structure with toolbar and content area
- **CSS**: Modern styling with CSS Grid, Flexbox, and CSS custom properties
- **JavaScript**: ES6 class-based architecture with event delegation and state management

## Customization

The editor is built with vanilla technologies and can be easily customized:
- Modify styles in `styles.css`
- Extend functionality in `editor.js`
- Add new toolbar buttons by following the existing pattern

## License

Open source - feel free to use and modify for your projects!
