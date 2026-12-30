
function Settings() {
  return (
    <div className="page-content">
      <div className="page-heading">
        <h1>Settings</h1>
        <p>Manage your dashboard preferences.</p>
      </div>

      <div className="content-card">
        <h2>General Settings</h2>

        <div className="settings-row">
          <strong>Dashboard Name</strong>
          <p>Student Management Dashboard</p>
        </div>

        <div className="settings-row">
          <strong>Application Version</strong>
          <p>1.0.0</p>
        </div>

        <div className="settings-row">
          <strong>Data Management</strong>
          <p>Student information is managed using React Context API.</p>
        </div>

        <div className="settings-row">
          <strong>Theme</strong>
          <p>Light Theme</p>
        </div>
      </div>
    </div>
  );
}

export default Settings;
