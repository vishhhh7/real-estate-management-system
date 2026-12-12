import React, { useState } from "react";
import {
  Users,
  UserRound,
  TrendingUp,
  CalendarCheck,
  Plus,
  Search,
} from "lucide-react";
import {
  getEmployees,
  saveEmployees,
  getCustomers,
  getAttendance,
} from "../../shared/demoStore";

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="admin-stat-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
      <div className="admin-stat-icon" style={{ color }}>
        <Icon size={24} />
      </div>
    </div>
  );
}

function AdminTable({ headers, children }) {
  return (
    <div className="admin-table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function AdminDashboard() {
  const employees = getEmployees();
  const customers = getCustomers();
  const attendance = getAttendance();

  return (
    <>
      <div className="admin-stats-grid">
        <StatCard
          title="Total Employees"
          value={employees.length}
          icon={Users}
          color="#2563EB"
        />
        <StatCard
          title="Total Customers"
          value={customers.length}
          icon={UserRound}
          color="#16A34A"
        />
        <StatCard
          title="Interested Leads"
          value={customers.filter((c) => c.status === "Interested").length}
          icon={TrendingUp}
          color="#D97706"
        />
        <StatCard
          title="Present Today"
          value={attendance.filter((a) => a.status === "Present").length}
          icon={CalendarCheck}
          color="#7C3AED"
        />
      </div>

      <div className="admin-panel">
        <h2>Recent Employees</h2>
        <AdminTable headers={["Name", "Email", "Position", "Status"]}>
          {employees.slice(0, 5).map((employee) => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.position}</td>
              <td>
                <span className="admin-status">{employee.status}</span>
              </td>
            </tr>
          ))}
        </AdminTable>
      </div>

      <div className="admin-panel">
        <h2>Recent Customers</h2>
        <AdminTable headers={["Name", "Phone", "Property", "Status"]}>
          {customers.slice(0, 5).map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.phone}</td>
              <td>{customer.property}</td>
              <td>{customer.status}</td>
            </tr>
          ))}
        </AdminTable>
      </div>
    </>
  );
}

export function AdminSales() {
  const customers = getCustomers();
  const interested = customers.filter((c) => c.status === "Interested").length;
  const notInterested = customers.filter(
    (c) => c.status === "Not Interested",
  ).length;

  return (
    <div className="admin-stats-grid">
      <StatCard
        title="Total Leads"
        value={customers.length}
        icon={Users}
        color="#2563EB"
      />
      <StatCard
        title="Interested"
        value={interested}
        icon={TrendingUp}
        color="#16A34A"
      />
      <StatCard
        title="Not Interested"
        value={notInterested}
        icon={UserRound}
        color="#DC2626"
      />
    </div>
  );
}

export function AdminEmployees() {
  const [employees, setEmployees] = useState(getEmployees());
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Inside Sales",
  });

  const addEmployee = (e) => {
    e.preventDefault();

    const updated = [
      ...employees,
      {
        ...form,
        id: `e${Date.now()}`,
        status: "Active",
      },
    ];

    setEmployees(updated);
    saveEmployees(updated);
    setForm({ name: "", email: "", phone: "", position: "Inside Sales" });
    setShowForm(false);
  };

  const filtered = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.position}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="admin-panel">
      <div className="admin-panel-heading">
        <h2>All Employees</h2>
        <button
          className="admin-primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={17} /> Add Employee
        </button>
      </div>

      {showForm && (
        <form className="admin-form" onSubmit={addEmployee}>
          <input
            required
            placeholder="Employee name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            required
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <select
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
          >
            <option>Inside Sales</option>
            <option>Outside Sales</option>
            <option>Executive</option>
          </select>
          <button className="admin-primary-button" type="submit">
            Save Employee
          </button>
        </form>
      )}

      <div className="admin-search admin-table-search">
        <Search size={17} />
        <input
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <AdminTable headers={["Name", "Email", "Phone", "Position", "Status"]}>
        {filtered.map((employee) => (
          <tr key={employee.id}>
            <td>{employee.name}</td>
            <td>{employee.email}</td>
            <td>{employee.phone}</td>
            <td>{employee.position}</td>
            <td>
              <span className="admin-status">{employee.status}</span>
            </td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}

export function AdminCustomers() {
  const customers = getCustomers();

  return (
    <div className="admin-panel">
      <h2>All Customers</h2>
      <AdminTable headers={["Name", "Phone", "Email", "Property", "Status"]}>
        {customers.map((customer) => (
          <tr key={customer.id}>
            <td>{customer.name}</td>
            <td>{customer.phone}</td>
            <td>{customer.email}</td>
            <td>{customer.property}</td>
            <td>{customer.status}</td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}

export function AdminAttendance() {
  const attendance = getAttendance();

  return (
    <div className="admin-panel">
      <h2>Employee Attendance</h2>
      <AdminTable headers={["Employee", "Date", "Login", "Logout", "Status"]}>
        {attendance.map((record) => (
          <tr key={record.id}>
            <td>{record.employee}</td>
            <td>{record.date}</td>
            <td>{record.login}</td>
            <td>{record.logout}</td>
            <td>{record.status}</td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}

export function AdminRecordings() {
  return (
    <div className="admin-panel">
      <h2>Recordings & Activity</h2>
      <p className="admin-muted">
        Recording metadata and activity logs will appear here after backend
        integration.
      </p>
      <div className="admin-empty-state">
        <CalendarCheck size={32} />
        <p>No recording data is available in the demo.</p>
      </div>
    </div>
  );
}

export function AdminUpdates() {
  const [message, setMessage] = useState("");
  const [updates, setUpdates] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("re_updates") || "[]");
    } catch {
      return [];
    }
  });

  const publish = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const updated = [
      { id: Date.now(), message, date: new Date().toLocaleString() },
      ...updates,
    ];

    setUpdates(updated);
    localStorage.setItem("re_updates", JSON.stringify(updated));
    setMessage("");
  };

  return (
    <div className="admin-panel">
      <h2>Send an Update</h2>
      <form className="admin-form admin-update-form" onSubmit={publish}>
        <textarea
          required
          placeholder="Write an announcement or holiday update..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button className="admin-primary-button" type="submit">
          Publish Update
        </button>
      </form>

      <h2>Published Updates</h2>
      {updates.length === 0 && (
        <p className="admin-muted">No updates published yet.</p>
      )}
      {updates.map((update) => (
        <div className="admin-update-item" key={update.id}>
          <p>{update.message}</p>
          <small>{update.date}</small>
        </div>
      ))}
    </div>
  );
}
