import { useState, useEffect } from "react";
import UserForm from "./components/UserForm";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [search, setSearch] = useState("");

  // Initial Data
  useEffect(() => {
    setUsers([
      {
        id: 1,
        name: "Mayank",
        email: "mayank@gmail.com",
        role: "Developer",
        work: "Frontend Development",
      },
      {
        id: 2,
        name: "Het",
        email: "het@gmail.com",
        role: "Designer",
        work: "UI Design",
      },
      {
        id: 3,
        name: "Akshit",
        email: "akshit@gmail.com",
        role: "Manager",
        work: "Team Management",
      },
      {
        id: 4,
        name: "Meet",
        email: "meet@gmail.com",
        role: "Tester",
        work: "QA Testing",
      },
      {
        id: 5,
        name: "Harsh",
        email: "harsh@gmail.com",
        role: "Backend Developer",
        work: "API Development",
      },
    ]);
  }, []);

  // Add User
  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  // Delete User
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // Update User
  const updateUser = (updatedUser) => {
    setUsers(
      users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setEditUser(null);
  };

  // Search
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>User Management</h1>
      <p>Create, Read, Update and Delete users using React Hooks</p>

      <UserForm
        addUser={addUser}
        editUser={editUser}
        updateUser={updateUser}
      />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <h3>Total Users: {filteredUsers.length}</h3>

      <UserTable
        users={filteredUsers}
        deleteUser={deleteUser}
        setEditUser={setEditUser}
      />
    </div>
  );
}

export default App;