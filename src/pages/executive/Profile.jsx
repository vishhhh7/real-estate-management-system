import { useEffect, useState } from "react";
import { UserCircle, Mail, Phone, Briefcase } from "lucide-react";
import { apiRequest } from "../../services/api";

function Profile() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "{}"),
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
        setError(err.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) {
    return <p className="empty-state">Loading profile...</p>;
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Profile</h1>
          <p>View your account information.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <section className="content-card profile-card">
        <div className="profile-avatar">
          <UserCircle size={65} />
        </div>

        <h2>{user.name || "Executive User"}</h2>
        <span className="status-badge assigned">
          {user.role || "Executive"}
        </span>

        <div className="profile-details">
          <div>
            <Mail size={19} />
            <span>{user.email || "Not available"}</span>
          </div>

          <div>
            <Phone size={19} />
            <span>{user.phone || "Not available"}</span>
          </div>

          <div>
            <Briefcase size={19} />
            <span>{user.role || "Executive"}</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
