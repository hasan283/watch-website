import AboutBanner from "../../components/About/AboutBanner/AboutBanner";
import MainAbout from "../../components/About/MainAbout/MainAbout";
import Brands from "../../components/Brands/Brands";
import SectionBanner from "../../components/SectionBanner/SectionBanner";
import SpecialProducts from "../../components/SpecialProducts/SpecialProducts/SpecialProducts";
import Reviews from "../../components/Reviews/Reviews";
import Contact from "../../components/Contact/Contact";

const About = () => {
  return (
    <div>
      <AboutBanner></AboutBanner>
      <MainAbout></MainAbout>
      <SpecialProducts></SpecialProducts>
      <SectionBanner></SectionBanner>
      <Reviews></Reviews>
      <Brands></Brands>
      <Contact></Contact>
    </div>
  );
};

export default About;
