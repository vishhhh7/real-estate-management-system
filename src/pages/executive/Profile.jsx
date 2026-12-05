import { UserCircle, Mail, Phone, Briefcase } from "lucide-react";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>My Profile</h1>
          <p>View your account information.</p>
        </div>
      </div>

      <section className="content-card profile-card">
        <div className="profile-avatar">
          <UserCircle size={65} />
        </div>

        <h2>{user.name || "Executive User"}</h2>
        <span className="status-badge assigned">Executive</span>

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
            <span>Executive</span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;
