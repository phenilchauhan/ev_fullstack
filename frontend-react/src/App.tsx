import { Routes, Route } from "react-router-dom";
import UsersList from "./pages/UsersList";
import CreateUser from "./pages/CreateUser";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      {/* <nav style={{ marginBottom: 20 }}>
        <Link to="/users" style={{ marginRight: 12 }}>Users</Link>
        <Link to="/create-user">Create User</Link>
      </nav> */}

      <Routes>
        <Route path="/users" element={<UsersList />} />
        <Route path="/create-user" element={<CreateUser />} />
        <Route path="*" element={<UsersList />} />
      </Routes>
    </div>
  );
}
