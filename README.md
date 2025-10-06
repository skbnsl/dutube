# Rich Text Editor

A powerful, modern rich text editor with features similar to CKEditor 5. Built with vanilla HTML, CSS, and JavaScript for maximum compatibility and performance.

## Features

### Text Formatting
- **Bold** text formatting
- *Italic* text formatting
- <u>Underline</u> text formatting
- ~~Strikethrough~~ text formatting

### Headings
- Support for H1 through H6 headings
- Dropdown selector for easy heading changes

### Lists
- Ordered (numbered) lists
- Unordered (bulleted) lists

### Text Alignment
- Left align
- Center align
- Right align
- Justify text

### Colors
- Text color picker
- Background color picker

### Links
- Insert links with custom text
- Remove existing links
- Modal dialog for link management

### History Management
- Undo functionality (Ctrl+Z)
- Redo functionality (Ctrl+Y)
- Visual indicators for undo/redo availability

### Additional Features
- Clear formatting button
- Keyboard shortcuts
- Responsive design
- Modern, clean interface
- Real-time toolbar updates

## Keyboard Shortcuts

- `Ctrl+B` (or `Cmd+B` on Mac) - Bold
- `Ctrl+I` (or `Cmd+I` on Mac) - Italic
- `Ctrl+U` (or `Cmd+U` on Mac) - Underline
- `Ctrl+Z` (or `Cmd+Z` on Mac) - Undo
- `Ctrl+Y` (or `Cmd+Y` on Mac) - Redo

## Getting Started

### Option 1: Simple File Opening
1. Open `index.html` in your web browser
2. Start editing!

### Option 2: Local Server (Recommended)
1. Navigate to the project directory
2. Run a local server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open your browser and go to `http://localhost:8000`

### Option 3: Using npm scripts
```bash
npm start
# or
npm run serve
```

## Usage

### Basic Editing
1. Click in the editor area to start typing
2. Select text to format it
3. Use the toolbar buttons to apply formatting
4. Use the heading dropdown to change text to headings

### Adding Links
1. Select the text you want to turn into a link
2. Click the link button in the toolbar
3. Enter the URL and optional link text
4. Click "Insert Link"

### Changing Colors
1. Select the text you want to color
2. Use the text color picker for text color
3. Use the background color picker for background color

### Lists
1. Place your cursor where you want the list
2. Click the numbered list button for ordered lists
3. Click the bulleted list button for unordered lists

## API

The editor exposes a global `editor` object with the following methods:

```javascript
// Get the HTML content
const content = editor.getContent();

// Set the HTML content
editor.setContent('<p>New content</p>');

// Get plain text content
const text = editor.getTextContent();

// Clear the editor
editor.clear();
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## File Structure

```
rich-text-editor/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── package.json        # Project configuration
└── README.md          # This file
```

## Customization

### Styling
Modify `styles.css` to customize the appearance:
- Change colors in the `:root` CSS variables
- Modify toolbar button styles
- Adjust editor content styling

### Functionality
Extend `script.js` to add new features:
- Add new toolbar buttons
- Implement additional formatting options
- Add custom keyboard shortcuts

## Technical Details

- Uses `contenteditable` for the editing area
- Implements `document.execCommand()` for formatting
- Custom history management for undo/redo
- Event delegation for efficient toolbar handling
- Responsive design with mobile support

## License

MIT License - feel free to use this editor in your projects!

## Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## Changelog

### v1.0.0
- Initial release
- Complete rich text editing functionality
- Modern, responsive design
- Full keyboard shortcut support
- Link management system
- Color pickers
- History management