# DuTube Rich Text Editor

A modern, feature-rich text editor built with React and Tiptap, offering CKEditor 5-like functionality.

## Features

✨ **Text Formatting**
- Bold, Italic, Underline, Strikethrough
- Inline code and code blocks
- Text highlighting

📝 **Content Structure**
- Multiple heading levels (H1-H6)
- Paragraphs with different styles
- Bullet and numbered lists
- Blockquotes
- Horizontal rules

🎨 **Layout & Alignment**
- Left, center, right, and justify text alignment
- Rich formatting options

🔗 **Media & Links**
- Hyperlinks with easy insertion
- Image embedding
- Table insertion and editing

⚡ **Advanced Features**
- Undo/Redo functionality
- Keyboard shortcuts
- Responsive design
- Modern, clean UI

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

The editor is a React component that can be easily integrated into your application:

```tsx
import RichTextEditor from './components/RichTextEditor'

function App() {
  const [content, setContent] = useState('')

  return (
    <RichTextEditor 
      content={content}
      onChange={setContent}
    />
  )
}
```

## Keyboard Shortcuts

- `Ctrl/Cmd + B` - Bold
- `Ctrl/Cmd + I` - Italic
- `Ctrl/Cmd + U` - Underline
- `Ctrl/Cmd + Z` - Undo
- `Ctrl/Cmd + Y` - Redo
- `Ctrl/Cmd + Shift + Z` - Redo (alternative)

## Tech Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Tiptap** - Headless editor framework
- **Vite** - Build tool
- **ProseMirror** - Editor foundation (via Tiptap)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
