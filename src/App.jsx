import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      return JSON.parse(savedNotes);
    } else {
      return [];
    }
  });
  const [currentNote, setCurrentNote] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const handleInputChange = (e) => {
    setCurrentNote(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentNote.trim()) return;

    if (isEditing) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, text: currentNote } : note
        )
      );
      setIsEditing(false);
      setEditId(null);
    } else {
      const newNote = {
        id: Date.now(),
        text: currentNote,
      };
      setNotes([...notes, newNote]);
    }
    setCurrentNote('');
  };

  const handleEdit = (id) => {
    const noteToEdit = notes.find((note) => note.id === id);
    setIsEditing(true);
    setEditId(id);
    setCurrentNote(noteToEdit.text);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="app-container">
      <header>
        <h1>React Notes App</h1>
      </header>

      <main>
        <section className="form-section">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="What's on your mind?"
              value={currentNote}
              onChange={handleInputChange}
            />
            <button type="submit">
              {isEditing ? 'Update Note' : 'Add Note'}
            </button>
            {isEditing && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setIsEditing(false);
                  setEditId(null);
                  setCurrentNote('');
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="notes-section">
          {notes.length === 0 ? (
            <p className="empty-message">No notes available. Add a new note!</p>
          ) : (
            <ul className="notes-list">
              {notes.map((note) => (
                <li key={note.id} className="note-card">
                  <div className="note-text">{note.text}</div>
                  <div className="note-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(note.id)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
