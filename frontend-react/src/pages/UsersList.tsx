import { useEffect, useState } from "react";
import api from "../api/axios";
import type { User } from "../types";
import { Link } from "react-router-dom";

export default function UsersList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await api.get("/users");
        console.log("API response:", res.data);

        const usersArray = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];

        setUsers(usersArray);
      } catch (err: any) {
        console.error("Error fetching users:", err);
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading users...</p>
      </div>
    );

  if (error)
    return (
      <div className="alert alert-danger text-center mt-3" role="alert">
        {error}
      </div>
    );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="fw-bold">Users</h2>
        <Link to="/create-user" className="btn btn-primary">
          + Create User
        </Link>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <table className="table table-hover table-striped mb-0">
            <thead className="table-dark">
              <tr>
                <th scope="col" style={{ width: "60px" }}>#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Roles</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u, index) => (
                  <tr key={u.id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      {Array.isArray(u.roles) && u.roles.length > 0 ? (
                        u.roles.map((r: any, i: number) => (
                          <span
                            key={i}
                            className="badge bg-info text-dark me-1"
                          >
                            {r.name}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted">No roles</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center text-muted py-4">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
