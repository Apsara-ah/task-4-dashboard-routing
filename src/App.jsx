
import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import { StudentProvider } from "./context/StudentContext";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import "./App.css";

function AppLayout() {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="logo">StudentHub</div>

        <nav>
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Dashboard
          </NavLink>

          <NavLink to="/students" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Students
          </NavLink>

          <NavLink to="/settings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
            Settings
          </NavLink>
        </nav>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <h2>Student Management</h2>
          <div className="user-profile">Admin</div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
