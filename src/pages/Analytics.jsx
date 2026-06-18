import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  const leaves =
    JSON.parse(localStorage.getItem("leaves")) || [];

  const approved = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const pending = leaves.filter(
    (leave) => leave.status === "Pending"
  ).length;

  const rejected = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  const pieData = [
    { name: "Approved", value: approved },
    { name: "Pending", value: pending },
    { name: "Rejected", value: rejected },
  ];

  const COLORS = [
    "#22c55e",
    "#f59e0b",
    "#ef4444",
  ];

  const barData = [
    { status: "Approved", count: approved },
    { status: "Pending", count: pending },
    { status: "Rejected", count: rejected },
  ];

  return (
    <div>
      <h1 className="mb-4">
        Leave Analytics
      </h1>

      <div className="row">

        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-body">

              <h4>Status Distribution</h4>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >
                    {pieData.map(
                      (entry, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index]}
                        />
                      )
                    )}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-body">

              <h4>Status Comparison</h4>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="status" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Bar
                    dataKey="count"
                    fill="#2563eb"
                  />
                </BarChart>
              </ResponsiveContainer>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Analytics;