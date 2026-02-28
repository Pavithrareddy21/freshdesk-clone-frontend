import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const TICKET_API = "http://localhost:8080/api/tickets";
const CONTACT_API = "http://localhost:8080/api/contacts";

function App() {
  const [view, setView] = useState("dashboard");

  const [tickets, setTickets] = useState([]);
  const [contacts, setContacts] = useState([]);

  const [search, setSearch] = useState("");

  const [ticketForm, setTicketForm] = useState({
    subject: "",
    description: "",
    status: "Open",
    priority: "Low",
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const [editingTicketId, setEditingTicketId] = useState(null);
  const [editingContactId, setEditingContactId] = useState(null);

  useEffect(() => {
    fetchTickets();
    fetchContacts();
  }, []);

  const fetchTickets = async () => {
    const res = await axios.get(TICKET_API);
    setTickets(res.data);
  };

  const fetchContacts = async () => {
    const res = await axios.get(CONTACT_API);
    setContacts(res.data);
  };

  const handleTicketSubmit = async (e) => {
    e.preventDefault();

    if (editingTicketId) {
      await axios.put(`${TICKET_API}/${editingTicketId}`, ticketForm);
      setEditingTicketId(null);
    } else {
      await axios.post(TICKET_API, ticketForm);
    }

    setTicketForm({ subject: "", description: "", status: "Open", priority: "Low" });
    fetchTickets();
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    if (editingContactId) {
      await axios.put(`${CONTACT_API}/${editingContactId}`, contactForm);
      setEditingContactId(null);
    } else {
      await axios.post(CONTACT_API, contactForm);
    }

    setContactForm({ name: "", email: "", phone: "", company: "" });
    fetchContacts();
  };

  const deleteTicket = async (id) => {
    await axios.delete(`${TICKET_API}/${id}`);
    fetchTickets();
  };

  const deleteContact = async (id) => {
    await axios.delete(`${CONTACT_API}/${id}`);
    fetchContacts();
  };

  const editTicket = (ticket) => {
    setTicketForm(ticket);
    setEditingTicketId(ticket.id);
  };

  const editContact = (contact) => {
    setContactForm(contact);
    setEditingContactId(contact.id);
  };

  const filteredTickets = tickets.filter((t) =>
    t.subject.toLowerCase().includes(search.toLowerCase())
  );

  const openCount = tickets.filter((t) => t.status === "Open").length;
  const closedCount = tickets.filter((t) => t.status === "Closed").length;

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>Freshdesk</h2>
        <button onClick={() => setView("dashboard")}>Dashboard</button>
        <button onClick={() => setView("tickets")}>Tickets</button>
        <button onClick={() => setView("contacts")}>Contacts</button>
      </div>

      <div className="main">

        {view === "dashboard" && (
          <>
            <h1>Dashboard Analytics</h1>
            <div className="analytics">
              <div className="card">Total Tickets: {tickets.length}</div>
              <div className="card">Open Tickets: {openCount}</div>
              <div className="card">Closed Tickets: {closedCount}</div>
              <div className="card">Total Contacts: {contacts.length}</div>
            </div>
          </>
        )}

        {view === "tickets" && (
          <>
            <h1>Tickets</h1>

            <input
              placeholder="Search tickets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search"
            />

            <form onSubmit={handleTicketSubmit} className="form">
              <input
                placeholder="Subject"
                value={ticketForm.subject}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, subject: e.target.value })
                }
                required
              />
              <input
                placeholder="Description"
                value={ticketForm.description}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, description: e.target.value })
                }
                required
              />
              <select
                value={ticketForm.status}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, status: e.target.value })
                }
              >
                <option>Open</option>
                <option>Closed</option>
              </select>
              <select
                value={ticketForm.priority}
                onChange={(e) =>
                  setTicketForm({ ...ticketForm, priority: e.target.value })
                }
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <button type="submit">
                {editingTicketId ? "Update Ticket" : "Create Ticket"}
              </button>
            </form>

            <div className="grid">
              {filteredTickets.map((t) => (
                <div key={t.id} className="card">
                  <h3>{t.subject}</h3>
                  <p>{t.description}</p>
                  <p>Status: {t.status}</p>
                  <p>Priority: {t.priority}</p>
                  <div className="actions">
                    <button onClick={() => editTicket(t)}>Edit</button>
                    <button onClick={() => deleteTicket(t.id)} className="danger">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {view === "contacts" && (
          <>
            <h1>Contacts</h1>

            <form onSubmit={handleContactSubmit} className="form">
              <input
                placeholder="Name"
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
                required
              />
              <input
                placeholder="Email"
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({ ...contactForm, email: e.target.value })
                }
                required
              />
              <input
                placeholder="Phone"
                value={contactForm.phone}
                onChange={(e) =>
                  setContactForm({ ...contactForm, phone: e.target.value })
                }
              />
              <input
                placeholder="Company"
                value={contactForm.company}
                onChange={(e) =>
                  setContactForm({ ...contactForm, company: e.target.value })
                }
              />

              <button type="submit">
                {editingContactId ? "Update Contact" : "Add Contact"}
              </button>
            </form>

            <div className="grid">
              {contacts.map((c) => (
                <div key={c.id} className="card">
                  <h3>{c.name}</h3>
                  <p>{c.email}</p>
                  <p>{c.phone}</p>
                  <p>{c.company}</p>
                  <div className="actions">
                    <button onClick={() => editContact(c)}>Edit</button>
                    <button onClick={() => deleteContact(c.id)} className="danger">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default App;