import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertCircle,
  LogIn,
  ShieldCheck,
  Briefcase,
  Headset,
  MapPin,
  Info,
} from "lucide-react";
import { loginUser } from "../../services/authService";
import "./login.css";

const ROLE_REDIRECTS = {
  admin: "/admin",
  executive: "/executive",
  "inside-sales": "/inside-sales",
  "outside-sales": "/outside-sales",
};

const DEMO_ACCOUNTS = [
  { label: "Admin", email: "admin@gmail.com", password: "admin123" },
  { label: "Executive", email: "executive@gmail.com", password: "exec123" },
  { label: "Inside Sales", email: "inside@gmail.com", password: "inside123" },
  {
    label: "Outside Sales",
    email: "outside@gmail.com",
    password: "outside123",
  },
];

const ROLES = [
  { label: "Admin", text: "Manage users and properties", icon: ShieldCheck },
  {
    label: "Executive",
    text: "Track performance and revenue",
    icon: Briefcase,
  },
  { label: "Inside Sales", text: "Manage leads and follow-ups", icon: Headset },
  {
    label: "Outside Sales",
    text: "Manage site visits and deals",
    icon: MapPin,
  },
];

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  let storedUser = null;

  try {
    storedUser = JSON.parse(localStorage.getItem("user"));
  } catch {
    storedUser = null;
  }

  if (storedUser?.role && ROLE_REDIRECTS[storedUser.role]) {
    return <Navigate to={ROLE_REDIRECTS[storedUser.role]} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await loginUser(email.trim().toLowerCase(), password);

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      const destination = ROLE_REDIRECTS[result.user.role];

      if (destination) {
        navigate(destination, { replace: true });
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setError("Your account has an invalid role.");
      }
    } catch (error) {
      setError(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#f1f5f9",
      padding: "25px",
      fontFamily: "Arial, sans-serif",
    },
    container: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      maxWidth: "1000px",
      width: "100%",
      minHeight: "600px",
      background: "#fff",
      borderRadius: "18px",
      overflow: "hidden",
      boxShadow: "0 15px 50px rgba(0,0,0,0.10)",
    },
    left: {
      background: "linear-gradient(145deg, #172554, #1d4ed8)",
      color: "white",
      padding: "45px 35px",
    },
    right: {
      padding: "45px 40px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    input: {
      width: "100%",
      padding: "13px 14px",
      border: "1px solid #cbd5e1",
      borderRadius: "8px",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box",
    },
    button: {
      width: "100%",
      padding: "14px",
      background: "#2563eb",
      color: "white",
      border: "none",
      borderRadius: "8px",
      fontSize: "15px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <section style={styles.left}>
          <Building2 size={42} />

          <h1 style={{ fontSize: "30px", marginTop: "25px" }}>EstatePro</h1>

          <p style={{ color: "#dbeafe", lineHeight: 1.7 }}>
            Real Estate Management System
          </p>

          <h2 style={{ marginTop: "55px", fontSize: "22px" }}>
            One platform. Every role.
          </h2>

          <p style={{ color: "#dbeafe", lineHeight: 1.7 }}>
            Manage properties, customers, sales and team performance through one
            unified platform.
          </p>

          <div style={{ marginTop: "35px" }}>
            {ROLES.map((role) => {
              const Icon = role.icon;

              return (
                <div
                  key={role.label}
                  style={{
                    display: "flex",
                    gap: "14px",
                    alignItems: "center",
                    marginBottom: "22px",
                  }}
                >
                  <Icon size={23} />
                  <div>
                    <strong>{role.label}</strong>
                    <div style={{ fontSize: "12px", color: "#dbeafe" }}>
                      {role.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section style={styles.right}>
          <h2 style={{ fontSize: "27px", color: "#172554" }}>Welcome Back!</h2>

          <p style={{ color: "#64748b", marginBottom: "30px" }}>
            Sign in to access your account.
          </p>

          {error && (
            <div
              style={{
                padding: "12px",
                background: "#fee2e2",
                color: "#b91c1c",
                borderRadius: "8px",
                marginBottom: "18px",
                display: "flex",
                gap: "8px",
                fontSize: "13px",
              }}
            >
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label style={{ display: "block", marginBottom: "9px" }}>
              Email Address
            </label>

            <div style={{ position: "relative", marginBottom: "22px" }}>
              <Mail
                size={18}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "13px",
                  color: "#64748b",
                }}
              />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ ...styles.input, paddingLeft: "40px" }}
              />
            </div>

            <label style={{ display: "block", marginBottom: "9px" }}>
              Password
            </label>

            <div style={{ position: "relative", marginBottom: "22px" }}>
              <Lock
                size={18}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "13px",
                  color: "#64748b",
                }}
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  ...styles.input,
                  paddingLeft: "40px",
                  paddingRight: "42px",
                }}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "11px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#64748b",
                }}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            <button type="submit" disabled={loading} style={styles.button}>
              <LogIn size={17} style={{ verticalAlign: "middle" }} />{" "}
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setShowHelp(!showHelp)}
            style={{
              marginTop: "22px",
              background: "none",
              border: "none",
              color: "#2563eb",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "7px",
            }}
          >
            <Info size={17} />
            {showHelp ? "Hide demo credentials" : "View demo credentials"}
          </button>

          {showHelp && (
            <div
              style={{
                marginTop: "12px",
                padding: "14px",
                background: "#eff6ff",
                borderRadius: "9px",
                fontSize: "12px",
              }}
            >
              <strong>Demo Login Accounts</strong>

              {DEMO_ACCOUNTS.map((account) => (
                <div
                  key={account.email}
                  style={{
                    marginTop: "12px",
                    paddingBottom: "8px",
                    borderBottom: "1px solid #dbeafe",
                  }}
                >
                  <strong>{account.label}</strong>
                  <div>{account.email}</div>
                  <div>Password: {account.password}</div>

                  <button
                    type="button"
                    onClick={() => {
                      setEmail(account.email);
                      setPassword(account.password);
                      setError("");
                    }}
                    style={{
                      marginTop: "5px",
                      border: "none",
                      background: "none",
                      color: "#2563eb",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    Use this account
                  </button>
                </div>
              ))}
            </div>
          )}

          <p
            style={{
              textAlign: "center",
              color: "#94a3b8",
              fontSize: "12px",
              marginTop: "30px",
            }}
          >
            EstatePro Management System
          </p>
        </section>
      </div>
    </div>
  );
}

export default Login;
