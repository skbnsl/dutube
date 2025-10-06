# Rich Text Editor

A powerful rich text editor with features similar to CKEditor 5, built with vanilla HTML, CSS, and JavaScript.

## Features

### Text Formatting
- **Bold** text formatting
- *Italic* text formatting
- <u>Underline</u> text formatting
- ~~Strikethrough~~ text formatting

### Headings
- Support for H1, H2, H3, H4, H5, H6 headings
- Dropdown selector for easy heading changes

### Lists
- Numbered (ordered) lists
- Bulleted (unordered) lists

### Text Alignment
- Left align
- Center align
- Right align
- Justify text

### Colors
- Text color picker
- Background color picker

### Links
- Insert links with custom text and URL
- Remove existing links
- Modal dialog for link insertion

### History
- Undo functionality (Ctrl+Z)
- Redo functionality (Ctrl+Y or Ctrl+Shift+Z)
- Visual indicators for undo/redo availability

### Export
- Export content as HTML
- Export content as plain text
- Automatic file download

### Keyboard Shortcuts
- `Ctrl+B` - Bold
- `Ctrl+I` - Italic
- `Ctrl+U` - Underline
- `Ctrl+K` - Insert Link
- `Ctrl+Z` - Undo
- `Ctrl+Y` or `Ctrl+Shift+Z` - Redo

## Usage

1. Open `index.html` in a web browser
2. Start typing in the editor area
3. Use the toolbar buttons to format your text
4. Use keyboard shortcuts for quick formatting
5. Export your content when finished

## Browser Support

This editor works in all modern browsers that support:
- ContentEditable API
- CSS Grid and Flexbox
- ES6 JavaScript features

## File Structure

- `index.html` - Main HTML file with editor structure
- `styles.css` - CSS styling and responsive design
- `script.js` - JavaScript functionality and editor logic

## Customization

The editor is built with vanilla JavaScript and can be easily customized:
- Modify `styles.css` for visual changes
- Extend `script.js` for additional functionality
- Add new toolbar buttons by following the existing pattern
