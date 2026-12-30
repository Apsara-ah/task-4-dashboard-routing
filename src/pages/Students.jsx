
import { useState } from "react";
import { useStudents } from "../context/StudentContext";

function Students() {
  const { students, addStudent, loading } = useStudents();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !course.trim()) {
      return;
    }

    addStudent({
      name: name.trim(),
      email: email.trim(),
      course: course.trim()
    });

    setName("");
    setEmail("");
    setCourse("");
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <h1>Students</h1>
        <p>Manage your student records.</p>
      </div>

      {loading ? (
        <div className="skeleton"></div>
      ) : (
        <>
          <div className="content-card">
            <h2>Add New Student</h2>

            <form onSubmit={handleSubmit}>
              <input
                className="form-input"
                type="text"
                placeholder="Student name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />

              <input
                className="form-input"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <input
                className="form-input"
                type="text"
                placeholder="Course name"
                value={course}
                onChange={(event) => setCourse(event.target.value)}
                required
              />

              <button className="primary-button" type="submit">
                Add Student
              </button>
            </form>
          </div>

          <br />

          <div className="content-card">
            <h2>All Students ({students.length})</h2>

            <table className="student-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

export default Students;
