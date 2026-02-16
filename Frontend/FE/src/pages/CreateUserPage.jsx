import API from "../services/API";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateUserPage() {
  const navigate = useNavigate();
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [contactno, setContactno] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numericAge = Number(age);

    if (isNaN(numericAge) || numericAge <= 0) {
      setMessage("Please enter a valid age.");
      return; // stop submission
    }

    const data = { 
    firstname: firstname.trim(),
    lastname: lastname.trim(),
    age: numericAge,
    contactno: contactno.trim(),
    email: email.trim()
  };


    try {
      await API.CreateUserAPI(data);
      setMessage("User created successfully!");
      console.log(data);

      // Clear form
      setFirstName("");
      setLastName("");
      setAge("");
      setContactno("");
      setEmail("");

      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      console.error("CreateUser error:", err);
      setMessage("Failed to create user.");
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create User</h2>
      {message && <p className="mb-4 text-green-600">{message}</p>}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* First Name */}
        <div>
          <label className="block font-semibold mb-1">First Name</label>
          <input
            type="text"
            value={firstname}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block font-semibold mb-1">Last Name</label>
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        {/* Age */}
        <div>
          <label className="block font-semibold mb-1">Age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        {/* Contact Number */}
        <div>
          <label className="block font-semibold mb-1">Contact Number</label>
          <input
            type="text"
            value={contactno}
            onChange={(e) => setContactno(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition mt-2"
        >
          Create User
        </button>
      </form>
    </div>
  );
}

export default CreateUserPage;
