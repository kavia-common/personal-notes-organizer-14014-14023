import React from "react";
import { COLORS } from "../theme";
import "./NoteCard.css";

/**
 * Single Note card in the grid
 *
 * Props:
 *   note         Note object
 *   onSelect     function (called when clicked)
 *   onEdit       function
 *   onDelete     function
 *   isSelected   boolean
 */
 // PUBLIC_INTERFACE
function NoteCard({ note, onSelect, onEdit, onDelete, isSelected }) {
  return (
    <div
      className={`NoteCard${isSelected ? " selected" : ""}`}
      onClick={() => onSelect(note.id)}
      tabIndex={0}
      aria-label={`Note: ${note.title || "Untitled"}`}
    >
      <div className="NoteCard-title-row">
        <div className="NoteCard-title">{note.title || <em>Untitled</em>}</div>
        <div className="NoteCard-actions">
          <button
            title="Edit note"
            className="NoteCard-edt"
            onClick={e => { e.stopPropagation(); onEdit(note.id);}}
          >
            ✎
          </button>
          <button
            title="Delete note"
            className="NoteCard-del"
            onClick={e => { e.stopPropagation(); onDelete(note.id);}}
          >
            🗑
          </button>
        </div>
      </div>
      <div className="NoteCard-content">
        {note.content ? note.content.split("\n")[0].slice(0,70) : <span className="muted">No content</span>}
      </div>
      <div className="NoteCard-meta">
        <span>
          {note.updated
            ? new Date(note.updated).toLocaleString()
            : "Not saved"}
        </span>
      </div>
    </div>
  );
}

export default NoteCard;
