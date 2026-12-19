import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import { apiRequest } from "../../services/api";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
  });

  async function fetchCustomers() {
    try {
      setLoading(true);
      setError("");

      const [customerData, assignmentData] = await Promise.all([
        apiRequest("/customers"),
        apiRequest("/customer-assignments"),
      ]);

      const assignedCustomerIds = new Set(
        (assignmentData.assignments || []).map((assignment) =>
          String(assignment.customer?._id || assignment.customer),
        ),
      );

      const formattedCustomers = (customerData.customers || []).map(
        (customer) => ({
          id: customer._id,
          name: customer.name,
          email: customer.email || "",
          phone: customer.phone || "",
          property: customer.propertyType || "Not specified",
          assignedTo: assignedCustomerIds.has(String(customer._id)),
        }),
      );

      setCustomers(formattedCustomers);
    } catch (err) {
      setError(err.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCustomers();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setError("");

      await apiRequest("/customers", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          propertyType: form.property,
        }),
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        property: "",
      });

      setShowForm(false);
      await fetchCustomers();
    } catch (err) {
      setError(err.message || "Unable to save customer.");
    }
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

      {error && <p className="error-message">{error}</p>}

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

        {loading ? (
          <p className="empty-state">Loading customers...</p>
        ) : filteredCustomers.length === 0 ? (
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
