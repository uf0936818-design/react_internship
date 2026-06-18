import { useState, useEffect } from "react";
import LeaveForm from "../components/LeaveForm";
import LeaveTable from "../components/LeaveTable";

function LeaveRequests() {
  const [leaves, setLeaves] = useState(() => {
    const savedLeaves = localStorage.getItem("leaves");
    return savedLeaves ? JSON.parse(savedLeaves) : [];
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "leaves",
      JSON.stringify(leaves)
    );
  }, [leaves]);

  return (
    <div>
      <h1 className="mb-4">
        Leave Requests
      </h1>

      <LeaveForm
        leaves={leaves}
        setLeaves={setLeaves}
      />

      <div className="row mt-4">

        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search Employee..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

        <div className="col-md-6">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

      </div>

      <LeaveTable
        leaves={leaves}
        setLeaves={setLeaves}
        searchTerm={searchTerm}
        statusFilter={statusFilter}
      />
    </div>
  );
}

export default LeaveRequests;