
function AdminLogin({
  adminToken,
  adminUsername,
  setAdminUsername,
  adminPassword,
  setAdminPassword,
  adminLoading,
  adminError,
  adminMessage,
  loginAdmin,
  setAdminToken,
  setAdminMessage,
  setAdminError,
}) {
  return (
    <section className="admin-section">
      <h2>Admin Access</h2>

      {!adminToken ? (
        <form onSubmit={loginAdmin}>
          <label htmlFor="admin-username">
            Admin username
          </label>

          <input
            id="admin-username"
            type="text"
            value={adminUsername}
            onChange={(event) =>
              setAdminUsername(event.target.value)
            }
            required
            autoComplete="username"
          />

          <label htmlFor="admin-password">
            Admin password
          </label>

          <input
            id="admin-password"
            type="password"
            value={adminPassword}
            onChange={(event) =>
              setAdminPassword(event.target.value)
            }
            required
            autoComplete="current-password"
          />

          <button type="submit" disabled={adminLoading}>
            {adminLoading ? "Signing in..." : "Admin Login"}
          </button>

          {adminError && (
            <p className="status-message error" role="alert">
              {adminError}
            </p>
          )}
        </form>
      ) : (
        <div>
          <p role="status">
            {adminMessage || "You are signed in as admin."}
          </p>

          <button
            type="button"
            onClick={() => {
              setAdminToken("");
              setAdminMessage("");
              setAdminError("");
            }}
          >
            Log Out
          </button>
        </div>
      )}
    </section>
  );
}

export default AdminLogin;
