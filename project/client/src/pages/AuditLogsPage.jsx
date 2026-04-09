import { useEffect, useState } from "react";
import api from "../api/axios.js";

const defaultFilters = {
  ipAddress: "",
  email: "",
  url: "",
  buttonClicked: "",
  startDate: "",
  endDate: ""
};

const AuditLogsPage = () => {
  const [filters, setFilters] = useState(defaultFilters);
  const [logs, setLogs] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchLogs = async (activeFilters = filters) => {
    try {
      setLoading(true);
      setError("");
      const response = await api.get("/audit-logs", {
        params: activeFilters
      });
      setLogs(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load audit logs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(defaultFilters);
  }, []);

  const handleChange = (event) => {
    setFilters((previous) => ({
      ...previous,
      [event.target.name]: event.target.value
    }));
  };

  const handleFilter = (event) => {
    event.preventDefault();
    fetchLogs(filters);
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    fetchLogs(defaultFilters);
  };

  return (
    <section className="content-card">
      <p className="eyebrow">Admin Audit Dashboard</p>
      <h1>Audit logs</h1>
      <p className="lead">
        Filter logs by IP address, email, URL, clicked button, or date range.
      </p>

      <form onSubmit={handleFilter} className="filter-grid">
        <input
          type="text"
          name="ipAddress"
          value={filters.ipAddress}
          onChange={handleChange}
          placeholder="IP address"
        />
        <input
          type="text"
          name="email"
          value={filters.email}
          onChange={handleChange}
          placeholder="Email"
        />
        <input
          type="text"
          name="url"
          value={filters.url}
          onChange={handleChange}
          placeholder="Visited URL"
        />
        <input
          type="text"
          name="buttonClicked"
          value={filters.buttonClicked}
          onChange={handleChange}
          placeholder="Button clicked"
        />
        <input type="date" name="startDate" value={filters.startDate} onChange={handleChange} />
        <input type="date" name="endDate" value={filters.endDate} onChange={handleChange} />

        <button type="submit" className="primary-button">
          Apply filters
        </button>
        <button type="button" className="ghost-button" onClick={handleReset}>
          Reset
        </button>
      </form>

      {error && <p className="error-text">{error}</p>}
      {loading && <p className="info-text">Loading audit logs...</p>}

      {!loading && (
        <div className="logs-grid">
          {logs.map((log) => (
            <article key={log._id} className="log-card">
              <p><strong>Email:</strong> {log.email}</p>
              <p><strong>IP:</strong> {log.ipAddress}</p>
              <p><strong>URL:</strong> {log.url}</p>
              <p><strong>Button:</strong> {log.buttonClicked}</p>
              <p><strong>Method:</strong> {log.method}</p>
              <p><strong>Status:</strong> {log.statusCode}</p>
              <p><strong>Time:</strong> {new Date(log.timestamp).toLocaleString()}</p>
              <pre>{JSON.stringify(log.dataSubmitted, null, 2)}</pre>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default AuditLogsPage;
