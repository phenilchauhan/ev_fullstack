import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import type { RoleName } from "../types";
import { Link } from "react-router-dom";

const ALL_ROLES: RoleName[] = ["Author", "Editor", "Subscriber", "Administrator"];

export default function CreateUser() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roles, setRoles] = useState<RoleName[]>([]);
  const [error, setError] = useState<string>("");

  const toggleRole = (r: RoleName) => {
    setRoles((prev) =>
      prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]
    );
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/add_users", { name, email, roles });
      navigate("/users");
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Failed to create user";
      setError(msg);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "650px" }}>
      <div className="card shadow-sm border-0">
         <Link to="/users" className="btn btn-success mb-3">
          Users List
        </Link>
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Create User</h4>
        </div>
        <div className="card-body">
          <form onSubmit={onSubmit}>
            {/* Name */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Name *</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Email *</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Roles */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Roles *</label>
              <div className="row">
                {ALL_ROLES.map((r) => (
                  <div className="col-6" key={r}>
                    <div className="form-check">
                      <input
                        type="checkbox"
                        id={`role-${r}`}
                        className="form-check-input"
                        checked={roles.includes(r)}
                        onChange={() => toggleRole(r)}
                      />
                      <label htmlFor={`role-${r}`} className="form-check-label">
                        {r}
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate("/users")}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-success">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
