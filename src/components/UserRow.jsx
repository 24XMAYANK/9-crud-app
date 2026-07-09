import Button from "./Button";

function UserRow({ user, index, deleteUser, setEditUser }) {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{user.name}</td>
      <td>{user.email}</td>
      <td>{user.role}</td>
      <td>{user.work}</td>

      <td>
        <Button
          text="Edit"
          onClick={() => setEditUser(user)}
        />

        <Button
          text="Delete"
          onClick={() => deleteUser(user.id)}
        />
      </td>
    </tr>
  );
}

export default UserRow;