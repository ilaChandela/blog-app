import { useState, useEffect } from "react";
import { useBlog } from "../context/BlogContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";

function AddBlog() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addBlog, updateBlog, getBlogById } = useBlog();
    const { user } = useAuth();
    
    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });

    useEffect(() => {
        if (id) {
            const blog = getBlogById(id);
            if (blog) {
                if (blog.userId !== user.id) {
                    alert("You are not authorized to edit this blog");
                    navigate("/");
                } else {
                    setFormData({ title: blog.title, content: blog.content });
                }
            }
        }
    }, [id, getBlogById, user.id, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (id) {
            updateBlog(Number(id), formData);
            alert("Blog updated successfully");
        } else {
            addBlog({ ...formData, userId: user.id, author: user.username });
            alert("Blog added successfully");
        }
        navigate("/");
    };

    return (
        <div className="form-container">
            <h2>{id ? "Edit Blog" : "Add New Blog"}</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title</label>
                    <input 
                        type="text" 
                        value={formData.title} 
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })} 
                        required 
                    />
                </div>
                <div>
                    <label>Content</label>
                    <textarea 
                        value={formData.content} 
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })} 
                        required 
                        rows="10"
                    />
                </div>
                <button type="submit">{id ? "Update Blog" : "Publish Blog"}</button>
                <button type="button" onClick={() => navigate(-1)}>Cancel</button>
            </form>
        </div>
    );
}

export default AddBlog;
