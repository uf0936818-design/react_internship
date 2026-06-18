import DashboardCards from "../components/DashboardCards";

function Dashboard() {
  const leaves =
    JSON.parse(localStorage.getItem("leaves")) || [];

  const employees =
    JSON.parse(localStorage.getItem("employees")) || [];

  const settings =
    JSON.parse(localStorage.getItem("settings")) || {
      companyName: "SmartLeave",
      hrManager: "Admin",
    };

  const approved = leaves.filter(
    (leave) => leave.status === "Approved"
  ).length;

  const rejected = leaves.filter(
    (leave) => leave.status === "Rejected"
  ).length;

  const totalProcessed = approved + rejected;

  const approvalRate =
    totalProcessed === 0
      ? 0
      : Math.round(
          (approved / totalProcessed) * 100
        );

  const today = new Date().toLocaleDateString();

  return (
    <div>

      {/* Welcome Card */}

      <div className="card shadow border-0 mb-4">
        <div className="card-body">

          <h2>
            Welcome to {settings.companyName}
          </h2>

          <p className="mb-1">
            HR Manager: {settings.hrManager}
          </p>

          <small className="text-muted">
            Date: {today}
          </small>

        </div>
      </div>

      <h1 className="mb-4">
        Dashboard
      </h1>

      <DashboardCards leaves={leaves} />

      {/* Recent Leave Requests */}

      <div className="card shadow border-0 mt-4">

        <div className="card-body">

          <h4>Recent Leave Requests</h4>

          {leaves.length === 0 ? (
            <p>No leave requests found.</p>
          ) : (
            <table className="table table-hover">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Leave Type</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {leaves
                  .slice(-5)
                  .reverse()
                  .map((leave) => (
                    <tr key={leave.id}>

                      <td>{leave.name}</td>

                      <td>{leave.leaveType}</td>

                      <td>
                        <span
                          className={`badge ${
                            leave.status === "Approved"
                              ? "bg-success"
                              : leave.status === "Rejected"
                              ? "bg-danger"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {leave.status}
                        </span>
                      </td>

                    </tr>
                  ))}

              </tbody>

            </table>
          )}

        </div>

      </div>

      {/* Summary Cards */}

      <div className="row mt-4">

        <div className="col-md-6">

          <div className="card shadow border-0">

            <div className="card-body text-center">

              <h5>Total Employees</h5>

              <h2>{employees.length}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-6">

          <div className="card shadow border-0">

            <div className="card-body text-center">

              <h5>Leave Approval Rate</h5>

              <h2>{approvalRate}%</h2>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;