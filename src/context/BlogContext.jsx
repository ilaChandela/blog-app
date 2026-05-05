import { createContext, useContext, useState, useEffect } from "react";

const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
    const [blogs, setBlogs] = useState(() => {
        const savedBlogs = localStorage.getItem("blogs");
        return savedBlogs ? JSON.parse(savedBlogs) : [];
    });

    useEffect(() => {
        localStorage.setItem("blogs", JSON.stringify(blogs));
    }, [blogs]);

    const addBlog = (blog) => {
        const newBlog = { 
            ...blog, 
            id: Date.now(), 
            createdAt: new Date().toLocaleString(),
            updatedAt: new Date().toLocaleString()
        };
        setBlogs((prevBlogs) => [...prevBlogs, newBlog]);
    };

    const deleteBlog = (id) => {
        setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.id !== id));
    };

    const updateBlog = (id, updatedBlog) => {
        setBlogs((prevBlogs) =>
            prevBlogs.map((blog) =>
                blog.id === id 
                    ? { ...blog, ...updatedBlog, updatedAt: new Date().toLocaleString() } 
                    : blog
            )
        );
    };

    const getBlogsByUser = (userId) => {
        return blogs.filter((blog) => blog.userId === userId);
    };

    const getBlogById = (id) => {
        return blogs.find((blog) => blog.id === Number(id) || blog.id === id);
    };

    return (
        <BlogContext.Provider value={{ blogs, addBlog, deleteBlog, updateBlog, getBlogsByUser, getBlogById }}>
            {children}
        </BlogContext.Provider>
    );
};

export const useBlog = () => {
    return useContext(BlogContext);
};

export default BlogProvider;