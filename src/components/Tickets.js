import React, { useEffect, useState } from "react";
import axios from "axios";

function Tickets() {
  const API = "http://localhost:8080/api/tickets";

  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    const res = await axios.get(API);
    setTickets(res.data);
  };

  return (
    <div>
      <h2>Tickets</h2>
      <div className="card-grid">
        {tickets.map(ticket => (
          <div key={ticket.id} className="enterprise-card">
            <h4>{ticket.subject}</h4>
            <p>{ticket.description}</p>
            <span className={`status ${ticket.status.toLowerCase()}`}>
              {ticket.status}
            </span>
            <p>Priority: {ticket.priority}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tickets;