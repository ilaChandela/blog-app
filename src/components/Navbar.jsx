import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
const { user, logout} = useAuth();
const navigate = useNavigate();

const handleLogout = () => {
    logout();
    navigate("/");
};

    return(
        <nav>
            <div className="logo">
                <Link to="/"><h1>Blog App</h1></Link>
            </div>
            <div className="nav-links">
                <Link to="/">Home</Link>
                {user ? (
                    <>
                    <Link to="/add-blog">Add Blog</Link>
                    <Link to="/my-profile">{user.username}</Link>
                    <button onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar
