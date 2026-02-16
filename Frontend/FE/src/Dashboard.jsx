import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../src/services/API"

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users from backend
  useEffect(() => {
    API.GetUsersAPI()
      .then((res) => {
        setUsers(res.data); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
  <h1 className="text-3xl font-bold mb-6">Users</h1>

  <div className="overflow-x-auto bg-white rounded shadow">
    <table className="min-w-full border-collapse">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-6 py-3 text-left border-b font-semibold">Name</th>
          <th className="px-6 py-3 text-left border-b font-semibold">Age</th>
          <th className="px-6 py-3 text-left border-b font-semibold">Email</th>
          <th className="px-6 py-3 text-center border-b font-semibold">
            Actions
          </th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id} className="hover:bg-gray-50">
            <td className="px-6 py-4 border-b">
              {user.firstname} {user.lastname}
            </td>

            <td className="px-6 py-4 border-b">{user.age}</td>

            <td className="px-6 py-4 border-b">{user.email}</td>

            <td className="px-6 py-4 border-b">
              <div className="flex justify-center gap-2">
                <Link
                  to={`/update/${user.id}`}
                  className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600 transition"
                >
                  Update
                </Link>

                <button
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

  );

  // Optional: delete user function
  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this user?")) {
      API.DeleteUserAPI(id)
        .then(() => {
          setUsers(users.filter((u) => u.id !== id)); // remove from state
        })
        .catch((err) => console.error("Delete user error:", err));
    }
  }
}

export default Dashboard;