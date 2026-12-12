import React, { useState } from "react";
import { CalendarDays, CheckCircle, Clock, MapPin } from "lucide-react";
import { getCustomers, saveCustomers } from "../../shared/demoStore";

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

function VisitCard({ visit, onRefresh }) {
  const [selfie, setSelfie] = useState(null);

  const startVisit = () => {
    updateCustomer(visit.id, {
      visitStarted: true,
      visitStartTime: new Date().toLocaleString(),
    });
    onRefresh();
  };

  const stopVisit = () => {
    updateCustomer(visit.id, {
      visitStarted: false,
      visitCompleted: true,
      visitEndTime: new Date().toLocaleString(),
    });
    onRefresh();
  };

  const updateOutcome = (outcome) => {
    updateCustomer(visit.id, { outcome });
    onRefresh();
  };

  const uploadSelfie = (event) => {
    const file = event.target.files?.[0];
    if (file) setSelfie(file.name);
  };

  return (
    <article className="outside-visit-card">
      <div className="outside-visit-top">
        <div>
          <span className="outside-visit-label">CUSTOMER VISIT</span>
          <h3>{visit.name}</h3>
          <p>{visit.property}</p>
        </div>
        <span className="outside-visit-date">
          {visit.visitDate || "Date not set"}
        </span>
      </div>

      <div className="outside-visit-info">
        <p>
          <MapPin size={16} /> Customer location to be confirmed
        </p>
        <p>
          <CalendarDays size={16} /> Visit: {visit.visitDate || "Not scheduled"}
        </p>
        <p>
          <Clock size={16} /> Status:{" "}
          {visit.visitCompleted
            ? "Completed"
            : visit.visitStarted
              ? "In Progress"
              : "Scheduled"}
        </p>
      </div>

      <div className="outside-visit-actions">
        {!visit.visitStarted && !visit.visitCompleted && (
          <button className="outside-primary-button" onClick={startVisit}>
            <MapPin size={16} /> Reached Location / Start Visit
          </button>
        )}

        {visit.visitStarted && (
          <button className="outside-success-button" onClick={stopVisit}>
            <CheckCircle size={16} /> Complete Visit
          </button>
        )}

        {visit.visitCompleted && (
          <span className="outside-completed">
            <CheckCircle size={16} /> Visit Completed
          </span>
        )}
      </div>

      <div className="outside-visit-extra">
        <label>
          Customer Selfie
          <input type="file" accept="image/*" onChange={uploadSelfie} />
        </label>
        {selfie && <small>Selected file: {selfie}</small>}

        <label>
          Visit Outcome
          <select
            value={visit.outcome || "Pending"}
            onChange={(e) => updateOutcome(e.target.value)}
          >
            <option>Pending</option>
            <option>Interested</option>
            <option>Not Interested</option>
            <option>Follow-up Required</option>
            <option>Deal Closed</option>
          </select>
        </label>
      </div>
    </article>
  );
}

export function OutsideSalesDashboard() {
  const visits = getAssignedVisits();

  return (
    <div className="outside-stats-grid">
      <OutsideStat
        title="Assigned Visits"
        value={visits.length}
        icon={CalendarDays}
      />
      <OutsideStat
        title="Completed Visits"
        value={visits.filter((v) => v.visitCompleted).length}
        icon={CheckCircle}
      />
      <OutsideStat
        title="Pending Visits"
        value={visits.filter((v) => !v.visitCompleted).length}
        icon={Clock}
      />
    </div>
  );
}

export function OutsideSalesVisits() {
  const [refresh, setRefresh] = useState(0);
  const visits = getAssignedVisits();

  const reload = () => setRefresh((value) => value + 1);

  return (
    <div className="outside-visits-page">
      <div className="outside-section-heading">
        <div>
          <h2>My Assigned Visits</h2>
          <p>View and update your customer visits.</p>
        </div>
      </div>

      {visits.length === 0 && (
        <div className="outside-empty">No customer visits assigned yet.</div>
      )}

      <div className="outside-visit-list">
        {visits.map((visit) => (
          <VisitCard key={visit.id} visit={visit} onRefresh={reload} />
        ))}
      </div>
    </div>
  );
}

export function OutsideSalesHistory() {
  const visits = getAssignedVisits().filter((visit) => visit.visitCompleted);

  return (
    <div className="outside-panel">
      <h2>Completed Visit History</h2>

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
            {visits.map((visit) => (
              <tr key={visit.id}>
                <td>{visit.name}</td>
                <td>{visit.property}</td>
                <td>{visit.visitDate || "--"}</td>
                <td>{visit.outcome || "Pending"}</td>
              </tr>
            ))}
            {visits.length === 0 && (
              <tr>
                <td colSpan="4">No completed visits yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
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
