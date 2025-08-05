import React, { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NotesList from "./components/NotesList";
import NoteEditor from "./components/NoteEditor";
import { generateId } from "./utils";

/**
 * A web-based notes application: create, edit, delete, and search notes with a modern, light-theme UI.
 */
// PUBLIC_INTERFACE
function App() {
  // App-level state
  const [notes, setNotes] = useState(() =>
    JSON.parse(localStorage.getItem("k-notes-v1")) || []
  );
  const [selectedId, setSelectedId] = useState(null);           // highlighting
  const [editingId, setEditingId] = useState(null);             // which note is being edited
  const [searchTerm, setSearchTerm] = useState("");
  const [showEditor, setShowEditor] = useState(false);

  // Sync notes to localStorage for persistence
  useEffect(() => {
    localStorage.setItem("k-notes-v1", JSON.stringify(notes));
  }, [notes]);

  // PUBLIC_INTERFACE
  function handleCreateNote() {
    setEditingId(null);
    setShowEditor(true);
  }

  // PUBLIC_INTERFACE
  function handleSaveNote(noteData) {
    // Editing existing
    if (editingId) {
      setNotes(notes =>
        notes.map(n =>
          n.id === editingId
            ? {
                ...n,
                ...noteData,
                updated: new Date().toISOString()
              }
            : n
        )
      );
      setSelectedId(editingId);
    } else {
      // Creating new
      const newId = generateId();
      const n = {
        id: newId,
        ...noteData,
        updated: new Date().toISOString()
      };
      setNotes(notes => [n, ...notes]);
      setSelectedId(newId);
    }
    setEditingId(null);
    setShowEditor(false);
  }

  // PUBLIC_INTERFACE
  function handleEditNote(id) {
    setEditingId(id);
    setShowEditor(true);
  }

  // PUBLIC_INTERFACE
  function handleDeleteNote(id) {
    if (!window.confirm("Delete this note? This cannot be undone.")) return;
    setNotes(notes => notes.filter(n => n.id !== id));
    setSelectedId(sel =>
      sel === id ? (notes.length > 1 ? notes[0].id : null) : sel
    );
    setEditingId(editingId === id ? null : editingId);
    setShowEditor(false);
  }

  // PUBLIC_INTERFACE
  function handleSelectNote(id) {
    setSelectedId(id);
    setEditingId(null);
    setShowEditor(false);
  }

  // PUBLIC_INTERFACE
  function handleCancelEditor() {
    setShowEditor(false);
    setEditingId(null);
  }

  // Filtering based on search
  const filteredNotes = searchTerm
    ? notes.filter(
        n =>
          (n.title && n.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (n.content && n.content.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : notes;

  // The note being edited, or empty object for creation
  const noteToEdit =
    editingId != null
      ? notes.find(n => n.id === editingId)
      : { title: "", content: "" };

  return (
    <div className="NotesApp-Layout">
      <Sidebar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onCreateNote={handleCreateNote}
      />
      <section className="MainArea">
        <Header>
          <span style={{ color: "#aaa", fontWeight: 200, marginRight: "auto", fontSize: "1.15rem" }}>
            {showEditor
              ? editingId
                ? "Edit Note"
                : "New Note"
              : "Your Notes"
            }
          </span>
          {showEditor && (
            <button
              className="theme-toggle"
              style={{ marginRight: 10 }}
              onClick={handleCancelEditor}
            >
              ✗ Close
            </button>
          )}
        </Header>
        <main className="NotesContentPane">
          {showEditor ? (
            <NoteEditor
              note={noteToEdit}
              onSave={handleSaveNote}
              onCancel={handleCancelEditor}
              editing={editingId !== null}
            />
          ) : (
            <NotesList
              notes={filteredNotes}
              selectedId={selectedId}
              onSelect={handleSelectNote}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
            />
          )}
        </main>
      </section>
    </div>
  );
}

export default App;
