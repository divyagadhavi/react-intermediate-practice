import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers, deleteUser } from "../redux/userSlice";
import "./Users.css";

function Users() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    if (users.length === 0) {
      dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  if (loading) return <p className="status">Loading users...</p>;
  if (error) return <p className="status error">{error}</p>;

  return (
    <div className="users-container">
      <h1>User List</h1>
      <div className="user-cards">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Address:</b> {user.address?.city}</p>
            <button onClick={() => dispatch(deleteUser(user.id))}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;
