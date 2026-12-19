import { useEffect, useState } from "react";
import { CalendarDays, Clock, UserRound, Users, FileText } from "lucide-react";
import { apiRequest } from "../../services/api";
import "./scheduleVisit.css";

function ScheduleVisit() {
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    employee: "",
    customer: "",
    scheduledDate: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const [employeeData, customerData] = await Promise.all([
          apiRequest("/employees"),
          apiRequest("/customers"),
        ]);

        setEmployees(
          (employeeData.employees || []).filter(
            (employee) =>
              employee.role === "Inside Sales" ||
              employee.role === "Outside Sales",
          ),
        );
        setCustomers(customerData.customers || []);
      } catch (err) {
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.employee || !form.customer || !form.scheduledDate) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      setSaving(true);
      await apiRequest("/visits", {
        method: "POST",
        body: JSON.stringify({
          employee: form.employee,
          customer: form.customer,
          scheduledDate: new Date(form.scheduledDate).toISOString(),
          notes: form.notes,
        }),
      });

      setSuccess("Visit scheduled successfully!");
      setForm({
        employee: "",
        customer: "",
        scheduledDate: "",
        notes: "",
      });
    } catch (err) {
      setError(err.message || "Failed to schedule visit");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="schedule-loading">Loading employees and customers...</div>
    );
  }

  return (
    <div className="schedule-page">
      <div className="schedule-intro">
        <div>
          <h2>Schedule a Visit</h2>
          <p>Assign a customer visit to your sales team.</p>
        </div>
        <div className="schedule-icon">
          <CalendarDays size={25} />
        </div>
      </div>

      <div className="schedule-card">
        <div className="schedule-card-heading">
          <h3>Visit Details</h3>
          <p>Enter the details below to create a new visit.</p>
        </div>

        {error && <div className="schedule-alert error">{error}</div>}
        {success && <div className="schedule-alert success">{success}</div>}

        <form onSubmit={handleSubmit} className="schedule-form">
          <div className="schedule-grid">
            <div className="schedule-field">
              <label>
                <Users size={16} /> Assign Employee <span>*</span>
              </label>
              <select
                name="employee"
                value={form.employee}
                onChange={handleChange}
                required
              >
                <option value="">Choose sales employee</option>
                {employees.map((employee) => (
                  <option key={employee._id} value={employee._id}>
                    {employee.name} — {employee.role}
                  </option>
                ))}
              </select>
            </div>

            <div className="schedule-field">
              <label>
                <UserRound size={16} /> Select Customer <span>*</span>
              </label>
              <select
                name="customer"
                value={form.customer}
                onChange={handleChange}
                required
              >
                <option value="">Choose customer</option>
                {customers.map((customer) => (
                  <option key={customer._id} value={customer._id}>
                    {customer.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="schedule-field full-width">
              <label>
                <Clock size={16} /> Date & Time <span>*</span>
              </label>
              <input
                type="datetime-local"
                name="scheduledDate"
                value={form.scheduledDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="schedule-field full-width">
              <label>
                <FileText size={16} /> Visit Notes
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Add instructions or details about this visit..."
                rows={4}
              />
            </div>
          </div>

          <div className="schedule-actions">
            <button
              type="button"
              className="schedule-reset"
              onClick={() => {
                setForm({
                  employee: "",
                  customer: "",
                  scheduledDate: "",
                  notes: "",
                });
                setError("");
                setSuccess("");
              }}
            >
              Clear Form
            </button>
            <button
              type="submit"
              className="schedule-submit"
              disabled={
                saving || employees.length === 0 || customers.length === 0
              }
            >
              {saving ? "Scheduling..." : "Schedule Visit"}
            </button>
          </div>
        </form>

        {employees.length === 0 && (
          <p className="schedule-empty">
            No Inside Sales or Outside Sales employees found.
          </p>
        )}
        {customers.length === 0 && (
          <p className="schedule-empty">No customers found.</p>
        )}
      </div>
    </div>
  );
}

export default ScheduleVisit;
