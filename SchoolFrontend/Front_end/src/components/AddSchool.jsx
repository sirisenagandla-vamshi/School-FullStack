import React, { useState } from "react";
import axios from "axios";

export default function AddSchool() {
  const [form, setForm] = useState({
    name: "",
    email_id: "",
    address: "",
    city: "",
    state: "",
    contact: ""
  });
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append("image", file);  

      await axios.post("http://localhost:5000/api/schools", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("School added!");
   
      setForm({ name: "", email_id: "", address: "", city: "", state: "", contact: "" });
      setFile(null);
      e.target.reset();
    } catch (err) {
      console.error(err);
      alert("Failed to add school");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container">
      <h2 className="mb-4">Add School</h2>
      <form onSubmit={onSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">School Name</label>
            <input className="form-control" name="name" value={form.name} onChange={onChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" name="email_id" value={form.email_id} onChange={onChange} />
          </div>

          <div className="col-12">
            <label className="form-label">Address</label>
            <input className="form-control" name="address" value={form.address} onChange={onChange} />
          </div>

          <div className="col-md-4">
            <label className="form-label">City</label>
            <input className="form-control" name="city" value={form.city} onChange={onChange} />
          </div>
          <div className="col-md-4">
            <label className="form-label">State</label>
            <input className="form-control" name="state" value={form.state} onChange={onChange} />
          </div>
          <div className="col-md-4">
            <label className="form-label">Contact</label>
            <input className="form-control" name="contact" value={form.contact} onChange={onChange} />
          </div>

          <div className="col-12">
            <label className="form-label">School Image</label>
            <input type="file" className="form-control" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </div>
        </div>

        <button className="btn btn-primary mt-3" disabled={saving}>
          {saving ? "Saving..." : "Add School"}
        </button>
      </form>
    </div>
  );
}
