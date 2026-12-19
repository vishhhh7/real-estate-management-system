import React, { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  CalendarDays,
  Search,
  UserCircle,
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";
import { getCustomers, saveCustomers } from "../../shared/demoStore";
import { apiRequest } from "../../services/api";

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
              <td>{customer.phone || "Not available"}</td>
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
  const [stats, setStats] = useState({
    assignedCustomers: 0,
    interested: 0,
    scheduledVisits: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setError("");

        const user = JSON.parse(localStorage.getItem("user") || "{}");

        if (!user.id) {
          throw new Error("Employee ID not found. Please log in again.");
        }

        const [assignmentData, visitData] = await Promise.all([
          apiRequest(`/customer-assignments/employee/${user.id}`),
          apiRequest(`/visits/employee/${user.id}`),
        ]);

        // Get unique customers assigned to this Inside Sales employee
        const uniqueCustomers = new Map();

        (assignmentData.assignments || [])
          .filter((assignment) => assignment.assignmentType === "inside_sales")
          .filter((assignment) => assignment.customer)
          .forEach((assignment) => {
            const customer = assignment.customer;

            uniqueCustomers.set(String(customer._id), customer);
          });

        const customers = Array.from(uniqueCustomers.values());

        // Count visits whose status is Scheduled
        const visits = visitData.visits || [];

        setStats({
          assignedCustomers: customers.length,
          interested: customers.filter(
            (customer) => customer.status === "Interested",
          ).length,
          scheduledVisits: visits.filter(
            (visit) => visit.visitStatus === "Scheduled",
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

      <div className="inside-stats-grid">
        <InsideStat
          title="Assigned Customers"
          value={stats.assignedCustomers}
          icon={Users}
        />

        <InsideStat
          title="Interested"
          value={stats.interested}
          icon={UserCheck}
        />

        <InsideStat
          title="Scheduled Visits"
          value={stats.scheduledVisits}
          icon={CalendarDays}
        />
      </div>
    </>
  );
}

export function InsideSalesCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAssignedCustomers = async () => {
    try {
      setError("");

      const user = JSON.parse(localStorage.getItem("user") || "{}");

      if (!user.id) {
        throw new Error("Employee ID not found. Please log in again.");
      }

      const data = await apiRequest(
        `/customer-assignments/employee/${user.id}`,
      );

      const uniqueAssignments = new Map();

      (data.assignments || [])
        .filter((assignment) => assignment.assignmentType === "inside_sales")
        .filter((assignment) => assignment.customer)
        .forEach((assignment) => {
          const customer = assignment.customer;

          uniqueAssignments.set(String(customer._id), {
            id: customer._id,
            name: customer.name,
            phone: customer.phone,
            property: customer.propertyType || "Not specified",
            status: customer.status || "New",
          });
        });

      const assignedCustomers = Array.from(uniqueAssignments.values());

      setCustomers(assignedCustomers);

      setCustomers(assignedCustomers);
    } catch (err) {
      setError(err.message || "Unable to load assigned customers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignedCustomers();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      setError("");

      await apiRequest(`/customers/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === id ? { ...customer, status } : customer,
        ),
      );
    } catch (err) {
      setError(err.message || "Unable to update customer status.");
    }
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

  if (loading) {
    return <p className="empty-state">Loading assigned customers...</p>;
  }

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

      {error && <p className="error-message">{error}</p>}

      <CustomerTable customers={filtered} onUpdate={updateStatus} />

      <p className="inside-note">
        Customer phone numbers are masked for privacy.
      </p>
    </div>
  );
}

export function InsideSalesVisits() {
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

  const updateVisitStatus = async (visitId, visitStatus) => {
    try {
      setError("");

      await apiRequest(`/visits/${visitId}/status`, {
        method: "PUT",
        body: JSON.stringify({ visitStatus }),
      });

      setVisits((previous) =>
        previous.map((visit) =>
          visit._id === visitId ? { ...visit, visitStatus } : visit,
        ),
      );
    } catch (err) {
      setError(err.message || "Unable to update visit status.");
    }
  };

  if (loading) {
    return <p className="empty-state">Loading visits...</p>;
  }

  return (
    <div className="inside-panel">
      <h2>Scheduled Visits</h2>

      {error && <p className="error-message">{error}</p>}

      <div className="inside-table-wrap">
        <table className="inside-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Visit Date</th>
              <th>Location</th>
              <th>Visit Status</th>
              <th>Update Status</th>
            </tr>
          </thead>

          <tbody>
            {visits.map((visit) => (
              <tr key={visit._id}>
                <td>
                  {typeof visit.customer === "object"
                    ? visit.customer?.name || "Not available"
                    : "Not available"}
                </td>

                <td>
                  {visit.scheduledDate
                    ? new Date(visit.scheduledDate).toLocaleDateString()
                    : "Not available"}
                </td>

                <td>
                  {visit.location?.latitude != null &&
                  visit.location?.longitude != null
                    ? `${visit.location.latitude}, ${visit.location.longitude}`
                    : "Not available"}
                </td>

                <td>{visit.visitStatus || "Scheduled"}</td>

                <td>
                  <select
                    value={visit.visitStatus || "Scheduled"}
                    onChange={(e) =>
                      updateVisitStatus(visit._id, e.target.value)
                    }
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}

            {visits.length === 0 && (
              <tr>
                <td colSpan="5">No visits scheduled.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function InsideSalesProfile() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}"),
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      try {
        setError("");

        const data = await apiRequest("/auth/profile");

        if (data.user) {
          setUser(data.user);
        }
      } catch (err) {
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return <p className="empty-state">Loading profile...</p>;
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Profile</h1>
          <p>View your account information.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <section className="content-card profile-card">
        <div className="profile-avatar">
          <UserCircle size={65} />
        </div>

        <h2>{user.name || "Inside Sales Employee"}</h2>

        <span className="status-badge assigned">
          {user.role || "Inside Sales"}
        </span>

        <div className="profile-details">
          <div>
            <Mail size={19} />
            <span>{user.email || "Not available"}</span>
          </div>

          <div>
            <Phone size={19} />
            <span>{user.phone || "Not available"}</span>
          </div>

          <div>
            <Briefcase size={19} />
            <span>{user.role || "Inside Sales"}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
