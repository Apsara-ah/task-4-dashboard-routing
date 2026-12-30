
import { createContext, useContext, useEffect, useState } from "react";

const StudentContext = createContext();

const initialStudents = [
  { id: 1, name: "Aarav Kumar", email: "aarav@gmail.com", course: "Computer Science" },
  { id: 2, name: "Priya Sharma", email: "priya@gmail.com", course: "Information Technology" },
  { id: 3, name: "Rahul Das", email: "rahul@gmail.com", course: "Electronics" },
  { id: 4, name: "Ananya Roy", email: "ananya@gmail.com", course: "Computer Science" },
  { id: 5, name: "Vikram Singh", email: "vikram@gmail.com", course: "Information Technology" }
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  function addStudent(student) {
    setStudents((currentStudents) => [
      ...currentStudents,
      { ...student, id: Date.now() }
    ]);
  }

  return (
    <StudentContext.Provider value={{ students, addStudent, loading }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be used inside StudentProvider");
  }

  return context;
}
