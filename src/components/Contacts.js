import React, { useEffect, useState } from "react";
import axios from "axios";

function Contacts() {
  const API = "http://localhost:8080/api/contacts";

  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const res = await axios.get(API);
    setContacts(res.data);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await axios.put(`${API}/${editingId}`, formData);
      setEditingId(null);
    } else {
      await axios.post(API, formData);
    }

    setFormData({ name: "", email: "", phone: "", company: "" });
    fetchContacts();
  };

  const deleteContact = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchContacts();
  };

  const editContact = (contact) => {
    setFormData(contact);
    setEditingId(contact.id);
  };

  return (
    <div>
      <h2>Contacts</h2>

      {/* Contact Form */}
      <div className="enterprise-card form-card">
        <h3>{editingId ? "Edit Contact" : "Create Contact"}</h3>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId ? "Update Contact" : "Create Contact"}
          </button>
        </form>
      </div>

      {/* Contact Cards */}
      <div className="card-grid">
        {contacts.map((contact) => (
          <div key={contact.id} className="enterprise-card">
            <h4>{contact.name}</h4>
            <p>Email: {contact.email}</p>
            <p>Phone: {contact.phone}</p>
            <p>Company: {contact.company}</p>

            <div className="button-group">
              <button onClick={() => editContact(contact)}>Edit</button>
              <button
                className="delete"
                onClick={() => deleteContact(contact.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contacts;