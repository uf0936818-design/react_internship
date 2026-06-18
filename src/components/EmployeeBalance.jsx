function EmployeeBalance() {

  const employees =
    JSON.parse(
      localStorage.getItem("employees")
    ) || [];

  return (
    <div className="card shadow border-0 mt-4">

      <div className="card-body">

        <h4>Leave Balance</h4>

        <table className="table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Casual</th>
              <th>Sick</th>
              <th>Vacation</th>
            </tr>
          </thead>

          <tbody>

            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.leaveBalance.casual}</td>
                <td>{emp.leaveBalance.sick}</td>
                <td>{emp.leaveBalance.vacation}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default EmployeeBalance;