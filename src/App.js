import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  const token = localStorage.getItem("token");

  return (
    <div>
      <h1>SpendSync 🚀</h1>
      {token ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;