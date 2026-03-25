import React, { useEffect, useState } from "react";
import { fetchUsers } from "../services/api";
import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import UserTable from "../components/UserTable";
import { sortByField } from "../utils/sortUtils";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("name");
  const [order, setOrder] = useState("asc");

  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers()
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredUsers = (users || []).filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = sortByField(filteredUsers, sortField, order);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">User Dashboard</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <UserTable
        users={sortedUsers}
        onRowClick={(id) => navigate(`/user/${id}`)}
      />
    </div>
  );
};

export default Dashboard;