import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="page-container">
    <h1>404 - Page not found</h1>
    <p>The page you requested does not exist.</p>
    <Link to="/" className="text-link">Go to home</Link>
  </div>
);

export default NotFound;
