import React, { useEffect, useState } from "react";
import api from "../api/axiosClient";
import StatCard from "../components/StatCard";
import EntriesTable from "../components/EntriesTable";

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, entriesRes] = await Promise.all([
          api.get("/stats"),
          api.get("/entries?limit=10")
        ]);
        setStats(statsRes.data);
        setEntries(entriesRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      {stats && (
        <div className="stats-grid">
          <StatCard label="Today's Entries" value={stats.todayCount} />
          <StatCard label="Total Entries" value={stats.totalCount} />
          <StatCard label="Allowed" value={stats.allowedCount} />
          <StatCard label="Denied" value={stats.deniedCount} />
          <StatCard label="Unknown Vehicles" value={stats.unknownCount} />
        </div>
      )}

      <h2 className="mt-lg">Recent Entries</h2>
      <EntriesTable entries={entries} />
    </div>
  );
};

export default DashboardPage;
