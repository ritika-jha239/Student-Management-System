import React, { useState } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    marks: ""
  });
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);



  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };



  const isValid = () => {
    if (!form.name || !form.email || !form.marks) {
      alert("All fields required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert("Enter a valid email address");
      return false;
    }
    return true;
  };


  

  const handleSubmit = () => {
    if (!isValid()) return;
    if (editId) {
      setStudents(prev =>
        prev.map(s =>
          s.id === editId ? { ...form, id: editId } : s
        )
      );
      setEditId(null);
    } else {
      const newStudent = { ...form, id: Date.now() };
      setStudents(prev => [...prev, newStudent]);
    }
    setForm({ name: "", email: "", marks: "" });
  };


  

  const handleDelete = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };


  
  const handleEdit = (student) => {
    setForm({ name: student.name, email: student.email, marks: student.marks });
    setEditId(student.id);
  };

  const handleCancel = () => {
    setForm({ name: "", email: "", marks: "" });
    setEditId(null);
  };


  
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Student Manager</h1>

      {/* FORM */}
      <div className="form-section">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="marks"
          placeholder="Marks"
          value={form.marks}
          onChange={handleChange}
        />
        <div className="form-buttons">
          <button className="btn-submit" onClick={handleSubmit}>
            {editId ? "Update" : "Add"}
          </button>
          {editId && (
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* SEARCH */}
      <input
        className="search-input"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* DISPLAY */}
      <div className="student-list">
        {filteredStudents.length === 0 && (
          <p className="empty-msg">No students found.</p>
        )}
        {filteredStudents.map(s => (
          <div className="student-card" key={s.id}>
            <div className="student-info">
              <span className="student-name">{s.name}</span>
              <span className="student-email">{s.email}</span>
              <span className="student-marks">Marks: {s.marks}</span>
            </div>
            <div className="card-buttons">
              <button className="btn-edit" onClick={() => handleEdit(s)}>Edit</button>
              <button className="btn-delete" onClick={() => handleDelete(s.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
