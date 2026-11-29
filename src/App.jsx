
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = '/api/employees'

function App() {
  const [employees, setEmployees] = useState([])
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [department, setDepartment] = useState('')
  const [editId, setEditId] = useState(null)

  // Get employees from MongoDB
  async function fetchEmployees() {
    try {
      const response = await axios.get(API_URL)
      setEmployees(response.data)
    } catch (error) {
      console.error('Error fetching employees:', error)
    }
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  // Add or update employee
  async function saveEmployee() {
    if (!name.trim() || !role.trim() || !department.trim()) {
      alert('Please fill in all fields')
      return
    }

    const employeeData = { name, role, department }

    try {
      if (editId !== null) {
        await axios.put(`${API_URL}/${editId}`, employeeData)
      } else {
        await axios.post(API_URL, employeeData)
      }

      clearForm()
      fetchEmployees()
    } catch (error) {
      console.error('Error saving employee:', error)
      alert('Could not save employee')
    }
  }

  // Edit employee
  function editEmployee(employee) {
    setEditId(employee._id)
    setName(employee.name)
    setRole(employee.role)
    setDepartment(employee.department)
  }

  // Delete employee
  async function deleteEmployee(id) {
    if (!window.confirm('Delete this employee?')) return

    try {
      await axios.delete(`${API_URL}/${id}`)
      fetchEmployees()
    } catch (error) {
      console.error('Error deleting employee:', error)
      alert('Could not delete employee')
    }
  }

  function clearForm() {
    setName('')
    setRole('')
    setDepartment('')
    setEditId(null)
  }

  return (
    <div className="app">
      <header>
        <h1>Employee Management</h1>
        <p>Manage your employees in one place</p>
      </header>

      <section className="dashboard">
        <div className="stat-card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>
      </section>

      <section className="employee-form">
        <h2>{editId ? 'Edit Employee' : 'Add Employee'}</h2>

        <input
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <input
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button onClick={saveEmployee}>
          {editId ? 'Update Employee' : 'Add Employee'}
        </button>

        {editId && (
          <button className="cancel-button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </section>

      <section className="employee-list">
        <h2>Employee Directory</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.map(employee => (
              <tr key={employee._id}>
                <td>{employee._id.slice(-6)}</td>
                <td>{employee.name}</td>
                <td>{employee.role}</td>
                <td>{employee.department}</td>
                <td>
                  <button onClick={() => editEmployee(employee)}>
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteEmployee(employee._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {employees.length === 0 && (
              <tr>
                <td colSpan="5">No employees found. Add your first employee!</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default App
