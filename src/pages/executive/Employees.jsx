import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { apiRequest } from "../../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest("/employees/executive");

        const employeeList = (data.employees || [])
          .filter(
            (employee) =>
              employee.role === "Inside Sales" ||
              employee.role === "Outside Sales",
          )
          .map((employee) => ({
            id: employee._id,
            name: employee.name,
            email: employee.email,
            phone: employee.phone,
            position: employee.role,
          }));

        setEmployees(employeeList);
      } catch (err) {
        setError(err.message || "Failed to fetch employees.");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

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
          <p>View and manage your team members.</p>
        </div>
      </div>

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

        {loading ? (
          <p className="empty-state">Loading employees...</p>
        ) : error ? (
          <p className="empty-state">Error: {error}</p>
        ) : filteredEmployees.length === 0 ? (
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
