/* eslint-disable react/prop-types */
import { NavLink } from "react-router-dom";

// eslint-disable-next-line react/prop-types
const Navbar = ({ cartAllProduct }) => {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-2xl border-b border-blue-700/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo Section */}
          <div className="flex items-center gap-3 group">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <span className="hidden sm:inline text-xl md:text-2xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ShopHub
            </span>
          </div>

          {/* Navigation Links */}
          <ul className="hidden md:flex items-center gap-2 m-0 p-0">
            <li className="list-none">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg"
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`
                }
              >
                <span className="text-lg">🏠</span>
                HOME
              </NavLink>
            </li>
            <li className="list-none">
              <a
                href="#about"
                className="px-4 py-2 rounded-lg font-bold text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
              >
                <span className="text-lg">ℹ️</span>
                ABOUT
              </a>
            </li>
            <li className="list-none">
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg font-bold text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
              >
                <span className="text-lg">📞</span>
                CONTACT
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Cart Icon */}
          <div className="relative ml-4">
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `relative inline-flex items-center justify-center p-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                }`
              }
            >
              <svg
                className="w-6 h-6 md:w-7 md:h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>

              {/* Cart Badge */}
              {cartAllProduct?.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse">
                  {cartAllProduct.length > 99 ? "99+" : cartAllProduct.length}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>

      {/* Bottom Border Gradient */}
      <div className="h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Active link indicator */
        a.active {
          position: relative;
        }

        a.active::after {
          content: '';
          position: absolute;
          bottom: -1px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, #06b6d4);
          border-radius: 2px;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
