import { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";
import { useNavigate } from "react-router-dom";
import { sortByField } from "../utils/sortUtils";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("name");
  const [order, setOrder] = useState("asc");

  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers().then((res) => setUsers(res.data));
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = sortByField(filteredUsers, sortField, order);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-blue-600">
        User Dashboard
      </h2>

      <SearchBar search={search} setSearch={setSearch} />

      {/* Sorting Buttons */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <button
          onClick={() => setSortField("name")}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Sort by Name
        </button>

        <button
          onClick={() => setSortField("company")}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Sort by Company
        </button>

        <button
          onClick={() => setOrder(order === "asc" ? "desc" : "asc")}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800"
        >
          Order: {order}
        </button>
      </div>

      <UserTable
        users={sortedUsers}
        onRowClick={(id) => navigate(`/user/${id}`)}
      />
    </div>
  );
};

export default Dashboard;