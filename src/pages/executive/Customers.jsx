import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { getCustomers, saveCustomers } from "./executiveStore";

function Customers() {
  const [customers, setCustomers] = useState(getCustomers());
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newCustomer = {
      id: Date.now(),
      ...form,
      assignedTo: "",
    };

    const updated = [...customers, newCustomer];

    setCustomers(updated);
    saveCustomers(updated);

    setForm({
      name: "",
      email: "",
      phone: "",
      property: "",
    });

    setShowForm(false);
  }

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.property}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Customers</h1>
          <p>Add and manage customer information.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          Add Customer
        </button>
      </div>

      {showForm && (
        <section className="content-card form-card">
          <h3>Add New Customer</h3>

          <form onSubmit={handleSubmit} className="data-form">
            <div className="form-grid">
              <label>
                Customer Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter customer name"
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
                Property Requirement
                <select
                  name="property"
                  value={form.property}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select property type</option>
                  <option value="1 BHK Apartment">1 BHK Apartment</option>
                  <option value="2 BHK Apartment">2 BHK Apartment</option>
                  <option value="3 BHK Apartment">3 BHK Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Commercial Property">
                    Commercial Property
                  </option>
                  <option value="Plot">Plot</option>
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
                Save Customer
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="content-card">
        <div className="list-toolbar">
          <div>
            <h3>All Customers</h3>
            <p>{customers.length} customers registered</p>
          </div>

          <div className="list-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers..."
            />
          </div>
        </div>

        {filteredCustomers.length === 0 ? (
          <p className="empty-state">No matching customers found.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Property Requirement</th>
                  <th>Assignment Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="table-person">
                        <div className="avatar">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{customer.name}</strong>
                          <span className="table-subtext">
                            {customer.email}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td>{customer.phone}</td>
                    <td>{customer.property}</td>
                    <td>
                      <span
                        className={
                          customer.assignedTo
                            ? "status-badge assigned"
                            : "status-badge pending"
                        }
                      >
                        {customer.assignedTo ? "Assigned" : "Unassigned"}
                      </span>
                    </td>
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

export default Customers;
