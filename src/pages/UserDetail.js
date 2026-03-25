import { useEffect, useState } from "react";
import { fetchUserById } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUserById(id).then((res) => setUser(res.data));
  }, [id]);

  if (!user)
    return <p className="p-6 text-center text-gray-500">Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button
        onClick={() => navigate("/")}
        className="mb-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        ⬅ Back
      </button>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4 text-blue-600">
          {user.name}
        </h2>

        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Website:</b> {user.website}</p>
        <p><b>Company:</b> {user.company.name}</p>
        <p>
          <b>Address:</b> {user.address.street}, {user.address.city}
        </p>
      </div>
    </div>
  );
};

export default UserDetail;