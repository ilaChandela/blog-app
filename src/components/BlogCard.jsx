import { Link } from "react-router-dom";

function BlogCard({ blog }) {
    return(
        <Link to={`/blog/${blog.id}`} className="blog-card">
            <h2>{blog.title}</h2>
            <p>{blog.content}</p>
            <p>{blog.createdAt}</p>
        </Link>
    )
}

export default BlogCard
            