import { useParams, useNavigate } from "react-router-dom";
import { useBlog } from "../context/BlogContext";
import { useAuth } from "../context/AuthContext";

function BlogDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getBlogById, deleteBlog } = useBlog();
    const { user } = useAuth();
    const blog = getBlogById(id);

    if (!blog) {
        return <div>Blog not found</div>;
    }

    const handleDelete = () => {
        deleteBlog(blog.id);
        navigate("/");
    };

    return (
        <div className="blog-detail">
            <h1>{blog.title}</h1>
            <div className="blog-meta">
                <span>By {blog.author}</span> | <span>{blog.createdAt}</span>
            </div>
            <div className="blog-content">
                <p>{blog.content}</p>
            </div>
            {user && user.id === blog.userId && (
                <div className="blog-actions">
                    <button onClick={() => navigate(`/edit-blog/${blog.id}`)}>Edit</button>
                    <button onClick={handleDelete}>Delete</button>
                </div>
            ) }
            <button onClick={() => navigate("/")}>Back to Home</button>
        </div>
    );
}

export default BlogDetail;