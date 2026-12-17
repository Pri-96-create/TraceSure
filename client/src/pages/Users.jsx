
import { useEffect, useState } from "react";
import api from "../api";
import {
  Users as UsersIcon,
  UserPlus,
  Search,
  ShieldCheck
} from "lucide-react";

function Users() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const currentUser = JSON.parse(
    sessionStorage.getItem("user") || "{}"
  );

  const isAdmin = currentUser.role === "Admin";

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Staff"
  });

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (error) {
      setMessage("Unable to load users.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/users", form);

      setMessage("User created successfully!");

      setForm({
        name: "",
        email: "",
        password: "",
        role: "Staff"
      });

      fetchUsers();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create user."
      );
    }
  };

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-tag">ACCESS MANAGEMENT</span>
          <h1>User Management</h1>
          <p>Manage system users and their assigned roles.</p>
        </div>

        <div className="system-status">
          <UsersIcon size={17} />
          {users.length} Users
        </div>
      </div>

      {isAdmin && (
        <section className="recent-section">
          <div className="product-section-title">
            <div>
              <h2><UserPlus size={20} /> Add New User</h2>
              <p>Create a new TraceSure user account.</p>
            </div>
          </div>

          <form className="product-form" onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password (minimum 6 characters)"
              value={form.password}
              onChange={handleChange}
              minLength="6"
              required
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="Staff">Staff</option>
              <option value="Manager">Manager</option>
              <option value="Admin">Admin</option>
            </select>

            <button type="submit">
              <UserPlus size={17} /> Create User
            </button>
          </form>

          {message && <p className="product-message">{message}</p>}
        </section>
      )}

      {!isAdmin && (
        <section className="recent-section">
          <p>Only Admin users can create new accounts.</p>
        </section>
      )}

      <section className="recent-section">
        <div className="product-list-header">
          <div>
            <h2><UsersIcon size={20} /> System Users</h2>
            <p>View all registered users and their roles.</p>
          </div>

          <div className="product-search">
            <Search size={17} />
            <input
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="product-count">
          Showing {filteredUsers.length} of {users.length} users
        </div>

        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email Address</th>
              <th>Role</th>
              <th>Created Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id}>
                <td>
                  <div className="user-name-cell">
                    <div className="user-avatar">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    {user.name}
                  </div>
                </td>

                <td>{user.email}</td>

                <td>
                  <span className={`user-role ${user.role.toLowerCase()}`}>
                    <ShieldCheck size={13} />
                    {user.role}
                  </span>
                </td>

                <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan="4">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

    </main>
  );
}

export default Users;
