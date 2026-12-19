import { useEffect, useState } from "react";
import { UserPlus, Search } from "lucide-react";
import { apiRequest } from "../../services/api";

function AssignCustomers() {
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingCustomer, setSavingCustomer] = useState(null);

  async function fetchData() {
    try {
      setLoading(true);
      setError("");

      const [employeeData, customerData, assignmentData] = await Promise.all([
        apiRequest("/employees/executive"),
        apiRequest("/customers"),
        apiRequest("/customer-assignments"),
      ]);

      const insideSalesEmployees = (employeeData.employees || [])
        .filter((employee) => employee.role === "Inside Sales")
        .map((employee) => ({
          id: employee._id,
          name: employee.name,
        }));

      const assignments = assignmentData.assignments || [];

      const formattedCustomers = (customerData.customers || []).map(
        (customer) => {
          const assignment = assignments.find(
            (item) =>
              String(item.customer?._id || item.customer) ===
                String(customer._id) && item.assignmentType === "inside_sales",
          );

          return {
            id: customer._id,
            name: customer.name,
            property: customer.propertyType || "Not specified",
            assignedTo: assignment
              ? String(assignment.employee?._id || assignment.employee)
              : "",
            assignmentId: assignment?._id || "",
          };
        },
      );

      setEmployees(insideSalesEmployees);
      setCustomers(formattedCustomers);
    } catch (err) {
      setError(err.message || "Unable to load assignment data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function handleAssign(customerId) {
    const employeeId = selectedEmployee[customerId];

    if (!employeeId) {
      alert("Please select an Inside Sales employee.");
      return;
    }

    try {
      setSavingCustomer(customerId);
      setError("");

      await apiRequest("/customer-assignments", {
        method: "POST",
        body: JSON.stringify({
          customerId,
          employeeId,
          assignmentType: "inside_sales",
        }),
      });

      alert("Customer assigned successfully!");
      await fetchData();
    } catch (err) {
      setError(err.message || "Unable to assign customer.");
    } finally {
      setSavingCustomer(null);
    }
  }

  async function handleUnassign(customer) {
    if (!customer.assignmentId) {
      setError("Assignment ID not found. Please refresh the page.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to unassign ${customer.name}?`,
    );

    if (!confirmed) return;

    try {
      setSavingCustomer(customer.id);
      setError("");

      await apiRequest(`/customer-assignments/${customer.assignmentId}`, {
        method: "DELETE",
      });

      alert("Customer unassigned successfully!");
      await fetchData();
    } catch (err) {
      setError(err.message || "Unable to unassign customer.");
    } finally {
      setSavingCustomer(null);
    }
  }

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(search.toLowerCase()),
  );

  function getAssignedEmployee(employeeId) {
    return employees.find((employee) => employee.id === employeeId);
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Assign Customers</h1>
          <p>Assign customers to your Inside Sales team.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <section className="content-card">
        <div className="list-toolbar">
          <div>
            <h3>Customer Assignment</h3>
            <p>Select an employee for each customer.</p>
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
          <p className="empty-state">Loading assignment data...</p>
        ) : (
          <>
            {employees.length === 0 && (
              <p className="empty-state">
                No Inside Sales employees found. Add an Inside Sales employee
                first.
              </p>
            )}

            <div className="assignment-list">
              {filteredCustomers.map((customer) => {
                const assignedEmployee = getAssignedEmployee(
                  customer.assignedTo,
                );

                return (
                  <div className="assignment-row" key={customer.id}>
                    <div className="assignment-customer">
                      <div className="avatar">
                        {customer.name.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <strong>{customer.name}</strong>
                        <span>{customer.property}</span>
                      </div>
                    </div>

                    <div className="assignment-control">
                      {assignedEmployee ? (
                        <div className="assigned-info">
                          <span className="assigned-name">
                            {assignedEmployee.name}
                          </span>
                          <span className="status-badge assigned">
                            Assigned
                          </span>
                        </div>
                      ) : (
                        <select
                          value={selectedEmployee[customer.id] || ""}
                          onChange={(e) =>
                            setSelectedEmployee({
                              ...selectedEmployee,
                              [customer.id]: e.target.value,
                            })
                          }
                          disabled={employees.length === 0}
                        >
                          <option value="">Select employee</option>

                          {employees.map((employee) => (
                            <option key={employee.id} value={employee.id}>
                              {employee.name}
                            </option>
                          ))}
                        </select>
                      )}

                      {assignedEmployee ? (
                        <button
                          className="secondary-button"
                          onClick={() => handleUnassign(customer)}
                          disabled={savingCustomer === customer.id}
                        >
                          {savingCustomer === customer.id
                            ? "Removing..."
                            : "Unassign"}
                        </button>
                      ) : (
                        <button
                          className="primary-button"
                          onClick={() => handleAssign(customer.id)}
                          disabled={
                            employees.length === 0 ||
                            savingCustomer === customer.id
                          }
                        >
                          <UserPlus size={16} />
                          {savingCustomer === customer.id
                            ? "Assigning..."
                            : "Assign"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredCustomers.length === 0 && (
              <p className="empty-state">No customers found.</p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default AssignCustomers;
