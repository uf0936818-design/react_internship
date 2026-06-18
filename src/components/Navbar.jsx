import { FaUserCircle } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        background:
          "linear-gradient(90deg,#2563eb,#7c3aed)",
      }}
    >
      <div className="container">

        <span
          className="navbar-brand text-white fw-bold"
          style={{ fontSize: "1.4rem" }}
        >
          SmartLeave
        </span>

        <FaUserCircle
          size={35}
          color="white"
        />

      </div>
    </nav>
  );
}

export default Navbar;