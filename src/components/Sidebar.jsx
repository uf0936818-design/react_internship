import {
  FaChartPie,
  FaUsers,
  FaCalendarAlt,
  FaChartBar,
  FaFilePdf,
  FaCog,
  FaBell,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Sidebar({ darkMode }) {

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");

    window.location.href = "/login";
  };

  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: darkMode
          ? "#0f172a"
          : "#111827",
        color: "#ffffff",
        boxShadow: "0 0 20px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        className="p-4 border-bottom"
        style={{
          borderColor: "#374151",
        }}
      >
        <h3
          style={{
            fontWeight: "700",
            marginBottom: "5px",
          }}
        >
          SmartLeave
        </h3>

        <small
          style={{
            color: "#9ca3af",
          }}
        >
          HR Management System
        </small>
      </div>

      <ul className="list-unstyled p-3">

        <li className="mb-2">
          <Link to="/" className="sidebar-link">
            <FaChartPie className="me-2" />
            Dashboard
          </Link>
        </li>

        <li className="mb-2">
          <Link
            to="/employees"
            className="sidebar-link"
          >
            <FaUsers className="me-2" />
            Employees
          </Link>
        </li>

        <li className="mb-2">
          <Link
            to="/leave-requests"
            className="sidebar-link"
          >
            <FaCalendarAlt className="me-2" />
            Leave Requests
          </Link>
        </li>

        <li className="mb-2">
          <Link
            to="/analytics"
            className="sidebar-link"
          >
            <FaChartBar className="me-2" />
            Analytics
          </Link>
        </li>

        <li className="mb-2">
          <Link
            to="/notifications"
            className="sidebar-link"
          >
            <FaBell className="me-2" />
            Notifications
          </Link>
        </li>

        <li className="mb-2">
          <Link
            to="/reports"
            className="sidebar-link"
          >
            <FaFilePdf className="me-2" />
            Reports
          </Link>
        </li>

        <li className="mb-2">
          <Link
            to="/settings"
            className="sidebar-link"
          >
            <FaCog className="me-2" />
            Settings
          </Link>
        </li>

      </ul>

      <div
        className="p-3 mt-auto"
        style={{
          borderTop: "1px solid #374151",
        }}
      >
        <small
          style={{
            color: "#9ca3af",
          }}
        >
          Logged in as
        </small>

        <div
          style={{
            fontWeight: "600",
            marginTop: "5px",
          }}
        >
          HR Admin
        </div>

        <button
          className="btn btn-danger w-100 mt-3"
          onClick={logout}
        >
          Logout
        </button>
      </div>

    </div>
  );
}

export default Sidebar;