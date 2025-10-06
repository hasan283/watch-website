import { useLoaderData } from "react-router";
import FashionAbout from "../../components/Home/FashionAbout/FashionAbout";
import BannerSection from "../../components/Home/BannerSection/BannerSection";
import Products from "../../components/Products/Products";
import SectionBanner from "../../components/SectionBanner/SectionBanner";
import SpecialProducts from "../../components/SpecialProducts/SpecialProducts/SpecialProducts";
import Blogs from "../../components/Blogs/Blogs";
import Brands from "../../components/Brands/Brands";
import Reviews from "../../components/Reviews/Reviews";
import Contact from "../../components/Contact/Contact";

const Home = () => {
  const displayProducts = useLoaderData();
  return (
    <div>
      <BannerSection></BannerSection>
      <FashionAbout></FashionAbout>
      <Products displayProducts={displayProducts}></Products>
      <SectionBanner></SectionBanner>
      <SpecialProducts></SpecialProducts>
      <Brands></Brands>
      <Blogs></Blogs>
      <Reviews></Reviews>
      <Contact></Contact>
    </div>
  );
};

export default Home;
