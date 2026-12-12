import React, { useMemo, useState } from "react";
import { Users, UserCheck, CalendarDays, Search } from "lucide-react";
import { getCustomers, saveCustomers } from "../../shared/demoStore";

function getAssignedCustomers() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const customers = getCustomers();

  // Demo mode: show sample customers if the dummy login
  // does not have an employeeId assigned.
  if (!user.employeeId) return customers;

  return customers.filter(
    (customer) =>
      customer.assignedInside === user.employeeId ||
      customer.assignedInside === user.id,
  );
}

function InsideStat({ title, value, icon: Icon }) {
  return (
    <div className="inside-stat">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
      <div className="inside-stat-icon">
        <Icon size={23} />
      </div>
    </div>
  );
}

function CustomerTable({ customers, onUpdate }) {
  return (
    <div className="inside-table-wrap">
      <table className="inside-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Phone</th>
            <th>Property</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>XXXXXX{String(customer.phone).slice(-4)}</td>
              <td>{customer.property}</td>
              <td>{customer.status}</td>
              <td>
                <select
                  value={customer.status}
                  onChange={(e) => onUpdate(customer.id, e.target.value)}
                >
                  <option>New</option>
                  <option>Interested</option>
                  <option>Not Interested</option>
                </select>
              </td>
            </tr>
          ))}
          {customers.length === 0 && (
            <tr>
              <td colSpan="5">No customers assigned yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function InsideSalesDashboard() {
  const customers = getAssignedCustomers();

  return (
    <div className="inside-stats-grid">
      <InsideStat
        title="Assigned Customers"
        value={customers.length}
        icon={Users}
      />
      <InsideStat
        title="Interested"
        value={customers.filter((c) => c.status === "Interested").length}
        icon={UserCheck}
      />
      <InsideStat
        title="Scheduled Visits"
        value={customers.filter((c) => c.visitDate).length}
        icon={CalendarDays}
      />
    </div>
  );
}

export function InsideSalesCustomers() {
  const [customers, setCustomers] = useState(getAssignedCustomers());
  const [search, setSearch] = useState("");

  const updateStatus = (id, status) => {
    const allCustomers = getCustomers();
    const updated = allCustomers.map((customer) =>
      customer.id === id ? { ...customer, status } : customer,
    );

    saveCustomers(updated);
    setCustomers(
      updated.filter((customer) =>
        customers.some((item) => item.id === customer.id),
      ),
    );
  };

  const filtered = useMemo(
    () =>
      customers.filter((customer) =>
        `${customer.name} ${customer.property}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [customers, search],
  );

  return (
    <div className="inside-panel">
      <div className="inside-panel-heading">
        <h2>Assigned Customers</h2>
        <div className="inside-search">
          <Search size={17} />
          <input
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <CustomerTable customers={filtered} onUpdate={updateStatus} />

      <p className="inside-note">
        Customer phone numbers are masked in this demo. Real access control must
        also be enforced by the backend.
      </p>
    </div>
  );
}

export function InsideSalesVisits() {
  const visits = getAssignedCustomers().filter(
    (customer) => customer.visitDate,
  );

  return (
    <div className="inside-panel">
      <h2>Scheduled Visits</h2>
      <div className="inside-table-wrap">
        <table className="inside-table">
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
                <td>{visit.visitDate}</td>
                <td>{visit.outcome || "Pending"}</td>
              </tr>
            ))}
            {visits.length === 0 && (
              <tr>
                <td colSpan="4">No visits scheduled.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function InsideSalesProfile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="inside-panel inside-profile">
      <div className="inside-profile-avatar">
        {(user.name || "I").charAt(0).toUpperCase()}
      </div>
      <h2>{user.name || "Inside Sales Employee"}</h2>
      <p>{user.email || "inside@example.com"}</p>
      <div className="inside-profile-details">
        <p>
          <strong>Role:</strong> Inside Sales
        </p>
        <p>
          <strong>Employee ID:</strong>{" "}
          {user.employeeId || user.id || "Not assigned"}
        </p>
      </div>
    </div>
  );
}
