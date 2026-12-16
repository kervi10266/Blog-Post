import { Link, useParams, useOutletContext } from "react-router-dom";

const PostDetail = () => {
  const { id } = useParams();
  const { posts } = useOutletContext();
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return (
      <div className="page-container">
        <h1>Blog post not found</h1>
        <Link to="/posts" className="text-link">Back to blogs</Link>
      </div>
    );
  }

  return (
    <article className="article-container">
      <Link to="/posts" className="text-link">← Back to blogs</Link>
      <p className="post-category article-category">{post.category}</p>
      <h1>{post.title}</h1>
      <p className="post-meta">By {post.author} · {post.date}</p>
      <img className="article-image" src={post.image} alt={post.title} />
      <div className="article-content">
        {post.content.split(/\n+/).filter(Boolean).map((paragraph, index) => (
          <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
};

export default PostDetail;
