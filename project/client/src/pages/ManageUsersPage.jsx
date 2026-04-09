import { useEffect, useState } from "react";
import api from "../api/axios.js";
import useAuth from "../hooks/useAuth.js";

const ManageUsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/users");
      setUsers(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, role) => {
    try {
      await api.patch(
        `/users/${userId}/role`,
        { role },
        {
          headers: {
            "x-button-clicked": "UPDATE_ROLE_BUTTON"
          }
        }
      );
      fetchUsers();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Role update failed.");
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/users/${userId}`, {
        headers: {
          "x-button-clicked": "DELETE_USER_BUTTON"
        }
      });
      fetchUsers();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Delete action failed.");
    }
  };

  return (
    <section className="content-card">
      <p className="eyebrow">Admin</p>
      <h1>Manage users</h1>
      <p className="lead">Admins can view all users, update roles, and delete accounts.</p>

      {error && <p className="error-text">{error}</p>}
      {loading && <p className="info-text">Loading users...</p>}

      {!loading && (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      value={user.role}
                      onChange={(event) => handleRoleChange(user._id, event.target.value)}
                      disabled={currentUser?.id === user._id}
                    >
                      <option value="user">user</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="danger-button"
                      onClick={() => handleDeleteUser(user._id)}
                      disabled={currentUser?.id === user._id}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ManageUsersPage;
