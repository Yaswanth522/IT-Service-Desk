import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Headset, LogOut, Search } from "lucide-react";
import { useSearch } from "../context/SearchContext";
import { useAuth } from "../context/AuthContext";
import { initialsFromName } from "../utils/name";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { openSearch } = useSearch();

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openSearch]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="brand">
          <span className="brand__mark"><Headset size={18} /></span>
          IT Service Desk
        </Link>

        <nav className="nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/tickets">My Tickets</NavLink>
          <NavLink to="/kb">Knowledge Base</NavLink>
        </nav>

        <button className="header-search" onClick={() => openSearch()}>
          <Search size={16} /> <span>Search</span> <kbd>⌘K</kbd>
        </button>

        {user && (
          <div className="user">
            <span className="user__avatar">{initialsFromName(user.name)}</span>
            <span className="user__name">{user.name}</span>
            <button className="icon-btn" onClick={handleLogout} aria-label="Log out" title="Log out">
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
