import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

const NewPost = () => {
  const navigate = useNavigate();
  const { addPost } = useOutletContext();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    author: "",
    image: "",
    excerpt: "",
    content: ""
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const post = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, value.trim()])
    );
    const nextErrors = {};

    if (post.title.length < 5) nextErrors.title = "Title must have at least 5 characters.";
    if (!post.category) nextErrors.category = "Please choose a category.";
    if (post.author.length < 2) nextErrors.author = "Name must have at least 2 characters.";
    if (post.excerpt.length < 20) nextErrors.excerpt = "Description must have at least 20 characters.";
    if (post.content.length < 40) nextErrors.content = "Blog content must have at least 40 characters.";

    if (post.image) {
      try {
        const imageUrl = new URL(post.image);
        if (!["http:", "https:"].includes(imageUrl.protocol)) {
          nextErrors.image = "Image URL must start with http:// or https://.";
        }
      } catch {
        nextErrors.image = "Enter a valid image URL, or leave this blank.";
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    addPost({
      ...post,
      image: post.image || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
      id: Date.now().toString(),
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    });
    navigate("/posts");
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>Create a blog post</h1>
        <p>Fill in the details below to share your story.</p>
      </header>

      <form className="form-container" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="title">Title</label>
          <input id="title" name="title" value={formData.title} onChange={handleChange} maxLength={100} />
          {errors.title && <p className="field-error">{errors.title}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select a category</option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Career">Career</option>
            <option value="Other">Other</option>
          </select>
          {errors.category && <p className="field-error">{errors.category}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="author">Author</label>
          <input id="author" name="author" value={formData.author} onChange={handleChange} maxLength={60} />
          {errors.author && <p className="field-error">{errors.author}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="image">Image URL (optional)</label>
          <input id="image" name="image" value={formData.image} onChange={handleChange} placeholder="https://example.com/image.jpg" />
          {errors.image && <p className="field-error">{errors.image}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="excerpt">Short description</label>
          <textarea id="excerpt" name="excerpt" value={formData.excerpt} onChange={handleChange} rows="3" maxLength={240} />
          {errors.excerpt && <p className="field-error">{errors.excerpt}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="content">Blog content</label>
          <textarea id="content" name="content" value={formData.content} onChange={handleChange} rows="8" maxLength={12000} />
          {errors.content && <p className="field-error">{errors.content}</p>}
        </div>

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={() => navigate("/posts")}>Cancel</button>
          <button type="submit" className="primary-button">Publish post</button>
        </div>
      </form>
    </div>
  );
};

export default NewPost;
