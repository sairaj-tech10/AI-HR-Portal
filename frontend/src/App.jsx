
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const [form, setForm] = useState({
    name: '',
    department: '',
    role: '',
    status: 'Active'
  })

  useEffect(() => {
    fetchEmployees()
  }, [])

  async function fetchEmployees() {
    try {
      const response = await fetch('/api/employees')
      if (!response.ok) throw new Error()
      const data = await response.json()
      setEmployees(data)
      setError('')
    } catch {
      setError('Unable to connect to HR Backend')
    } finally {
      setLoading(false)
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function addEmployee(e) {
    e.preventDefault()
    setSaving(true)
    setMessage('')

    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (!response.ok) {
        throw new Error('Unable to add employee')
      }

      const newEmployee = await response.json()
      setEmployees(previous => [...previous, newEmployee])

      setForm({
        name: '',
        department: '',
        role: '',
        status: 'Active'
      })

      setMessage('Employee added successfully!')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(
    'Hello! Ask me about leave, attendance or payroll.'
  )

  function askHR(e) {
    e.preventDefault()
    const q = question.toLowerCase()

    if (q.includes('leave')) {
      setAnswer('Please submit your leave request through Leave Management. HR approval is required.')
    } else if (q.includes('attendance')) {
      setAnswer('Attendance is recorded daily. Contact HR for corrections.')
    } else if (q.includes('salary') || q.includes('payroll')) {
      setAnswer('Please contact the Finance or HR department for payroll queries.')
    } else {
      setAnswer('I can answer questions about leave, attendance and payroll.')
    }

    setQuestion('')
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span>✦</span> PeopleHub</div>
        <p className="menu-label">WORKSPACE</p>
        <a className="nav active">▦ &nbsp; Dashboard</a>
        <a className="nav">♙ &nbsp; Employees</a>
        <a className="nav">▤ &nbsp; Leave Management</a>
        <a className="nav">◷ &nbsp; Attendance</a>
        <a className="nav">▣ &nbsp; Payroll</a>
        <p className="menu-label">SYSTEM</p>
        <a className="nav">⚙ &nbsp; Settings</a>
        <div className="sidebar-bottom">
          AI HR Portal
          <small>Local DevOps Project</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div><span className="muted">Workspace /</span> Dashboard</div>
          <div className="profile"><span className="avatar">A</span> Admin User</div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <p className="eyebrow">AI HR MANAGEMENT SYSTEM</p>
              <h1>Good evening, Admin 👋</h1>
              <p className="muted">Your organization's employee overview.</p>
            </div>
            <span className="primary">Employee Portal</span>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>Total Employees</span>
              <strong>{employees.length}</strong>
              <small>Loaded from FastAPI</small>
            </div>
            <div className="stat-card">
              <span>Active Employees</span>
              <strong>{employees.filter(e => e.status === 'Active').length}</strong>
              <small className="green">● API data</small>
            </div>
            <div className="stat-card">
              <span>On Leave</span>
              <strong>{employees.filter(e => e.status === 'On Leave').length}</strong>
              <small>From employee records</small>
            </div>
            <div className="stat-card">
              <span>Departments</span>
              <strong>{new Set(employees.map(e => e.department)).size}</strong>
              <small>Unique departments</small>
            </div>
          </div>

          <section className="panel employee-form-panel">
            <div className="panel-heading">
              <div>
                <h2>Add New Employee</h2>
                <p className="muted">Register a new employee in HR database</p>
              </div>
            </div>

            <form onSubmit={addEmployee} className="employee-form">
              <input className="employee-input" name="name" placeholder="Employee Name" value={form.name} onChange={handleChange} required />
              <input className="employee-input" name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
              <input className="employee-input" name="role" placeholder="Job Role" value={form.role} onChange={handleChange} required />

              <select className="employee-input" name="status" value={form.status} onChange={handleChange}>
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
              </select>

              <button className="primary" type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Add Employee'}
              </button>
            </form>

            {message && <p className="form-message">{message}</p>}
          </section>

          <div className="columns">
            <section className="panel employees">
              <div className="panel-heading">
                <div>
                  <h2>Employees</h2>
                  <p className="muted">Live records from HR Backend API</p>
                </div>
                <span className="online">● Connected</span>
              </div>

              {loading ? <p>Loading employees...</p> :
                error ? <p className="orange">{error}</p> : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>EMPLOYEE</th>
                          <th>DEPARTMENT</th>
                          <th>ROLE</th>
                          <th>STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {employees.map(emp => (
                          <tr key={emp.id}>
                            <td><strong>{emp.name}</strong></td>
                            <td>{emp.department}</td>
                            <td>{emp.role}</td>
                            <td>
                              <span className={emp.status === 'Active' ? 'status active-status' : 'status leave-status'}>
                                {emp.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
            </section>

            <section className="panel assistant">
              <div className="panel-heading">
                <div>
                  <h2>✦ HR Assistant</h2>
                  <p className="muted">Workplace help desk</p>
                </div>
                <span className="online">● Online</span>
              </div>

              <div className="chat-answer">{answer}</div>

              <form onSubmit={askHR} className="chat-form">
                <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask about leave, attendance..." />
                <button className="primary" type="submit">Send</button>
              </form>

              <p className="chat-note">Demo FAQ assistant · No paid AI API</p>
            </section>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
