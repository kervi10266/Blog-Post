import { Link, useOutletContext } from "react-router-dom";

const Home = () => {
  const { posts } = useOutletContext();
  const featuredPosts = posts.slice(0, 3);

  return (
    <div className="page-container">
      <section className="home-hero">
        <p className="post-category">Welcome to BlogSpace</p>
        <h1>Ideas, stories and inspiration.</h1>
        <p>Read and share stories about technology, design, and everyday life.</p>
        <Link to="/posts" className="primary-link">Browse blogs</Link>
      </section>

      <section>
        <div className="section-heading">
          <h2>Featured blogs</h2>
          <Link to="/posts" className="text-link">View all posts</Link>
        </div>

        {featuredPosts.length > 0 ? (
          <div className="post-grid">
            {featuredPosts.map((post) => (
              <article key={post.id} className="post-card">
                <Link to={`/posts/${post.id}`}>
                  <img className="post-card-image" src={post.image} alt={post.title} />
                </Link>
                <div className="post-card-content">
                  <p className="post-category">{post.category}</p>
                  <Link to={`/posts/${post.id}`} className="post-card-title">
                    {post.title}
                  </Link>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <p className="post-meta">{post.author} · {post.date}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty-message">
            No blogs yet. <Link to="/new-post" className="text-link">Create the first post.</Link>
          </p>
        )}
      </section>
    </div>
  );
};

export default Home;
