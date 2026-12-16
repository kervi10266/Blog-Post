import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const PostsLayout = ({ posts, addPost, deletePost }) => (
  <div className="app-layout">
    <Navbar />
    <main className="main-content">
      <Outlet context={{ posts, addPost, deletePost }} />
    </main>
    <footer className="site-footer">
      <Link to="/" className="brand">BlogSpace</Link>
      <p>© {new Date().getFullYear()} BlogSpace</p>
    </footer>
  </div>
);

export default PostsLayout;
