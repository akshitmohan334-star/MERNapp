import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <section className="content-card">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lead">The page you are looking for does not exist.</p>
      <Link to="/" className="primary-link">
        Go back home
      </Link>
    </section>
  );
};

export default NotFoundPage;
