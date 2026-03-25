import UserRow from "./UserRow";

const UserTable = ({ users, onRowClick }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border rounded-lg shadow-md overflow-hidden">
        <thead className="bg-blue-500 text-white">
          <tr>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Phone</th>
            <th className="p-3 text-left">Company</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              onClick={() => onRowClick(user.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;