import { useState, useEffect } from "react";

function Employees() {
  const [employees, setEmployees] = useState(() => {
    const savedEmployees =
      localStorage.getItem("employees");

    return savedEmployees
      ? JSON.parse(savedEmployees)
      : [];
  });

  const [searchTerm, setSearchTerm] =
    useState("");

  const [employee, setEmployee] = useState({
    name: "",
    employeeId: "",
    department: "",
    email: "",
  });

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEmployee = {
      id: Date.now(),
      ...employee,

      leaveBalance: {
        casual: 12,
        sick: 10,
        vacation: 15,
      },
    };

    setEmployees([
      ...employees,
      newEmployee,
    ]);

    setEmployee({
      name: "",
      employeeId: "",
      department: "",
      email: "",
    });
  };

  const deleteEmployee = (id) => {
    const updatedEmployees =
      employees.filter(
        (employee) => employee.id !== id
      );

    setEmployees(updatedEmployees);
  };

  const filteredEmployees =
    employees.filter((employee) =>
      employee.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
    );

  return (
    <div>

      <h1 className="mb-4">
        Employee Management
      </h1>

      <div className="card shadow border-0 mb-4">
        <div className="card-body text-center">
          <h5>Total Employees</h5>
          <h2>{employees.length}</h2>
        </div>
      </div>

      <div className="card shadow border-0 mb-4">
        <div className="card-body">

          <h4>Add Employee</h4>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Employee Name"
                  className="form-control"
                  value={employee.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="employeeId"
                  placeholder="Employee ID"
                  className="form-control"
                  value={employee.employeeId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  className="form-control"
                  value={employee.department}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="form-control"
                  value={employee.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <button
              className="btn btn-primary"
            >
              Add Employee
            </button>

          </form>

        </div>
      </div>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search Employee..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(
            e.target.value
          )
        }
      />

      <div className="card shadow border-0">

        <div className="card-body">

          <h4>Employee List</h4>

          <table className="table table-hover">

            <thead>
              <tr>
                <th>Name</th>
                <th>ID</th>
                <th>Department</th>
                <th>Email</th>
                <th>Casual</th>
                <th>Sick</th>
                <th>Vacation</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {filteredEmployees.length === 0 ? (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center"
                  >
                    No Employees Found
                  </td>
                </tr>
              ) : (
                filteredEmployees.map(
                  (employee) => (
                    <tr key={employee.id}>

                      <td>{employee.name}</td>

                      <td>
                        {employee.employeeId}
                      </td>

                      <td>
                        {employee.department}
                      </td>

                      <td>
                        {employee.email}
                      </td>

                      <td>
                        {
                          employee.leaveBalance
                            ?.casual
                        }
                      </td>

                      <td>
                        {
                          employee.leaveBalance
                            ?.sick
                        }
                      </td>

                      <td>
                        {
                          employee.leaveBalance
                            ?.vacation
                        }
                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteEmployee(
                              employee.id
                            )
                          }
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

    </div>
  );
}

export default Employees;