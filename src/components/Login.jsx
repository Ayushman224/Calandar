export default function Login({ darkMode, email, setEmail, password, setPassword, handleLogin }) {
  return (
    <div className={`login-page ${darkMode ? "dark" : "day-mode"}`}>
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
