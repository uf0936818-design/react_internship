import {
  FaFileAlt,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
} from "react-icons/fa";

function DashboardCards({ leaves }) {
  const total = leaves.length;

  const approved = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const pending = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const rejected = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  const cards = [
    {
      title: "Total Requests",
      value: total,
      icon: <FaFileAlt size={30} />,
      color: "#2563eb",
    },
    {
      title: "Approved",
      value: approved,
      icon: <FaCheckCircle size={30} />,
      color: "#16a34a",
    },
    {
      title: "Pending",
      value: pending,
      icon: <FaClock size={30} />,
      color: "#f59e0b",
    },
    {
      title: "Rejected",
      value: rejected,
      icon: <FaTimesCircle size={30} />,
      color: "#dc2626",
    },
  ];

  return (
    <div className="row">
      {cards.map((card, index) => (
        <div className="col-md-3 mb-3" key={index}>
          <div
            className="card border-0 shadow"
            style={{ borderRadius: "20px" }}
          >
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h6>{card.title}</h6>
                  <h2>{card.value}</h2>
                </div>

                <div style={{ color: card.color }}>
                  {card.icon}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;