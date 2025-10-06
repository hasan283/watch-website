import "./BlogDetails.css";

const BlogsDetails = ({ blog }) => {
  const { tag, name, date, description } = blog;
  return (
    <div className="blog-details">
      <div className="post-details">
        <div className="tag-name">{tag}</div>
        <div className="date">{date}</div>
      </div>
      <div className="name">{name}</div>
      <div className="description">{description}</div>
      <div className="button-container">
        <button class="read-btn">
          <span>Read More</span> <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default BlogsDetails;
