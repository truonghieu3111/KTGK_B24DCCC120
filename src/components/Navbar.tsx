import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
            B
          </div>
          <span className="font-semibold text-lg">Blog Manager</span>
        </div>
        <div className="flex items-center gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-2 rounded ${
                isActive ? "bg-white text-blue-600" : "hover:bg-white/10"
              }`
            }
          >
            Trang chủ
          </NavLink>
          <NavLink
            to="/posts/create"
            className={({ isActive }) =>
              `px-3 py-2 rounded ${
                isActive ? "bg-white text-blue-600" : "hover:bg-white/10"
              }`
            }
          >
            Viết bài mới
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

