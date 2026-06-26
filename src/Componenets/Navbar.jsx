import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-white bg-indigo-600 px-4 py-2 rounded-full"
      : "text-gray-200 hover:text-white transition";

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/10">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

       <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-400">
         Student Portal
        </h1>

        <div className="flex gap-4 items-center">
          <NavLink to="/contact" className={linkStyle}>
            Contact
          </NavLink>

          <NavLink to="/feedback" className={linkStyle}>
            Feedback
          </NavLink>

          <NavLink
            to="/signup"
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-full transition"
          >
            Sign Up
          </NavLink>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;