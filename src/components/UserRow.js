const UserRow = ({ user, onClick }) => {
  return (
    <tr
      onClick={onClick}
      className="hover:bg-gray-100 cursor-pointer transition"
    >
      <td className="p-3">{user.name}</td>
      <td className="p-3">{user.email}</td>
      <td className="p-3">{user.phone}</td>
      <td className="p-3">{user.company.name}</td>
    </tr>
  );
};

export default UserRow;