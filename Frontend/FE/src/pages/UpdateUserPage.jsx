import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/API" // your API file
import "../../src/index.css";

export default function UpdateUserPage() {
  const { id } = useParams(); // get user ID from URL
  const navigate = useNavigate();

  const [user, setUser] = useState(null); // initially null
  const [message, setMessage] = useState("");

  // Fetch the user from backend
  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await API.GetUsersAPI(); // fetch all users
        const foundUser = res.data.find(u => u.id === Number(id));
        if (foundUser) setUser(foundUser);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    }
    fetchUser();
  }, [id]);

  const handleUpdate = async () => {
    if (!user) return;
    try {
      await API.UpdateUserAPI(user.id, {
        firstname: user.firstname,
        lastname: user.lastname,
        age: Number(user.age),
        contactno: user.contactno,
        email: user.email,
      });
      setMessage("User updated successfully!");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      console.error(err);
      setMessage("Failed to update user.");
    }
  };

  if (!user) return <p>Loading user data...</p>;

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Update User</h2>
      {message && <p className="mb-4 text-green-600">{message}</p>}

      <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-700 mb-1">ID</label>
          <input type="text" value={user.id} disabled className="w-full border border-gray-300 px-3 py-2 rounded bg-gray-100" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">First Name</label>
          <input type="text" value={user.firstname} onChange={e => setUser({...user, firstname: e.target.value})} className="w-full border border-gray-300 px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Last Name</label>
          <input type="text" value={user.lastname} onChange={e => setUser({...user, lastname: e.target.value})} className="w-full border border-gray-300 px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Age</label>
          <input type="number" value={user.age} onChange={e => setUser({...user, age: e.target.value})} className="w-full border border-gray-300 px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Contact Number</label>
          <input type="text" value={user.contactno} onChange={e => setUser({...user, contactno: e.target.value})} className="w-full border border-gray-300 px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input type="email" value={user.email} onChange={e => setUser({...user, email: e.target.value})} className="w-full border border-gray-300 px-3 py-2 rounded" />
        </div>

        <button type="button" onClick={handleUpdate} className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
          Update User
        </button>
      </form>
    </div>
  );
}
