import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const login = () => {
    navigate("/admin/dashboard");
  };

  return (
    <div>
      <h2>Admin Login</h2>
      <button onClick={login}>Login as Admin</button>
    </div>
  );
}

export default AdminLogin;
