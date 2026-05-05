import { Link } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import BlogCard from "../components/BlogCard";

function Home() {
  const { blogs } = useBlog();
  return (
    <div>
      <div>
        <h1>Home</h1>
        <p>Welcome to the blog app</p>
      </div>
      <div className="blog-grid">
        {blogs.length === 0 ? (
          <div>
          <p>No blogs found</p>
          <Link to="/add-blog">get started</Link>
          </div>
        ) : (
          blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;
