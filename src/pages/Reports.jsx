import React from "react";

function Reports() {

  const downloadCSV = () => {

    const leaves =
      JSON.parse(
        localStorage.getItem("leaves")
      ) || [];

    if (leaves.length === 0) {
      alert("No leave data found");
      return;
    }

    const headers = [
      "Name",
      "Employee ID",
      "Leave Type",
      "Start Date",
      "End Date",
      "Status",
    ];

    const rows = leaves.map((leave) => [
      leave.name,
      leave.employeeId,
      leave.leaveType,
      leave.startDate,
      leave.endDate,
      leave.status,
    ]);

    const csvContent =
      [
        headers.join(","),
        ...rows.map((row) =>
          row.join(",")
        ),
      ].join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv",
      }
    );

    const url =
      window.URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;
    a.download = "leave-report.csv";
    a.click();
  };

  return (
    <div>

      <h1 className="mb-4">
        Reports
      </h1>

      <div className="card shadow border-0">

        <div className="card-body">

          <h4>Export Reports</h4>

          <button
            className="btn btn-success me-3"
            onClick={downloadCSV}
          >
            Download CSV Report
          </button>

        </div>

      </div>

    </div>
  );
}

export default Reports;