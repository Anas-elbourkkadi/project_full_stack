import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://192.168.100.47:8000/api/users")
      .then(res => {
        setUsers(res.data);
      })
      .catch(err => {
        console.error(err);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Users
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {users.map(user => (
          <div
            key={user.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-5 text-center hover:scale-105"
          >

            <img
              src={user.image ? `http://localhost:8000/images/${user.image}` : "https://via.placeholder.com/150"}
              alt={user.name}
            />

            <h2 className="text-xl font-semibold mt-4">
              {user.name}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {user.email}
            </p>

            <button className="mt-4 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
              View Profile
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Profile;