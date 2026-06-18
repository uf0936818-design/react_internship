import { useState } from "react";
import { toast } from "react-toastify";

function LeaveForm({ leaves, setLeaves }) {
  const [name, setName] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [leaveType, setLeaveType] =
    useState("Casual Leave");
  const [startDate, setStartDate] =
    useState("");
  const [endDate, setEndDate] =
    useState("");
  const [reason, setReason] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newLeave = {
      id: Date.now(),
      name,
      employeeId,
      leaveType,
      startDate,
      endDate,
      reason,
      status: "Pending",
    };

    setLeaves([...leaves, newLeave]);

    const notifications =
      JSON.parse(
        localStorage.getItem(
          "notifications"
        )
      ) || [];

    notifications.push(
      `${name} submitted a leave request`
    );

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    toast.success(
      `${name}'s leave request submitted successfully!`
    );

    setName("");
    setEmployeeId("");
    setLeaveType("Casual Leave");
    setStartDate("");
    setEndDate("");
    setReason("");
  };

  return (
    <div className="card mt-4 shadow border-0">

      <div className="card-header bg-dark text-white">
        Apply Leave
      </div>

      <div className="card-body">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Employee Name
              </label>

              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Employee ID
              </label>

              <input
                type="text"
                className="form-control"
                value={employeeId}
                onChange={(e) =>
                  setEmployeeId(
                    e.target.value
                  )
                }
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">
                Leave Type
              </label>

              <select
                className="form-select"
                value={leaveType}
                onChange={(e) =>
                  setLeaveType(
                    e.target.value
                  )
                }
              >
                <option>
                  Casual Leave
                </option>

                <option>
                  Sick Leave
                </option>

                <option>
                  Vacation Leave
                </option>
              </select>
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">
                Start Date
              </label>

              <input
                type="date"
                className="form-control"
                value={startDate}
                onChange={(e) =>
                  setStartDate(
                    e.target.value
                  )
                }
                required
              />
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">
                End Date
              </label>

              <input
                type="date"
                className="form-control"
                value={endDate}
                onChange={(e) =>
                  setEndDate(
                    e.target.value
                  )
                }
                required
              />
            </div>

            <div className="col-md-12 mb-3">
              <label className="form-label">
                Reason
              </label>

              <textarea
                className="form-control"
                rows="3"
                value={reason}
                onChange={(e) =>
                  setReason(
                    e.target.value
                  )
                }
                required
              />
            </div>

            <div className="col-md-12">
              <button
                type="submit"
                className="btn btn-primary"
              >
                Submit Leave Request
              </button>
            </div>

          </div>

        </form>

      </div>

    </div>
  );
}

export default LeaveForm;