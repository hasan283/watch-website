import React from "react";
import Blogs from "../../components/Blogs/Blogs";
import BlogBanner from "../../components/BlogPage/BlogBanner/BlogBanner";
import SpecialProducts from "../../components/SpecialProducts/SpecialProducts/SpecialProducts";
import Brands from "../../components/Brands/Brands";
import SectionBanner from "../../components/SectionBanner/SectionBanner";
import Contact from "../../components/Contact/Contact";

const Blog = () => {
  return (
    <div>
      <BlogBanner></BlogBanner>
      <SpecialProducts></SpecialProducts>
      <Brands></Brands>
      <Blogs></Blogs>
      <SectionBanner></SectionBanner>
      <Contact></Contact>
    </div>
  );
};

export default Blog;
