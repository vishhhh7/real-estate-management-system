import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  UserRound,
  CalendarCheck,
  Video,
  Bell,
  Search,
  LogOut,
  ClipboardList,
} from "lucide-react";
import "./admin.css";
import { apiRequest } from "../../services/api";
import ScheduleVisit from "./ScheduleVisit";

function AdminDashboard() {
  const [activePage, setActivePage] = useState("Dashboard");

  const [employees, setEmployees] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [recordings, setRecordings] = useState([]);

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [totalPresentToday, setTotalPresentToday] = useState(0);
  const [totalRecordings, setTotalRecordings] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatingAttendance, setUpdatingAttendance] = useState("");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Employees", icon: Users },
    { name: "Customers", icon: UserRound },
    { name: "Visits", icon: ClipboardList },
    { name: "Attendance", icon: CalendarCheck },
    { name: "Recordings", icon: Video },
    { name: "Updates", icon: Bell },
  ];

  useEffect(() => {
    let isMounted = true;

    async function fetchPageData() {
      if (
        ![
          "Employees",
          "Customers",
          "Dashboard",
          "Attendance",
          "Recordings",
        ].includes(activePage)
      ) {
        return;
      }

      setLoading(true);
      setError("");

      try {
        if (activePage === "Dashboard") {
          const [employeeData, customerData, attendanceData, recordingData] =
            await Promise.all([
              apiRequest("/employees"),
              apiRequest("/customers"),
              apiRequest("/attendance/all"),
              apiRequest("/recordings/all").catch(() => ({ recordings: [] })),
            ]);

          if (isMounted) {
            const employeeList = Array.isArray(employeeData?.employees)
              ? employeeData.employees.filter(
                  (employee) => employee.role !== "Admin",
                )
              : [];

            const customerList = Array.isArray(customerData?.customers)
              ? customerData.customers
              : [];

            setTotalEmployees(employeeList.length);
            setTotalCustomers(customerList.length);

            const attendanceList = Array.isArray(attendanceData?.attendance)
              ? attendanceData.attendance
              : [];

            const recordingList = Array.isArray(recordingData?.recordings)
              ? recordingData.recordings
              : [];

            const today = new Date().toLocaleDateString("en-CA");

            setTotalPresentToday(
              attendanceList.filter(
                (record) =>
                  (record.status === "Present" ||
                    record.status === "Half Day") &&
                  record.checkIn &&
                  new Date(record.checkIn).toLocaleDateString("en-CA") ===
                    today,
              ).length,
            );

            setTotalRecordings(recordingList.length);
          }
        }

        if (activePage === "Employees") {
          const data = await apiRequest("/employees");

          if (isMounted) {
            const employeeList = Array.isArray(data?.employees)
              ? data.employees.filter((employee) => employee.role !== "Admin")
              : [];

            setEmployees(employeeList);
          }
        }

        if (activePage === "Customers") {
          const data = await apiRequest("/customers");

          if (isMounted) {
            setCustomers(Array.isArray(data?.customers) ? data.customers : []);
          }
        }

        if (activePage === "Attendance") {
          const data = await apiRequest("/attendance/all");

          if (isMounted) {
            setAttendance(
              Array.isArray(data?.attendance) ? data.attendance : [],
            );
          }
        }

        if (activePage === "Recordings") {
          const data = await apiRequest("/recordings/all");

          if (isMounted) {
            setRecordings(
              Array.isArray(data?.recordings) ? data.recordings : [],
            );
          }
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to fetch data.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPageData();

    return () => {
      isMounted = false;
    };
  }, [activePage]);

  function logout() {
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  function formatDate(date) {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN");
  }

  function formatDateTime(date) {
    if (!date) return "-";
    return new Date(date).toLocaleString("en-IN");
  }

  function formatBudget(budget) {
    if (budget === undefined || budget === null) return "-";
    return `₹${Number(budget).toLocaleString("en-IN")}`;
  }

  function formatLocation(location) {
    if (location?.latitude === undefined || location?.longitude === undefined) {
      return "-";
    }

    return `${location.latitude}, ${location.longitude}`;
  }

  async function updateAttendanceStatus(attendanceId, status) {
    setUpdatingAttendance(attendanceId);
    setError("");

    try {
      await apiRequest(`/attendance/update-status/${attendanceId}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });

      setAttendance((previousAttendance) =>
        previousAttendance.map((record) =>
          record._id === attendanceId ? { ...record, status } : record,
        ),
      );
    } catch (err) {
      setError(err.message || "Failed to update attendance status.");
    } finally {
      setUpdatingAttendance("");
    }
  }

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>RealEstate</h2>
        <p className="admin-subtitle">ADMIN PANEL</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`admin-menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <button className="admin-logout" onClick={logout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome to your administration panel.</p>
          </div>

          <div className="admin-header-right">
            <Search size={20} />
            <Bell size={20} />
            <span>Admin</span>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <h3 className="admin-section-title">Overview</h3>

            <div className="admin-stats">
              <div className="admin-card">
                <Users />
                <p>Total Employees</p>
                <h2>{totalEmployees}</h2>
              </div>

              <div className="admin-card">
                <UserRound />
                <p>Total Customers</p>
                <h2>{totalCustomers}</h2>
              </div>

              <div className="admin-card">
                <CalendarCheck />
                <p>Present Today</p>
                {totalPresentToday}
              </div>

              <div className="admin-card">
                <Video />
                <p>Recordings</p>
                {totalRecordings}
              </div>
            </div>

            <section className="admin-content-card">
              <h3>Recent Activity</h3>
              <p>Employee and customer activity will appear here.</p>
            </section>
          </>
        )}

        {activePage === "Visits" && <ScheduleVisit />}

        {activePage === "Employees" && (
          <section className="admin-content-card">
            <h3>Employees ({employees.length})</h3>

            {loading ? (
              <p>Loading employees...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : employees.length === 0 ? (
              <p>No employees found.</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Joined Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((employee) => (
                      <tr key={employee._id}>
                        <td>{employee.name || "-"}</td>
                        <td>{employee.email || "-"}</td>
                        <td>{employee.phone || "-"}</td>
                        <td>{employee.role || "-"}</td>
                        <td>{formatDate(employee.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activePage === "Customers" && (
          <section className="admin-content-card">
            <h3>Customers ({customers.length})</h3>

            {loading ? (
              <p>Loading customers...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : customers.length === 0 ? (
              <p>No customers found.</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Alternate Phone</th>
                      <th>Property Type</th>
                      <th>Budget</th>
                      <th>Status</th>
                      <th>Address</th>
                      <th>Created Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((customer) => (
                      <tr key={customer._id}>
                        <td>{customer.name || "-"}</td>
                        <td>{customer.email || "-"}</td>
                        <td>{customer.phone || "-"}</td>
                        <td>{customer.alternatePhone || "-"}</td>
                        <td>{customer.propertyType || "-"}</td>
                        <td>{formatBudget(customer.budget)}</td>
                        <td>{customer.status || "-"}</td>
                        <td>{customer.address || "-"}</td>
                        <td>{formatDate(customer.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activePage === "Attendance" && (
          <section className="admin-content-card">
            <h3>Attendance Records ({attendance.length})</h3>

            {loading ? (
              <p>Loading attendance records...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : attendance.length === 0 ? (
              <p>No attendance records found.</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Email</th>
                      <th>Check In</th>
                      <th>Check Out</th>
                      <th>Check-in Location</th>
                      <th>Check-out Location</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendance.map((record) => (
                      <tr key={record._id}>
                        <td>{record.employee?.name || "-"}</td>
                        <td>{record.employee?.email || "-"}</td>
                        <td>{formatDateTime(record.checkIn)}</td>
                        <td>{formatDateTime(record.checkOut)}</td>
                        <td>{formatLocation(record.checkInLocation)}</td>
                        <td>{formatLocation(record.checkOutLocation)}</td>
                        <td>
                          <select
                            value={record.status || "Present"}
                            disabled={updatingAttendance === record._id}
                            onChange={(e) =>
                              updateAttendanceStatus(record._id, e.target.value)
                            }
                          >
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Half Day">Half Day</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activePage === "Recordings" && (
          <section className="admin-content-card">
            <h3>Recordings ({recordings.length})</h3>

            {loading ? (
              <p>Loading recordings...</p>
            ) : error ? (
              <p className="error-message">{error}</p>
            ) : recordings.length === 0 ? (
              <p>No recordings found.</p>
            ) : (
              <div className="admin-table-wrapper">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Employee</th>
                      <th>Email</th>
                      <th>Visit ID</th>
                      <th>Media Type</th>
                      <th>File</th>
                      <th>Consent</th>
                      <th>Consent Date</th>
                      <th>Created Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recordings.map((recording) => (
                      <tr key={recording._id}>
                        <td>{recording.employee?.name || "-"}</td>
                        <td>{recording.employee?.email || "-"}</td>
                        <td>
                          {recording.visit?._id || recording.visit || "-"}
                        </td>
                        <td>{recording.mediaType || "-"}</td>
                        <td>
                          {recording.fileUrl ? (
                            <a
                              href={recording.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              View File
                            </a>
                          ) : (
                            "-"
                          )}
                        </td>
                        <td>{recording.consentGiven ? "Yes" : "No"}</td>
                        <td>{formatDateTime(recording.consentAt)}</td>
                        <td>{formatDateTime(recording.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activePage === "Updates" && (
          <section className="admin-content-card">
            <h3>Updates</h3>
            <p>Updates information will appear here.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
