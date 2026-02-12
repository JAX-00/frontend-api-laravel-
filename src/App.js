import { useState } from "react";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  if (!token) {
    return (
      <div>
        <Register />
        <hr />
        <Login setToken={setToken} />
      </div>
    );
  }

  return <Dashboard token={token} />;
}

export default App;
