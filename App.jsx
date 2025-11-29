import { useSelector } from "react-redux";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div>
      {user ? <Dashboard /> : <LoginForm />}
      <h1>hi vicky</h1>
    </div>
  );
}

export default App;
