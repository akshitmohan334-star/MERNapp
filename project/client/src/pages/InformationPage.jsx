import useAuth from "../hooks/useAuth.js";

const InformationPage = () => {
  const { user } = useAuth();

  return (
    <section className="content-card">
      <p className="eyebrow">Protected Information</p>
      <h1>Private content for authenticated users</h1>
      <p className="lead">
        Only logged-in users and admins can see this page. Your current role is{" "}
        <strong>{user?.role}</strong>.
      </p>

      <div className="card-grid">
        <article className="feature-card">
          <h2>Account</h2>
          <p>Name: {user?.name}</p>
          <p>Email: {user?.email}</p>
        </article>

        <article className="feature-card">
          <h2>Security</h2>
          <p>JWT authentication protects this route on both the frontend and backend.</p>
        </article>

        <article className="feature-card">
          <h2>Audit Trail</h2>
          <p>Every API request is stored in MongoDB for traceability and admin review.</p>
        </article>
      </div>
    </section>
  );
};

export default InformationPage;
