import React, { useRef, useEffect } from "react";
import { COLORS } from "../theme";
import "./NoteEditor.css";

/**
 * Editor for creating/editing a note
 * 
 * Props:
 *   note        Note object
 *   onSave      function (noteData)
 *   onCancel    function
 *   editing     boolean (true if editing, false if creating)
 */
 // PUBLIC_INTERFACE
function NoteEditor({ note, onSave, onCancel, editing }) {
  const titleRef = useRef(null);

  useEffect(() => {
    // Focus the title input for accessibility
    if (titleRef.current) titleRef.current.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const data = {
      ...note,
      title: e.target.title.value.trim(),
      content: e.target.content.value.trim()
    };
    onSave(data);
  }

  return (
    <div className="NoteEditor">
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          defaultValue={note.title}
          placeholder="Title"
          ref={titleRef}
          className="NoteEditor-title"
          maxLength={72}
          aria-label="Title"
        />
        <textarea
          name="content"
          defaultValue={note.content}
          placeholder="Type your note here..."
          className="NoteEditor-content"
          rows={10}
          aria-label="Content"
        />
        <div className="NoteEditor-actions">
          <button className="NoteEditor-save" type="submit">
            {editing ? "Save Changes" : "Create Note"}
          </button>
          <button className="NoteEditor-cancel" type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default NoteEditor;
