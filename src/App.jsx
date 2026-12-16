
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import PostsLayout from "./layouts/PostsLayout";
import Home from "./pages/Home";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import NotFound from "./pages/NotFound";

import initialPosts from "./data/posts";

const App = () => {
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("blogPosts");
    if (!savedPosts) return initialPosts;

    try {
      const parsedPosts = JSON.parse(savedPosts);
      return Array.isArray(parsedPosts) ? parsedPosts : initialPosts;
    } catch {
      return initialPosts;
    }
  });

  useEffect(() => {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (newPost) => {
    setPosts((prevPosts) => [newPost, ...prevPosts]);
  };

  const deletePost = (id) => {
    setPosts((prevPosts) =>
      prevPosts.filter((post) => post.id !== id)
    );
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <PostsLayout
            posts={posts}
            addPost={addPost}
            deletePost={deletePost}
          />
        }
      >
        <Route index element={<Home />} />
        <Route path="posts" element={<PostList />} />
        <Route path="posts/:id" element={<PostDetail />} />
        <Route path="new-post" element={<NewPost />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
