import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Freshdesk</h2>
      <Link to="/">Tickets</Link>
      <Link to="/contacts">Contacts</Link>
    </div>
  );
}

export default Sidebar;