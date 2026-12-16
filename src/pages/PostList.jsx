import { Link, useOutletContext } from "react-router-dom";

const PostList = () => {
  const { posts, deletePost } = useOutletContext();

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>All blog posts</h1>
        <p>Browse the latest stories from BlogSpace.</p>
      </header>

      {posts.length > 0 ? (
        <div className="post-grid">
          {posts.map((post) => (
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
                <div className="post-actions">
                  <Link to={`/posts/${post.id}`} className="text-link">Read more</Link>
                  <button
                    type="button"
                    className="text-button"
                    aria-label={`Delete ${post.title}`}
                    onClick={() => {
                      if (window.confirm(`Delete "${post.title}"?`)) {
                        deletePost(post.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-message">
          No blog posts yet. <Link to="/new-post" className="text-link">Create the first post.</Link>
        </p>
      )}
    </div>
  );
};

export default PostList;
