import { useState } from 'react'
import './App.css'
import RichTextEditor from './components/RichTextEditor'

function App() {
  const [value, setValue] = useState('<p><strong>Hello</strong> from CKEditor 5!</p>')

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1>Rich Text Editor</h1>
      <RichTextEditor
        value={value}
        onChange={setValue}
        placeholder="Write something beautiful..."
      />

      <h2 style={{ marginTop: 24 }}>HTML Preview</h2>
      <div
        style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 16, background: '#fafafa' }}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </div>
  )
}

export default App
