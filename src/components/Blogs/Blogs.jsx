import { useEffect, useState } from "react";
import "./Blogs.css";
import BlogsDetails from "../BlogDetails/BlogsDetails";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("products.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);
  return (
    <div className="blogs-section">
      <div className="myContainer">
        <div className="section-title">our blog</div>
        <div className="blogs-container">
          {blogs.map((blog) => (
            <BlogsDetails key={blog.id} blog={blog}></BlogsDetails>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
