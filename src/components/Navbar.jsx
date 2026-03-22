import { Link, NavLink } from "react-router-dom";
import { Sparkles, Info, Home } from "lucide-react";

const Navbar = () => {
  const navLinkStyles = ({ isActive }) =>
    `flex items-center gap-1.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "text-blue-400"
        : "text-zinc-400 hover:text-zinc-100 hover:translate-y-[-1px]"
    }`;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/20 blur-lg rounded-full group-hover:bg-blue-500/40 transition-all" />
              <div className="relative bg-linear-to-br from-blue-600 to-blue-700 p-2 rounded-xl shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform duration-200">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-100">
              Conquest
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <NavLink to="/" className={navLinkStyles}>
              <Home className="w-4 h-4" />
              <span>Home</span>
            </NavLink>

            <NavLink to="/about" className={navLinkStyles}>
              <Info className="w-4 h-4" />
              <span>About</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
