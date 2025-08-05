import React from "react";
import "./Header.css";

/**
 * Header/top bar for showing app-level actions
 * 
 * Props:
 *    children: actions/buttons/labels (JSX)
 */
 // PUBLIC_INTERFACE
function Header({ children }) {
  return (
    <header className="AppHeader">
      <div className="AppHeader-content">{children}</div>
    </header>
  );
}

export default Header;
