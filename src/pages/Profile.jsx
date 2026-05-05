import { useAuth } from "../context/AuthContext";
import { useBlog } from "../context/BlogContext";
import BlogCard from "../components/BlogCard";

function Profile() {
    const { user } = useAuth();
    const { getBlogsByUser } = useBlog();
    
    if (!user) {
        return <div>Please login to view profile</div>;
    }

    const userBlogs = getBlogsByUser(user.id);

    return (
        <div className="profile-container">
            <div className="user-info">
                <h1>My Profile</h1>
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
            </div>
            <div className="user-blogs">
                <h2>My Blogs</h2>
                <div className="blog-grid">
                    {userBlogs.length === 0 ? (
                        <p>You haven't written any blogs yet.</p>
                    ) : (
                        userBlogs.map((blog) => (
                            <BlogCard key={blog.id} blog={blog} />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default Profile;
