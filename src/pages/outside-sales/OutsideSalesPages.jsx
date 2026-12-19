import React, { useState, useEffect } from "react";
import { CalendarDays, CheckCircle, Clock, MapPin } from "lucide-react";
import { getCustomers, saveCustomers } from "../../shared/demoStore";
import { apiRequest } from "../../services/api";

function getAssignedVisits() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const customers = getCustomers();

  if (!user.employeeId) {
    return customers.filter((customer) => customer.assignedOutside);
  }

  return customers.filter(
    (customer) =>
      customer.assignedOutside === user.employeeId ||
      customer.assignedOutside === user.id,
  );
}

function updateCustomer(id, changes) {
  const customers = getCustomers();

  const updated = customers.map((customer) =>
    customer.id === id ? { ...customer, ...changes } : customer,
  );

  saveCustomers(updated);
  return updated;
}

function OutsideStat({ title, value, icon: Icon }) {
  return (
    <div className="outside-stat">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
      <div className="outside-stat-icon">
        <Icon size={23} />
      </div>
    </div>
  );
}

function VisitCard({ visit, onStatusUpdate }) {
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  const [selfie, setSelfie] = useState(null);
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState("");

  const [evidence, setEvidence] = useState([]);
  const [evidenceLoading, setEvidenceLoading] = useState(true);

  const updateStatus = async (status) => {
    try {
      setUpdating(true);
      setError("");

      await apiRequest(`/visits/${visit._id}/status`, {
        method: "PUT",
        body: JSON.stringify({ visitStatus: status }),
      });

      onStatusUpdate(visit._id, status);
    } catch (err) {
      setError(err.message || "Unable to update visit status.");
    } finally {
      setUpdating(false);
    }
  };
  const uploadSelfie = async () => {
    if (!selfie) {
      setError("Please select a selfie first.");
      return;
    }

    try {
      setUploading(true);
      setError("");
      setUploadSuccess("");

      const formData = new FormData();
      formData.append("file", selfie);
      formData.append("description", description);

      await apiRequest(`/visits/${visit._id}/evidence`, {
        method: "POST",
        body: formData,
      });

      setUploadSuccess("Selfie uploaded successfully!");
      const data = await apiRequest(`/visits/${visit._id}/evidence`);
      setEvidence(data.evidence || []);
      setSelfie(null);
      setDescription("");

      const fileInput = document.getElementById(`selfie-${visit._id}`);
      if (fileInput) fileInput.value = "";
    } catch (err) {
      setError(err.message || "Unable to upload selfie.");
    } finally {
      setUploading(false);
    }
  };

  const customer = typeof visit.customer === "object" ? visit.customer : null;

  useEffect(() => {
    const fetchEvidence = async () => {
      try {
        const data = await apiRequest(`/visits/${visit._id}/evidence`);
        setEvidence(data.evidence || []);
      } catch (err) {
        console.error("Unable to load visit evidence:", err);
      } finally {
        setEvidenceLoading(false);
      }
    };

    fetchEvidence();
  }, [visit._id]);

  return (
    <article className="outside-visit-card">
      <div className="outside-visit-top">
        <div>
          <span className="outside-visit-label">CUSTOMER VISIT</span>
          <h3>{customer?.name || "Customer details unavailable"}</h3>
          <p>{customer?.propertyType || "Property not specified"}</p>
        </div>

        <span className="outside-visit-date">
          {visit.scheduledDate
            ? new Date(visit.scheduledDate).toLocaleDateString()
            : "Date not set"}
        </span>
      </div>
      <div className="outside-visit-info">
        <p>
          <MapPin size={16} />
          {visit.location?.latitude != null && visit.location?.longitude != null
            ? `${visit.location.latitude}, ${visit.location.longitude}`
            : "Customer location to be confirmed"}
        </p>

        <p>
          <CalendarDays size={16} />
          Visit:{" "}
          {visit.scheduledDate
            ? new Date(visit.scheduledDate).toLocaleString()
            : "Not scheduled"}
        </p>

        <p>
          <Clock size={16} />
          Status: {visit.visitStatus || "Scheduled"}
        </p>
      </div>
      {error && <p className="error-message">{error}</p>}
      <div className="outside-selfie-section">
        <h4>Visit Evidence</h4>

        <label htmlFor={`selfie-${visit._id}`}>
          Upload Customer Visit Selfie
        </label>

        <input
          id={`selfie-${visit._id}`}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="user"
          onChange={(e) => setSelfie(e.target.files[0] || null)}
        />

        <input
          type="text"
          placeholder="Enter description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          type="button"
          className="outside-primary-button"
          onClick={uploadSelfie}
          disabled={uploading || !selfie}
        >
          {uploading ? "Uploading..." : "Upload Selfie"}
        </button>

        {uploadSuccess && <p className="success-message">{uploadSuccess}</p>}
      </div>
      <div className="outside-evidence-list">
        <h4>Uploaded Evidence</h4>

        {evidenceLoading ? (
          <p>Loading evidence...</p>
        ) : evidence.length === 0 ? (
          <p>No evidence uploaded yet.</p>
        ) : (
          <div className="outside-evidence-grid">
            {evidence.map((item) => (
              <div key={item._id} className="outside-evidence-item">
                <img
                  src={item.fileUrl}
                  alt="Visit evidence"
                  className="outside-evidence-image"
                />

                <p>{item.description || item.evidenceType}</p>

                <small>{new Date(item.createdAt).toLocaleString()}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="outside-visit-actions">
        {visit.visitStatus === "Scheduled" && (
          <button
            className="outside-primary-button"
            disabled={updating}
            onClick={() => updateStatus("In Progress")}
          >
            <MapPin size={16} />
            {updating ? "Updating..." : "Reached Location / Start Visit"}
          </button>
        )}

        {visit.visitStatus === "In Progress" && (
          <button
            className="outside-success-button"
            disabled={updating}
            onClick={() => updateStatus("Completed")}
          >
            <CheckCircle size={16} />
            {updating ? "Updating..." : "Complete Visit"}
          </button>
        )}

        {visit.visitStatus === "Completed" && (
          <span className="outside-completed">
            <CheckCircle size={16} /> Visit Completed
          </span>
        )}

        {visit.visitStatus === "Cancelled" && (
          <span className="outside-completed">Visit Cancelled</span>
        )}
      </div>
    </article>
  );
}

export function OutsideSalesDashboard() {
  const [stats, setStats] = useState({
    assignedVisits: 0,
    completedVisits: 0,
    pendingVisits: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  React.useEffect(() => {
    async function fetchDashboardData() {
      try {
        setError("");

        const user = JSON.parse(localStorage.getItem("user") || "{}");

        if (!user.id) {
          throw new Error("Employee ID not found. Please log in again.");
        }

        const data = await apiRequest(`/visits/employee/${user.id}`);

        const visits = data.visits || [];

        setStats({
          assignedVisits: visits.length,
          completedVisits: visits.filter(
            (visit) => visit.visitStatus === "Completed",
          ).length,
          pendingVisits: visits.filter(
            (visit) =>
              visit.visitStatus === "Scheduled" ||
              visit.visitStatus === "In Progress",
          ).length,
        });
      } catch (err) {
        setError(err.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return <p className="empty-state">Loading dashboard...</p>;
  }

  return (
    <>
      {error && <p className="error-message">{error}</p>}

      <div className="outside-stats-grid">
        <OutsideStat
          title="Assigned Visits"
          value={stats.assignedVisits}
          icon={CalendarDays}
        />

        <OutsideStat
          title="Completed Visits"
          value={stats.completedVisits}
          icon={CheckCircle}
        />

        <OutsideStat
          title="Pending Visits"
          value={stats.pendingVisits}
          icon={Clock}
        />
      </div>
    </>
  );
}

export function OutsideSalesVisits() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchVisits() {
      try {
        setError("");

        const user = JSON.parse(localStorage.getItem("user") || "{}");

        if (!user.id) {
          throw new Error("Employee ID not found. Please log in again.");
        }

        const data = await apiRequest(`/visits/employee/${user.id}`);

        setVisits(data.visits || []);
      } catch (err) {
        setError(err.message || "Unable to load visits.");
      } finally {
        setLoading(false);
      }
    }

    fetchVisits();
  }, []);

  const handleStatusUpdate = (visitId, visitStatus) => {
    setVisits((previous) =>
      previous.map((visit) =>
        visit._id === visitId ? { ...visit, visitStatus } : visit,
      ),
    );
  };

  if (loading) {
    return <p className="empty-state">Loading visits...</p>;
  }

  return (
    <div className="outside-visits-page">
      <div className="outside-section-heading">
        <div>
          <h2>My Assigned Visits</h2>
          <p>View and update your customer visits.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      {visits.length === 0 && !error && (
        <div className="outside-empty">No customer visits assigned yet.</div>
      )}

      <div className="outside-visit-list">
        {visits.map((visit) => (
          <VisitCard
            key={visit._id}
            visit={visit}
            onStatusUpdate={handleStatusUpdate}
          />
        ))}
      </div>
    </div>
  );
}

export function OutsideSalesHistory() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        if (!user.id) {
          throw new Error("Employee ID not found. Please log in again.");
        }

        const data = await apiRequest(`/visits/employee/${user.id}`);

        const completedVisits = (data.visits || []).filter(
          (visit) => visit.visitStatus === "Completed",
        );

        setVisits(completedVisits);
      } catch (err) {
        setError(err.message || "Failed to load visit history.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="outside-panel">
      <h2>Completed Visit History</h2>

      {loading && <p>Loading visit history...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <div className="outside-table-wrap">
          <table className="outside-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Property</th>
                <th>Visit Date</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              {visits.map((visit) => {
                const customer =
                  typeof visit.customer === "object" ? visit.customer : null;

                return (
                  <tr key={visit._id}>
                    <td>{customer?.name || "—"}</td>
                    <td>{customer?.propertyType || "—"}</td>
                    <td>
                      {visit.scheduledDate
                        ? new Date(visit.scheduledDate).toLocaleDateString(
                            "en-IN",
                          )
                        : "—"}
                    </td>
                    <td>{visit.outcome || "Completed"}</td>
                  </tr>
                );
              })}

              {visits.length === 0 && (
                <tr>
                  <td colSpan="4">No completed visits yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function OutsideSalesProfile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="outside-panel outside-profile">
      <div className="outside-profile-avatar">
        {(user.name || "O").charAt(0).toUpperCase()}
      </div>
      <h2>{user.name || "Outside Sales Employee"}</h2>
      <p>{user.email || "outside@example.com"}</p>

      <div className="outside-profile-details">
        <p>
          <strong>Role:</strong> Outside Sales
        </p>
        <p>
          <strong>Employee ID:</strong>{" "}
          {user.employeeId || user.id || "Not assigned"}
        </p>
      </div>
    </div>
  );
}
