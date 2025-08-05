import React from "react";
import { COLORS } from "../theme";
import "./Sidebar.css";

/**
 * Sidebar navigation (search + actions)
 * 
 * Props:
 *   searchTerm     string
 *   setSearchTerm  function
 *   onCreateNote   function
 */
 // PUBLIC_INTERFACE
function Sidebar({ searchTerm, setSearchTerm, onCreateNote }) {
  return (
    <aside className="Sidebar">
      <header className="Sidebar-header">
        <h1 className="brand">Notes</h1>
        <button className="Sidebar-create-btn" onClick={onCreateNote}>
          + New Note
        </button>
      </header>
      <div className="Sidebar-search">
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search notes..."
          aria-label="Search notes"
        />
      </div>
    </aside>
  );
}

export default Sidebar;
