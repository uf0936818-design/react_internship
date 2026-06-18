import { toast } from "react-toastify";

function LeaveTable({
  leaves,
  setLeaves,
  searchTerm,
  statusFilter,
}) {

  const filteredLeaves =
    leaves.filter((leave) => {

      const matchesSearch =
        leave.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesStatus =
        statusFilter === "All" ||
        leave.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  const updateStatus = (id, status) => {

    const selectedLeave =
      leaves.find(
        (leave) => leave.id === id
      );

    if (!selectedLeave) return;

    if (
      selectedLeave.status === "Approved" &&
      status === "Approved"
    ) {
      toast.info(
        "Leave already approved"
      );
      return;
    }

    if (
      selectedLeave.status === "Rejected" &&
      status === "Rejected"
    ) {
      toast.info(
        "Leave already rejected"
      );
      return;
    }

    const updatedLeaves =
      leaves.map((leave) =>
        leave.id === id
          ? {
              ...leave,
              status,
            }
          : leave
      );

    setLeaves(updatedLeaves);

    // Update Employee Leave Balance
    if (status === "Approved") {

      const employees =
        JSON.parse(
          localStorage.getItem(
            "employees"
          )
        ) || [];

      const updatedEmployees =
        employees.map((emp) => {

          if (
            emp.employeeId ===
            selectedLeave.employeeId
          ) {

            const balance =
              emp.leaveBalance || {
                casual: 12,
                sick: 10,
                vacation: 15,
              };

            switch (
              selectedLeave.leaveType
            ) {

              case "Casual Leave":
                balance.casual =
                  Math.max(
                    balance.casual - 1,
                    0
                  );
                break;

              case "Sick Leave":
                balance.sick =
                  Math.max(
                    balance.sick - 1,
                    0
                  );
                break;

              case "Vacation Leave":
                balance.vacation =
                  Math.max(
                    balance.vacation - 1,
                    0
                  );
                break;

              default:
                break;
            }

            return {
              ...emp,
              leaveBalance: balance,
            };
          }

          return emp;
        });

      localStorage.setItem(
        "employees",
        JSON.stringify(
          updatedEmployees
        )
      );
    }

    const notifications =
      JSON.parse(
        localStorage.getItem(
          "notifications"
        )
      ) || [];

    if (status === "Approved") {

      notifications.push(
        `${selectedLeave.name}'s leave approved`
      );

      toast.success(
        `${selectedLeave.name}'s leave approved`
      );
    }

    if (status === "Rejected") {

      notifications.push(
        `${selectedLeave.name}'s leave rejected`
      );

      toast.error(
        `${selectedLeave.name}'s leave rejected`
      );
    }

    localStorage.setItem(
      "notifications",
      JSON.stringify(
        notifications
      )
    );
  };

  const deleteLeave = (id) => {

    const selectedLeave =
      leaves.find(
        (leave) => leave.id === id
      );

    const updatedLeaves =
      leaves.filter(
        (leave) =>
          leave.id !== id
      );

    setLeaves(updatedLeaves);

    const notifications =
      JSON.parse(
        localStorage.getItem(
          "notifications"
        )
      ) || [];

    notifications.push(
      `${selectedLeave.name}'s leave deleted`
    );

    localStorage.setItem(
      "notifications",
      JSON.stringify(
        notifications
      )
    );

    toast.info(
      `${selectedLeave.name}'s leave deleted`
    );
  };

  return (
    <div className="card mt-4 shadow border-0">

      <div className="card-header bg-secondary text-white">
        Leave Requests
      </div>

      <div className="card-body">

        <table className="table table-bordered table-hover">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Employee ID</th>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredLeaves.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="text-center"
                >
                  No Leave Requests Found
                </td>
              </tr>
            ) : (
              filteredLeaves.map(
                (leave) => (
                  <tr key={leave.id}>

                    <td>{leave.name}</td>

                    <td>
                      {leave.employeeId}
                    </td>

                    <td>
                      {leave.leaveType}
                    </td>

                    <td>
                      {leave.startDate}
                    </td>

                    <td>
                      {leave.endDate}
                    </td>

                    <td>

                      <span
                        className={`badge ${
                          leave.status ===
                          "Approved"
                            ? "bg-success"
                            : leave.status ===
                              "Rejected"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {leave.status}
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn btn-success btn-sm me-2"
                        onClick={() =>
                          updateStatus(
                            leave.id,
                            "Approved"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className="btn btn-danger btn-sm me-2"
                        onClick={() =>
                          updateStatus(
                            leave.id,
                            "Rejected"
                          )
                        }
                      >
                        Reject
                      </button>

                      <button
                        className="btn btn-dark btn-sm"
                        onClick={() => {

                          if (
                            window.confirm(
                              "Are you sure you want to delete this leave request?"
                            )
                          ) {
                            deleteLeave(
                              leave.id
                            );
                          }

                        }}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>
                )
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default LeaveTable;