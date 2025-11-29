import React, { useState } from "react";
import api from "../api/axiosClient";

const NewEntryPage = () => {
  const [gateName, setGateName] = useState("Main Gate");
  const [plateNumber, setPlateNumber] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imageBase64, setImageBase64] = useState("");
  const [scanMessage, setScanMessage] = useState("");
  const [status, setStatus] = useState("allowed");
  const [loadingScan, setLoadingScan] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setImageFile(file);
    setImageBase64("");
    setScanMessage("");

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result.split(",")[1];
        setImageBase64(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    setScanMessage("");
    setMessage("");
    if (!imageBase64) {
      setScanMessage("Please upload an image first.");
      return;
    }

    try {
      setLoadingScan(true);
      const res = await api.post("/scan", { imageBase64 });
      setPlateNumber(res.data.plateNumber || "");
      setScanMessage(
        `Detected plate: ${res.data.plateNumber || "N/A"} (Raw: ${
          res.data.rawText?.trim() || "no text"
        })`
      );
    } catch (err) {
      console.error(err);
      setScanMessage(
        err.response?.data?.message || "Failed to scan number plate"
      );
    } finally {
      setLoadingScan(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!plateNumber || !gateName) {
      setMessage("Plate number and gate name are required.");
      return;
    }

    try {
      setLoadingSave(true);
      await api.post("/entries", {
        plateNumber,
        gateName,
        imageBase64,
        status
      });
      setMessage("Entry saved successfully.");
      setPlateNumber("");
      setImageFile(null);
      setImageBase64("");
      setScanMessage("");
      setStatus("allowed");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Failed to save entry");
    } finally {
      setLoadingSave(false);
    }
  };

  return (
    <div>
      <h1>New Vehicle Entry</h1>
      {message && <div className="alert alert-info">{message}</div>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Gate Name
          <select value={gateName} onChange={(e) => setGateName(e.target.value)}>
            <option>Main Gate</option>
            <option>Hostel Gate</option>
            <option>Back Gate</option>
          </select>
        </label>

        <label>
          Plate Number
          <input
            value={plateNumber}
            onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
            placeholder="HP12AB3456"
            required
          />
        </label>

        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="allowed">Allowed</option>
            <option value="denied">Denied</option>
          </select>
        </label>

        <label>
          Number Plate Image (optional)
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </label>

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleScan}
            disabled={loadingScan || !imageBase64}
          >
            {loadingScan ? "Scanning..." : "Scan Plate using AI"}
          </button>
          <button className="btn-primary" type="submit" disabled={loadingSave}>
            {loadingSave ? "Saving..." : "Save Entry"}
          </button>
        </div>
      </form>
      {scanMessage && <div className="alert mt">{scanMessage}</div>}
    </div>
  );
};

export default NewEntryPage;
