import React from 'react'
import '../styles/note.css'

function Note({ note, onDelete }) {
  const formattedDate = note?.created_at
    ? new Date(note.created_at).toLocaleDateString('en-US')
    : ''
  return (
    <div className="note note-container">
      <div className="note-title">{note.title}</div>
      <div className="note-content">{note.content}</div>
      <div className="note-date">{formattedDate}</div>
      <button className="note-delete-button delete-button" onClick={onDelete}>
        Delete
      </button>
    </div>
  )
}

export default Note