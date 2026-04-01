import { useEffect, useState } from "react";

export default function AdminPage() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem("ownerToken") || "");
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [loginError, setLoginError] = useState("");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    const run = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/inquiries`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (res.status === 401) {
          localStorage.removeItem("ownerToken");
          setToken("");
          throw new Error("Unauthorized");
        }
        if (!res.ok) throw new Error("Failed");
        const data = await res.json();
        setInquiries(data.inquiries || []);
      } catch {
        setError("Could not load inquiries. Ensure backend is running and owner login is valid.");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [token]);

  const onLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials)
      });
      const data = await res.json();
      if (!res.ok || !data.token) throw new Error("Failed");
      localStorage.setItem("ownerToken", data.token);
      setToken(data.token);
      setLoading(true);
    } catch {
      setLoginError("Invalid owner credentials.");
    }
  };

  const onLogout = () => {
    localStorage.removeItem("ownerToken");
    setToken("");
    setInquiries([]);
  };

  if (!token) {
    return (
      <main className="section">
        <div className="container admin-auth-wrap">
          <h1 className="admin-title">Owner Login</h1>
          <form className="contact-form admin-auth-form" onSubmit={onLogin}>
            <label>
              Username
              <input
                name="username"
                value={credentials.username}
                onChange={(e) => setCredentials((s) => ({ ...s, username: e.target.value }))}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={(e) => setCredentials((s) => ({ ...s, password: e.target.value }))}
                required
              />
            </label>
            <button type="submit" className="btn primary">Login as Owner</button>
            {loginError ? <p className="status">{loginError}</p> : null}
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <div className="container">
        <div className="admin-head">
          <h1 className="admin-title">Owner Admin - Inquiries</h1>
          <button className="btn ghost" onClick={onLogout}>Logout</button>
        </div>
        {loading ? <p>Loading inquiries...</p> : null}
        {error ? <p className="status">{error}</p> : null}
        {!loading && !error ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Requirement</th>
                  <th>Message</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.length === 0 ? (
                  <tr>
                    <td colSpan="6">No inquiries yet.</td>
                  </tr>
                ) : (
                  inquiries.map((item) => (
                    <tr key={item._id}>
                      <td>{item.fullName}</td>
                      <td>{item.mobile}</td>
                      <td>{item.email || "-"}</td>
                      <td>{item.requirement || "-"}</td>
                      <td>{item.message || "-"}</td>
                      <td>{new Date(item.createdAt).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </main>
  );
}
