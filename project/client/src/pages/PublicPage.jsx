import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const PublicPage = () => {
  const { user } = useAuth();

  return (
    <section className="hero-card">
      <p className="eyebrow">Public Page</p>
      <h1>Role-based access control with a complete audit trail</h1>
      <p className="lead">
        This page is available to guests, registered users, and admins. Use the buttons below
        to explore the protected experience.
      </p>

      <div className="card-grid">
        <article className="feature-card">
          <h2>Guests</h2>
          <p>Guests can open this page, register a new account, and log in.</p>
        </article>

        <article className="feature-card">
          <h2>Users</h2>
          <p>Logged-in users can access the protected information page.</p>
        </article>

        <article className="feature-card">
          <h2>Admins</h2>
          <p>Admins can manage users and review audit logs in a dashboard.</p>
        </article>
      </div>

      <div className="action-row">
        {!user && (
          <Link to="/register" className="primary-link">
            Create account
          </Link>
        )}
        {!user && (
          <Link to="/login" className="secondary-link">
            Login
          </Link>
        )}
        {user && (
          <Link to="/information" className="primary-link">
            Open protected page
          </Link>
        )}
      </div>
    </section>
  );
};

export default PublicPage;
