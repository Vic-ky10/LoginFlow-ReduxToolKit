import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h2>Welcome, {user.name}</h2>
      <p>Your email: {user.email}</p>

      <button
        onClick={() => dispatch(logout())}
        style={{ padding: "10px 20px", marginTop: "20px" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
