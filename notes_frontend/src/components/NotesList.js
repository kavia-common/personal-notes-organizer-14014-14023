import React from "react";
import NoteCard from "./NoteCard";
import "./NotesList.css";

/**
 * Shows a grid/list of all notes. 
 *
 * Props:
 *   notes       array of note objects
 *   selectedId  selected note ID
 *   onSelect    function (id)
 *   onEdit      function (id)
 *   onDelete    function (id)
 */
 // PUBLIC_INTERFACE
function NotesList({ notes, selectedId, onSelect, onEdit, onDelete }) {
  if (notes.length === 0) {
    return (
      <div className="NotesList-empty">
        <span className="emoji" role="img" aria-label="">📝</span>
        No notes found.
      </div>
    );
  }

  return (
    <div className="NotesList">
      {notes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onSelect={onSelect}
          onEdit={onEdit}
          onDelete={onDelete}
          isSelected={note.id === selectedId}
        />
      ))}
    </div>
  );
}

export default NotesList;
