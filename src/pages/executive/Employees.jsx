import { useState } from "react";
import { Plus, Search, Users } from "lucide-react";
import { getEmployees, saveEmployees } from "./executiveStore";

function Employees() {
  const [employees, setEmployees] = useState(getEmployees());
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "Inside Sales",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newEmployee = {
      id: Date.now(),
      ...form,
    };

    const updated = [...employees, newEmployee];

    setEmployees(updated);
    saveEmployees(updated);

    setForm({
      name: "",
      email: "",
      phone: "",
      position: "Inside Sales",
    });

    setShowForm(false);
  }

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.position}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Employees</h1>
          <p>Add and manage employees.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      {showForm && (
        <section className="content-card form-card">
          <h3>Add New Employee</h3>

          <form onSubmit={handleSubmit} className="data-form">
            <div className="form-grid">
              <label>
                Full Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter employee name"
                  required
                />
              </label>

              <label>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  required
                />
              </label>

              <label>
                Position
                <select
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                >
                  <option value="Inside Sales">Inside Sales</option>
                  <option value="Outside Sales">Outside Sales</option>
                </select>
              </label>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button">
                Save Employee
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="content-card">
        <div className="list-toolbar">
          <div>
            <h3>All Employees</h3>
            <p>{employees.length} employees registered</p>
          </div>

          <div className="list-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
            />
          </div>
        </div>

        {filteredEmployees.length === 0 ? (
          <p className="empty-state">No matching employees found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Phone</th>
                  <th>Position</th>
                  <th>Email</th>
                </tr>
              </thead>

              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>
                      <div className="table-person">
                        <div className="avatar">
                          {employee.name.charAt(0).toUpperCase()}
                        </div>
                        <strong>{employee.name}</strong>
                      </div>
                    </td>
                    <td>{employee.phone}</td>
                    <td>
                      <span className="status-badge">{employee.position}</span>
                    </td>
                    <td>{employee.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Employees;
