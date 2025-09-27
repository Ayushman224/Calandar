export default function Navbar({ user, handleLogout, darkMode, setDarkMode }) {
  return (
    <div className="navbar">
      <span>{user}</span>
      <div>
        <button onClick={handleLogout}>Logout</button>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Day Mode" : "Night Mode"}
        </button>
      </div>
    </div>
  );
}
