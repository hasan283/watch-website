import { useEffect, useState } from "react";
import "./Header.css";
import { CiMenuFries, CiSearch, CiShoppingCart } from "react-icons/ci";
import { AiOutlineClose } from "react-icons/ai";
import logoImg from "../../../assets/images/logo.png";
import { Link, NavLink } from "react-router";
import { getStoreCart } from "../../../utilities/addToCart";

const Header = () => {
  const [openLinks, setOpenLinks] = useState(false);
  const [scrolledNavigation, setScrolledNavigation] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolledNavigation(true);
      } else {
        setScrolledNavigation(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoHeader = [
    {
      id: 1,
      img: logoImg,
      name: "mainLogo",
    },
  ];

  const links = [
    { id: 1, name: "Home", url: "/" },
    { id: 2, name: "About", url: "/about" },
    { id: 3, name: "Blog", url: "/blog" },
    { id: 4, name: "Contact", url: "/contact" },
  ];

  // Check if we are on ProductDetails page
  const isProductDetails = location.pathname.includes("/productDetails");
  const isPurchased = location.pathname.includes("/cartProducts");

  // Update Cart Data
  const [cartCount, setCartCount] = useState(0);
  useEffect(() => {
    const updateCart = () => {
      const storedCart = getStoreCart();
      setCartCount(storedCart.length);
    };

    // initial load
    updateCart();

    // Listen for storage changes (if using multiple tabs)
    window.addEventListener("storage", updateCart);

    // Listen for custom event (local update)
    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("storage", updateCart);
      window.removeEventListener("cartUpdated", updateCart);
    };
  }, []);

  return (
    <nav
      className={`navbar ${scrolledNavigation ? "scrolledNavigation" : ""} ${
        isProductDetails ? "withoutBannerHeader" : ""
      } ${isPurchased ? "withoutBannerHeader" : ""}`}
    >
      <div className="navbar-container">
        <div className="navbar-header">
          <div className="logo">
            <Link to="/">
              {logoHeader.map((logo) => (
                <img key={logo.id} src={logo.img} alt={logo.name} />
              ))}
            </Link>
          </div>
          <div className="mobileActionsHeader">
            <div className="header-right mobileShow">
              <Link to="/cartProducts" className="icon-link cart-icon">
                <CiShoppingCart className="icon"></CiShoppingCart>
                <span className="cart-badge">{cartCount}</span>
              </Link>
              <a href="#" className="icon-link">
                <CiSearch className="icon"></CiSearch>
              </a>
            </div>
            <div
              className="toggle-icon"
              onClick={() => setOpenLinks(!openLinks)}
            >
              {openLinks === true ? (
                <AiOutlineClose className="icon"></AiOutlineClose>
              ) : (
                <CiMenuFries className="icon"></CiMenuFries>
              )}
            </div>
          </div>
        </div>
        <ul
          className={`navbar-links ${openLinks ? "openLinks" : "closeLinks"}`}
        >
          {links.map((link) => (
            <li key={link.id} className="link-item">
              <NavLink to={link.url}>{link.name}</NavLink>
            </li>
          ))}
        </ul>
        <div className="header-right desktopShow">
          <Link to="/cartProducts" className="icon-link cart-icon">
            <CiShoppingCart className="icon"></CiShoppingCart>
            <span className="cart-badge">{cartCount}</span>
          </Link>
          <a href="#" className="icon-link">
            <CiSearch className="icon"></CiSearch>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Header;
