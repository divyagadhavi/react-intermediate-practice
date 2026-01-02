import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../redux/userSlice";
import "./Users.css";

function AddUser() {
  const [form, setForm] = useState({ name: "", email: "", city: "" });
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const newUser = {
      name: form.name,
      email: form.email,
      address: { city: form.city },
    };

    dispatch(addUser(newUser));
    setForm({ name: "", email: "", city: "" });
  };

  return (
    <div className="users-container">
      <h1>Add User</h1>
      <form onSubmit={handleSubmit} className="user-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddUser;
