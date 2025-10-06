import React from 'react'
import RichTextEditor from './components/RichTextEditor'
import './App.css'

function App() {
  const [content, setContent] = React.useState('')

  return (
    <div className="app">
      <header className="app-header">
        <h1>DuTube Rich Text Editor</h1>
        <p>A powerful editor with CKEditor 5-like features</p>
      </header>
      <main className="app-main">
        <RichTextEditor 
          content={content}
          onChange={setContent}
        />
      </main>
    </div>
  )
}

export default App
