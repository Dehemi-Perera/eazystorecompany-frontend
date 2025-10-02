import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingBasket,
  faTags,
  faSun,
  faMoon,
  faAngleDown,
  faHome,
  faInfoCircle,
  faEnvelope,
  faUser,
  faSignInAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../store/cart-context";
import { useAuth } from "../store/auth-context";
import { toast } from "react-toastify";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const [isAdminMenuOpen, setAdminMenuOpen] = useState(false);
  const location = useLocation();
  const userMenuRef = useRef();
  const navigate = useNavigate();

  const toggleAdminMenu = () => setAdminMenuOpen((prev) => !prev);
  const toggleUserMenu = () => setUserMenuOpen((prev) => !prev);

  const { totalQuantity } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const isAdmin = user?.roles?.includes("ROLE_ADMIN");
  
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    setAdminMenuOpen(false);
    setUserMenuOpen(false);
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
        setAdminMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
  }, [theme, location.pathname]);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    });
  };

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    toast.success("Logged out successfully!");
    navigate("/home");
  };

  const navLinkClass =
    "flex items-center gap-4 w-full px-6 py-4 text-lg font-primary font-semibold text-white hover:bg-primary hover:border-l-4 hover:border-lighter transition-all duration-200";

  const activeNavLinkClass =
    "flex items-center gap-4 w-full px-6 py-4 text-lg font-primary font-semibold bg-primary text-white border-l-4 border-lighter";

  const dropdownLinkClass =
    "block w-full text-left px-6 py-3 text-base font-primary font-semibold text-gray-300 hover:bg-primary hover:text-white transition-colors duration-200";

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-black border-r-2 border-primary shadow-xl shadow-primary/20 z-30 flex flex-col">
      {/* Logo/Brand */}
      <Link 
        to="/" 
        className="flex items-center justify-center gap-3 px-6 py-6 border-b-2 border-primary bg-gradient-to-r from-black to-gray-900"
      >
        <FontAwesomeIcon icon={faTags} className="h-8 w-8 text-primary" />
        <span className="font-bold text-2xl text-primary font-primary">Eazy Store</span>
      </Link>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          <li>
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? activeNavLinkClass : navLinkClass
              }
            >
              <FontAwesomeIcon icon={faHome} className="w-5 h-5" />
              <span>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? activeNavLinkClass : navLinkClass
              }
            >
              <FontAwesomeIcon icon={faInfoCircle} className="w-5 h-5" />
              <span>About</span>
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? activeNavLinkClass : navLinkClass
              }
            >
              <FontAwesomeIcon icon={faEnvelope} className="w-5 h-5" />
              <span>Contact</span>
            </NavLink>
          </li>
          
          {/* User Menu */}
          <li>
            {isAuthenticated ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={toggleUserMenu}
                  className={navLinkClass}
                >
                  <FontAwesomeIcon icon={faUser} className="w-5 h-5" />
                  <span>
                    {`Hello ${
                      user.name.length > 10
                        ? `${user.name.slice(0, 10)}...`
                        : user.name
                    }`}
                  </span>
                  <FontAwesomeIcon
                    icon={faAngleDown}
                    className="w-4 h-4 ml-auto"
                  />
                </button>
                {isUserMenuOpen && (
                  <div className="bg-gray-900 border-l-4 border-primary">
                    <ul>
                      <li>
                        <Link to="/profile" className={dropdownLinkClass}>
                          Profile
                        </Link>
                      </li>
                      <li>
                        <Link to="/orders" className={dropdownLinkClass}>
                          Orders
                        </Link>
                      </li>
                      {isAdmin && (
                        <li>
                          <button
                            onClick={toggleAdminMenu}
                            className={`${dropdownLinkClass} flex items-center justify-between`}
                          >
                            <span>Admin</span>
                            <FontAwesomeIcon icon={faAngleDown} className="w-4 h-4" />
                          </button>
                          {isAdminMenuOpen && (
                            <ul className="bg-gray-800">
                              <li>
                                <Link
                                  to="/admin/orders"
                                  className={dropdownLinkClass}
                                >
                                  Orders
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to="/admin/messages"
                                  className={dropdownLinkClass}
                                >
                                  Messages
                                </Link>
                              </li>
                            </ul>
                          )}
                        </li>
                      )}
                      <li>
                        <Link
                          to="/home"
                          onClick={handleLogout}
                          className={dropdownLinkClass}
                        >
                          Logout
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? activeNavLinkClass : navLinkClass
                }
              >
                <FontAwesomeIcon icon={faSignInAlt} className="w-5 h-5" />
                <span>Login</span>
              </NavLink>
            )}
          </li>

          {/* Cart Link */}
          <li>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? activeNavLinkClass : navLinkClass
              }
            >
              <div className="relative">
                <FontAwesomeIcon icon={faShoppingBasket} className="w-5 h-5" />
                <div className="absolute -top-2 -right-3 text-xs bg-primary text-white font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalQuantity}
                </div>
              </div>
              <span>Cart</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Theme Toggle at Bottom */}
      <div className="border-t-2 border-primary p-4">
        <button
          className="flex items-center justify-center gap-3 w-full px-4 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-lighter transition-colors duration-200"
          aria-label="Toggle theme"
          onClick={toggleTheme}
        >
          <FontAwesomeIcon
            icon={theme === "dark" ? faMoon : faSun}
            className="w-5 h-5"
          />
          <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
        </button>
      </div>
    </aside>
  );
}