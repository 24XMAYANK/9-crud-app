import { useState, useEffect } from "react";
import Button from "./Button";
import Input from "./Input";

function UserForm({ addUser, editUser, updateUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [work, setWork] = useState("");

  useEffect(() => {
    if (editUser) {
      setName(editUser.name);
      setEmail(editUser.email);
      setRole(editUser.role);
      setWork(editUser.work);
    }
  }, [editUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !role || !work) {
      alert("Please fill all fields");
      return;
    }

    const userData = {
      id: editUser ? editUser.id : Date.now(),
      name,
      email,
      role,
      work,
    };

    if (editUser) {
      updateUser(userData);
    } else {
      addUser(userData);
    }

    setName("");
    setEmail("");
    setRole("");
    setWork("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New User</h2>

      <Input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <select value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option>Developer</option>
        <option>Designer</option>
        <option>Manager</option>
        <option>Tester</option>
        <option>Backend Developer</option>
      </select>

      <Input
        placeholder="Assigned Work"
        value={work}
        onChange={(e) => setWork(e.target.value)}
      />

      <Button
        type="submit"
        text={editUser ? "Update User" : "Add User"}
      />
    </form>
  );
}

export default UserForm;