import { useEffect, useState } from "react";
import {
  Users,
  Contact,
  UserCheck,
  UserRoundPlus,
  ArrowUpRight,
} from "lucide-react";

import { getExecutiveDashboardData } from "./executiveStore";

function ExecutiveDashboard() {
  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getExecutiveDashboardData();

        setEmployees(data.employees);
        setCustomers(data.customers);
      } catch (err) {
        setError(err.message || "Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const insideSales = employees.filter(
    (employee) => employee.position === "Inside Sales",
  );

  const assigned = customers.filter((customer) => customer.assignedTo).length;

  const stats = [
    {
      title: "Total Employees",
      value: employees.length,
      icon: Users,
      color: "blue",
    },
    {
      title: "Total Customers",
      value: customers.length,
      icon: Contact,
      color: "purple",
    },
    {
      title: "Assigned Customers",
      value: assigned,
      icon: UserCheck,
      color: "green",
    },
    {
      title: "Unassigned Customers",
      value: customers.length - assigned,
      icon: UserRoundPlus,
      color: "orange",
    },
  ];

  if (loading) {
    return <p className="empty-state">Loading dashboard data...</p>;
  }

  if (error) {
    return (
      <div className="content-card">
        <p className="empty-state">Error: {error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Executive Dashboard</h1>
          <p>Welcome back! Here's your business overview.</p>
        </div>

        <span className="today-label">
          {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>

      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>

              <ArrowUpRight className="stat-arrow" size={19} />
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <section className="content-card">
          <div className="card-heading">
            <div>
              <h3>Recent Employees</h3>
              <p>Recently added team members</p>
            </div>
          </div>

          {employees.length === 0 ? (
            <p className="empty-state">No employees added yet.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Email</th>
                  </tr>
                </thead>

                <tbody>
                  {employees
                    .slice(-5)
                    .reverse()
                    .map((employee) => (
                      <tr key={employee.id}>
                        <td>{employee.name}</td>
                        <td>
                          <span className="status-badge">
                            {employee.position}
                          </span>
                        </td>
                        <td>{employee.email}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="content-card">
          <div className="card-heading">
            <div>
              <h3>Inside Sales Team</h3>
              <p>Employees available for customer assignment</p>
            </div>
          </div>

          {insideSales.length === 0 ? (
            <p className="empty-state">No Inside Sales employees yet.</p>
          ) : (
            <div className="team-list">
              {insideSales.map((employee) => (
                <div className="team-member" key={employee.id}>
                  <div className="avatar">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>{employee.name}</strong>
                    <span>{employee.email}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default ExecutiveDashboard;
