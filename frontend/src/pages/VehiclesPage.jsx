import React, { useEffect, useState } from "react";
import api from "../api/axiosClient";

const emptyForm = {
  plateNumber: "",
  ownerName: "",
  ownerType: "Student",
  department: "",
  contactNumber: ""
};

const VehiclesPage = () => {
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const loadVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      if (editingId) {
        await api.put(`/vehicles/${editingId}`, form);
        setMessage("Vehicle updated successfully.");
      } else {
        await api.post("/vehicles", form);
        setMessage("Vehicle added successfully.");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadVehicles();
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Save failed");
    }
  };

  const handleEdit = (v) => {
    setEditingId(v._id);
    setForm({
      plateNumber: v.plateNumber,
      ownerName: v.ownerName,
      ownerType: v.ownerType,
      department: v.department || "",
      contactNumber: v.contactNumber || ""
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;
    try {
      await api.delete(`/vehicles/${id}`);
      loadVehicles();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  return (
    <div>
      <h1>Registered Vehicles</h1>
      {message && <div className="alert alert-info">{message}</div>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Plate Number
          <input
            name="plateNumber"
            value={form.plateNumber}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Owner Name
          <input
            name="ownerName"
            value={form.ownerName}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Owner Type
          <select
            name="ownerType"
            value={form.ownerType}
            onChange={handleChange}
          >
            <option>Student</option>
            <option>Staff</option>
            <option>Visitor</option>
          </select>
        </label>
        <label>
          Department (optional)
          <input
            name="department"
            value={form.department}
            onChange={handleChange}
          />
        </label>
        <label>
          Contact Number (optional)
          <input
            name="contactNumber"
            value={form.contactNumber}
            onChange={handleChange}
          />
        </label>
        <div className="form-actions">
          <button className="btn-primary" type="submit">
            {editingId ? "Update Vehicle" : "Add Vehicle"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2 className="mt-lg">Vehicle List</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Plate</th>
            <th>Owner</th>
            <th>Type</th>
            <th>Department</th>
            <th>Contact</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((v) => (
            <tr key={v._id}>
              <td>{v.plateNumber}</td>
              <td>{v.ownerName}</td>
              <td>{v.ownerType}</td>
              <td>{v.department || "-"}</td>
              <td>{v.contactNumber || "-"}</td>
              <td>
                <button
                  className="btn-link"
                  onClick={() => handleEdit(v)}
                >
                  Edit
                </button>
                <button
                  className="btn-link text-danger"
                  onClick={() => handleDelete(v._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VehiclesPage;
