function Settings({
  darkMode,
  setDarkMode,
}) {
  return (
    <div>
      <h1 className="mb-4">
        Settings
      </h1>

      <div className="card shadow border-0">
        <div className="card-body">

          <h4>Appearance</h4>

          <div className="form-check form-switch mt-3">

            <input
              className="form-check-input"
              type="checkbox"
              checked={darkMode}
              onChange={() =>
                setDarkMode(!darkMode)
              }
            />

            <label className="form-check-label">
              Enable Dark Mode
            </label>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;