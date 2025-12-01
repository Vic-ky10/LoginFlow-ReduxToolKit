import { useSelector } from "react-redux";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

function App() {
  const { user } = useSelector((state) => state.auth);

  return (
    <div>
      {user ?  <Dashboard /> :  <LoginForm />}
     \
    </div>
  );
}

export default App;
