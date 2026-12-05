import { useState } from "react";
import { UserPlus, Search } from "lucide-react";
import { getEmployees, getCustomers, saveCustomers } from "./executiveStore";

function AssignCustomers() {
  const [employees] = useState(
    getEmployees().filter((employee) => employee.position === "Inside Sales"),
  );

  const [customers, setCustomers] = useState(getCustomers());
  const [search, setSearch] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState({});

  function handleAssign(customerId) {
    const employeeId = selectedEmployee[customerId];

    if (!employeeId) {
      alert("Please select an Inside Sales employee.");
      return;
    }

    const updated = customers.map((customer) =>
      customer.id === customerId
        ? { ...customer, assignedTo: Number(employeeId) }
        : customer,
    );

    setCustomers(updated);
    saveCustomers(updated);

    alert("Customer assigned successfully!");
  }

  function handleUnassign(customerId) {
    const updated = customers.map((customer) =>
      customer.id === customerId ? { ...customer, assignedTo: "" } : customer,
    );

    setCustomers(updated);
    saveCustomers(updated);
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

        {employees.length === 0 && (
          <p className="empty-state">
            No Inside Sales employees found. Add an Inside Sales employee first.
          </p>
        )}

        <div className="assignment-list">
          {filteredCustomers.map((customer) => {
            const assignedEmployee = getAssignedEmployee(customer.assignedTo);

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
                      <span className="status-badge assigned">Assigned</span>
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
                      onClick={() => handleUnassign(customer.id)}
                    >
                      Unassign
                    </button>
                  ) : (
                    <button
                      className="primary-button"
                      onClick={() => handleAssign(customer.id)}
                      disabled={employees.length === 0}
                    >
                      <UserPlus size={16} />
                      Assign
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
      </section>
    </div>
  );
}

export default AssignCustomers;
