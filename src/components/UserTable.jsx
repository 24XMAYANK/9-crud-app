import UserRow from "./UserRow";

function UserTable({ users, deleteUser, setEditUser }) {
  return (
    <>
      <h2>User List</h2>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Assigned Work</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <UserRow
              key={user.id}
              index={index}
              user={user}
              deleteUser={deleteUser}
              setEditUser={setEditUser}
            />
          ))}
        </tbody>
      </table>
    </>
  );
}

export default UserTable;