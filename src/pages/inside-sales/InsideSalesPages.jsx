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
import { apiRequest } from "../../services/api";
import "./inside-sales.css";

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

function CustomerTable({ customers, onUpdate, onFollowUps }) {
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
            <th>Follow-ups</th>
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
                  onChange={(e) =>
                    onUpdate(customer.id, e.target.value)
                  }
                >
                  <option>New</option>
                  <option>Interested</option>
                  <option>Not Interested</option>
                </select>
              </td>

              <td>
                <button
                  type="button"
                  onClick={() => onFollowUps(customer)}
                >
                  View / Add
                </button>
              </td>
            </tr>
          ))}

          {customers.length === 0 && (
            <tr>
              <td colSpan="6">No customers assigned yet.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

// Inside Sales Dashboard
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

        const user = JSON.parse(
          localStorage.getItem("user") || "{}"
        );

        if (!user.id) {
          throw new Error(
            "Employee ID not found. Please log in again."
          );
        }

        const [assignmentData, visitData] = await Promise.all([
          apiRequest(
            `/customer-assignments/employee/${user.id}`
          ),
          apiRequest(`/visits/employee/${user.id}`),
        ]);

        const uniqueCustomers = new Map();

        (assignmentData.assignments || [])
          .filter(
            (assignment) =>
              assignment.assignmentType === "inside_sales"
          )
          .filter((assignment) => assignment.customer)
          .forEach((assignment) => {
            const customer = assignment.customer;

            uniqueCustomers.set(
              String(customer._id),
              customer
            );
          });

        const customers = Array.from(
          uniqueCustomers.values()
        );

        const visits = visitData.visits || [];

        setStats({
          assignedCustomers: customers.length,

          interested: customers.filter(
            (customer) =>
              customer.status === "Interested"
          ).length,

          scheduledVisits: visits.filter(
            (visit) =>
              visit.visitStatus === "Scheduled"
          ).length,
        });
      } catch (err) {
        setError(
          err.message || "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <p className="empty-state">
        Loading dashboard...
      </p>
    );
  }

  return (
    <>
      {error && (
        <p className="error-message">{error}</p>
      )}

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

// Customers and Follow-ups
export function InsideSalesCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [user, setUser] = useState({});
  const [selectedCustomer, setSelectedCustomer] =
    useState(null);

  const [followUps, setFollowUps] = useState([]);

  const [followUpForm, setFollowUpForm] = useState({
    followUpType: "Call",
    notes: "",
    customerResponse: "",
    nextFollowUpDate: "",
    status: "Follow-up Required",
  });

  const [savingFollowUp, setSavingFollowUp] =
    useState(false);

  const [followUpMessage, setFollowUpMessage] =
    useState("");

  const [followUpError, setFollowUpError] =
    useState("");

  // Fetch assigned customers
  const fetchAssignedCustomers = async () => {
    try {
      setError("");

      const currentUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      setUser(currentUser);

      if (!currentUser.id) {
        throw new Error(
          "Employee ID not found. Please log in again."
        );
      }

      const data = await apiRequest(
        `/customer-assignments/employee/${currentUser.id}`
      );

      const uniqueAssignments = new Map();

      (data.assignments || [])
        .filter(
          (assignment) =>
            assignment.assignmentType === "inside_sales"
        )
        .filter((assignment) => assignment.customer)
        .forEach((assignment) => {
          const customer = assignment.customer;

          uniqueAssignments.set(
            String(customer._id),
            {
              id: customer._id,
              name: customer.name,
              phone: customer.phone,
              property:
                customer.propertyType || "Not specified",
              status: customer.status || "New",
            }
          );
        });

      setCustomers(
        Array.from(uniqueAssignments.values())
      );
    } catch (err) {
      setError(
        err.message || "Unable to load assigned customers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignedCustomers();
  }, []);

  // Update customer status
  const updateStatus = async (id, status) => {
    try {
      setError("");

      await apiRequest(`/customers/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      setCustomers((previous) =>
        previous.map((customer) =>
          customer.id === id
            ? { ...customer, status }
            : customer
        )
      );
    } catch (err) {
      setError(
        err.message || "Unable to update customer status."
      );
    }
  };

  // Load follow-up history
  const openFollowUps = async (customer) => {
    try {
      setSelectedCustomer(customer);
      setFollowUps([]);
      setFollowUpMessage("");
      setFollowUpError("");

      const response = await apiRequest(
        `/followups/${customer.id}`
      );

      setFollowUps(response.data || []);
    } catch (err) {
      setFollowUpError(
        err.message || "Unable to load follow-up history."
      );
    }
  };

  // Close follow-up modal
  const closeFollowUps = () => {
    setSelectedCustomer(null);
    setFollowUps([]);
    setFollowUpError("");
    setFollowUpMessage("");
  };

  // Add new follow-up
  const addFollowUp = async (event) => {
    event.preventDefault();

    if (!selectedCustomer?.id || !user.id) {
      setFollowUpError(
        "Customer or employee information is missing. Please log in again."
      );
      return;
    }

    try {
      setSavingFollowUp(true);
      setFollowUpError("");
      setFollowUpMessage("");

      const response = await apiRequest("/followups", {
        method: "POST",
        body: JSON.stringify({
          customerId: selectedCustomer.id,
          executiveId: user.id,
          ...followUpForm,
          nextFollowUpDate:
            followUpForm.nextFollowUpDate || undefined,
        }),
      });

      if (!response.success) {
        throw new Error(
          response.message || "Unable to save follow-up."
        );
      }

      setFollowUps((previous) => [
        response.data,
        ...previous,
      ]);

      setFollowUpForm({
        followUpType: "Call",
        notes: "",
        customerResponse: "",
        nextFollowUpDate: "",
        status: "Follow-up Required",
      });

      setFollowUpMessage(
        "Follow-up saved successfully."
      );
    } catch (err) {
      setFollowUpError(
        err.message || "Unable to save follow-up."
      );
    } finally {
      setSavingFollowUp(false);
    }
  };

  const filtered = useMemo(
    () =>
      customers.filter((customer) =>
        `${customer.name} ${customer.property}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [customers, search]
  );

  if (loading) {
    return (
      <p className="empty-state">
        Loading assigned customers...
      </p>
    );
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
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <CustomerTable
        customers={filtered}
        onUpdate={updateStatus}
        onFollowUps={openFollowUps}
      />

      <p className="inside-note">
        Customer phone numbers are masked for privacy.
      </p>

      {/* Follow-up Popup Modal */}
      {selectedCustomer && (
        <div
          className="followup-overlay"
          onClick={closeFollowUps}
        >
          <div
            className="followup-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="followup-modal-header">
              <div>
                <span className="followup-subtitle">
                  CUSTOMER ACTIVITY
                </span>

                <h2>Follow-ups</h2>

                <p>{selectedCustomer.name}</p>
              </div>

              <button
                className="followup-close"
                type="button"
                onClick={closeFollowUps}
              >
                ×
              </button>
            </div>

            <div className="followup-modal-body">
              {followUpError && (
                <div className="followup-error">
                  {followUpError}
                </div>
              )}

              {followUpMessage && (
                <div className="followup-success">
                  {followUpMessage}
                </div>
              )}

              {/* Follow-up History */}
              <section className="followup-history">
                <h3>Follow-up History</h3>

                {followUps.length === 0 ? (
                  <p className="followup-empty">
                    No follow-up records found for this customer.
                  </p>
                ) : (
                  followUps.map((item) => (
                    <div
                      className="followup-card"
                      key={item._id}
                    >
                      <div className="followup-card-top">
                        <strong>
                          {item.followUpType}
                        </strong>

                        <span className="followup-status">
                          {item.status}
                        </span>
                      </div>

                      <p>{item.notes}</p>

                      {item.customerResponse && (
                        <p>
                          <strong>
                            Customer response:
                          </strong>{" "}
                          {item.customerResponse}
                        </p>
                      )}

                      <small>
                        {item.createdAt
                          ? new Date(
                              item.createdAt
                            ).toLocaleDateString()
                          : "Date not available"}
                      </small>
                    </div>
                  ))
                )}
              </section>

              {/* Add New Follow-up */}
              <form
                className="followup-form"
                onSubmit={addFollowUp}
              >
                <h3>Add New Follow-up</h3>

                <div className="followup-form-grid">
                  <label>
                    Follow-up Type

                    <select
                      value={followUpForm.followUpType}
                      onChange={(e) =>
                        setFollowUpForm({
                          ...followUpForm,
                          followUpType: e.target.value,
                        })
                      }
                      required
                    >
                      <option value="Call">Call</option>
                      <option value="WhatsApp">
                        WhatsApp
                      </option>
                      <option value="Meeting">
                        Meeting
                      </option>
                      <option value="Email">Email</option>
                    </select>
                  </label>

                  <label>
                    Status

                    <select
                      value={followUpForm.status}
                      onChange={(e) =>
                        setFollowUpForm({
                          ...followUpForm,
                          status: e.target.value,
                        })
                      }
                    >
                      <option value="Follow-up Required">
                        Follow-up Required
                      </option>
                      <option value="Interested">
                        Interested
                      </option>
                      <option value="Not Interested">
                        Not Interested
                      </option>
                    </select>
                  </label>

                  <label className="followup-full">
                    Notes

                    <textarea
                      value={followUpForm.notes}
                      onChange={(e) =>
                        setFollowUpForm({
                          ...followUpForm,
                          notes: e.target.value,
                        })
                      }
                      placeholder="Enter follow-up details..."
                      required
                    />
                  </label>

                  <label className="followup-full">
                    Customer Response

                    <textarea
                      value={followUpForm.customerResponse}
                      onChange={(e) =>
                        setFollowUpForm({
                          ...followUpForm,
                          customerResponse: e.target.value,
                        })
                      }
                      placeholder="Enter customer response..."
                    />
                  </label>

                  <label className="followup-full">
                    Next Follow-up Date

                    <input
                      type="date"
                      min={
                        new Date()
                          .toISOString()
                          .split("T")[0]
                      }
                      value={followUpForm.nextFollowUpDate}
                      onChange={(e) =>
                        setFollowUpForm({
                          ...followUpForm,
                          nextFollowUpDate: e.target.value,
                        })
                      }
                    />
                  </label>
                </div>

                <div className="followup-actions">
                  <button
                    type="button"
                    className="followup-cancel"
                    onClick={closeFollowUps}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="followup-save"
                    disabled={savingFollowUp}
                  >
                    {savingFollowUp
                      ? "Saving..."
                      : "Save Follow-up"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Visits
export function InsideSalesVisits() {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchVisits() {
      try {
        setError("");

        const user = JSON.parse(
          localStorage.getItem("user") || "{}"
        );

        if (!user.id) {
          throw new Error(
            "Employee ID not found. Please log in again."
          );
        }

        const data = await apiRequest(
          `/visits/employee/${user.id}`
        );

        setVisits(data.visits || []);
      } catch (err) {
        setError(
          err.message || "Unable to load visits."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchVisits();
  }, []);

  const updateVisitStatus = async (
    visitId,
    visitStatus
  ) => {
    try {
      setError("");

      await apiRequest(`/visits/${visitId}/status`, {
        method: "PUT",
        body: JSON.stringify({ visitStatus }),
      });

      setVisits((previous) =>
        previous.map((visit) =>
          visit._id === visitId
            ? { ...visit, visitStatus }
            : visit
        )
      );
    } catch (err) {
      setError(
        err.message || "Unable to update visit status."
      );
    }
  };

  if (loading) {
    return (
      <p className="empty-state">
        Loading visits...
      </p>
    );
  }

  return (
    <div className="inside-panel">
      <h2>Scheduled Visits</h2>

      {error && (
        <p className="error-message">{error}</p>
      )}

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
                    ? visit.customer?.name ||
                      "Not available"
                    : "Not available"}
                </td>

                <td>
                  {visit.scheduledDate
                    ? new Date(
                        visit.scheduledDate
                      ).toLocaleDateString()
                    : "Not available"}
                </td>

                <td>
                  {visit.location?.latitude != null &&
                  visit.location?.longitude != null
                    ? `${visit.location.latitude}, ${visit.location.longitude}`
                    : "Not available"}
                </td>

                <td>
                  {visit.visitStatus || "Scheduled"}
                </td>

                <td>
                  <select
                    value={
                      visit.visitStatus || "Scheduled"
                    }
                    onChange={(event) =>
                      updateVisitStatus(
                        visit._id,
                        event.target.value
                      )
                    }
                  >
                    <option value="Scheduled">
                      Scheduled
                    </option>

                    <option value="In Progress">
                      In Progress
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>
                  </select>
                </td>
              </tr>
            ))}

            {visits.length === 0 && (
              <tr>
                <td colSpan="5">
                  No visits scheduled.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Profile
export function InsideSalesProfile() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}")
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
        setError(
          err.message || "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <p className="empty-state">
        Loading profile...
      </p>
    );
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Profile</h1>
          <p>View your account information.</p>
        </div>
      </div>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <section className="content-card profile-card">
        <div className="profile-avatar">
          <UserCircle size={65} />
        </div>

        <h2>
          {user.name || "Inside Sales Employee"}
        </h2>

        <span className="status-badge assigned">
          {user.role || "Inside Sales"}
        </span>

        <div className="profile-details">
          <div>
            <Mail size={19} />
            <span>
              {user.email || "Not available"}
            </span>
          </div>

          <div>
            <Phone size={19} />
            <span>
              {user.phone || "Not available"}
            </span>
          </div>

          <div>
            <Briefcase size={19} />
            <span>
              {user.role || "Inside Sales"}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}