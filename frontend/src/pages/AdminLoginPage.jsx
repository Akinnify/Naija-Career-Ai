
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminLogin from "../components/AdminLogin";

function AdminLoginPage({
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
  const navigate = useNavigate();

  useEffect(() => {
    if (adminToken) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [adminToken, navigate]);

  return (
    <main className="app-container">
      <section className="admin-page">
        <h1>NaijaCareer AI Admin</h1>
        <p>Sign in to manage and verify job listings.</p>

        <AdminLogin
          adminToken={adminToken}
          adminUsername={adminUsername}
          setAdminUsername={setAdminUsername}
          adminPassword={adminPassword}
          setAdminPassword={setAdminPassword}
          adminLoading={adminLoading}
          adminError={adminError}
          adminMessage={adminMessage}
          loginAdmin={loginAdmin}
          setAdminToken={setAdminToken}
          setAdminMessage={setAdminMessage}
          setAdminError={setAdminError}
        />
      </section>
    </main>
  );
}

export default AdminLoginPage;
