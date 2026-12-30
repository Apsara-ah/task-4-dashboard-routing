
import { Link } from "react-router-dom";
import { useStudents } from "../context/StudentContext";

function Dashboard() {
  const { students, loading } = useStudents();

  if (loading) {
    return (
      <div className="page-content">
        <div className="skeleton"></div>
        <div className="skeleton"></div>
        <div className="skeleton"></div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <h1>Dashboard Overview</h1>
        <p>Welcome to your Student Management Dashboard.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <strong>{students.length}</strong>
        </div>

        <div className="stat-card">
          <h3>Active Courses</h3>
          <strong>3</strong>
        </div>

        <div className="stat-card">
          <h3>New Students</h3>
          <strong>{students.length}</strong>
        </div>
      </div>

      <div className="content-card">
        <h2>Recent Students</h2>

        <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
            </tr>
          </thead>

          <tbody>
            {students.slice(0, 5).map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <br />
        <Link to="/students" className="primary-button">
          View All Students
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
