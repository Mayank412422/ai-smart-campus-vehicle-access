import React from "react";

const EntriesTable = ({ entries }) => {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Plate</th>
          <th>Gate</th>
          <th>Time</th>
          <th>Status</th>
          <th>Registered</th>
          <th>Alert</th>
          <th>Marked By</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((e) => (
          <tr key={e._id}>
            <td>{e.plateNumber}</td>
            <td>{e.gateName}</td>
            <td>{new Date(e.entryTime).toLocaleString()}</td>
            <td>
              <span
                className={
                  "badge " +
                  (e.status === "allowed" ? "badge-success" : "badge-danger")
                }
              >
                {e.status}
              </span>
            </td>
            <td>
              <span
                className={
                  "badge " +
                  (e.isRegistered ? "badge-success" : "badge-warning")
                }
              >
                {e.isRegistered ? "Known" : "Unknown"}
              </span>
            </td>
            <td>
              {e.alertSent ? (
                <span className="badge badge-danger">Alert Sent</span>
              ) : (
                <span className="badge">No Alert</span>
              )}
            </td>
            <td>{e.markedBy?.name || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EntriesTable;
