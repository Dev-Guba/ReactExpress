import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Dashboard.jsx";
import CreateUserPage from "./pages/CreateUserPage.jsx"
import UpdateUserPage from "./pages/UpdateUserPage.jsx";


function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 h-screen fixed">
        <h2 className="text-2xl font-bold mb-8">User Management</h2>
        <Link
          to="/create"
          className="w-full block p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition mb-4 text-center"
        >
          Create User
        </Link>
        <Link
          to="/"
          className="w-full block p-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-center"
        >
          Dashboard
        </Link>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateUserPage />} />
          <Route path="/update/:id" element={ <UpdateUserPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;