import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/images/logo/logo.png";

const NavItems = () => {
  const [headerFixed, setHeaderFixed] = useState(false);
  const [socialToggle, setSocialToggle] = useState(false);
  const [menuToggle, setMenuToggle] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderFixed(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`header-section style ${headerFixed ? "header-fixed fadeInUp" : ""}`}>
      {/* Header top start */}
      <div className={`header-top ${socialToggle ? "oppen" : ""}`}>
        <div className='container'>
          <div className='header-top-area'>
            <Link to="/signup" className='lab-btn me-3'>
              <span>Create Account</span>
            </Link>
            <Link to="/login">Log in</Link>
          </div>
        </div>
      </div>

      {/* Header bottom start */}
      <div className='header-bottom'>
        <div className='container'>
          <div className='header-wrapper'>
            {/* Logo */}
            <div className='logo-search-acte'>
              <div className='logo'>
                <Link to="/">
                  <img src={logo} alt="Logo" />
                </Link>
              </div>

              {/* Menu area */}
              <div className='menu-area'>
                <div className='menu'>
                  <ul className={`lab-ul ${menuToggle ? "active" : ""}`}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><Link to="/about">About</Link></li>
                  </ul>
                </div>
                
                {/* Sign and Log in */}
                <Link to="/signup" className='lab-btn me-3 d-none d-md-block'>Create Account</Link>
                <Link to="/login" className='d-none d-md-block'>Log in</Link>

                {/* Menu toggler */}
                <div onClick={() => setMenuToggle(!menuToggle)} className={`header-bar d-lg-none ${menuToggle ? "active" : ""}`}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                {/* Social toggler */}
                <div className="ellepsis-bar d-md-none" onClick={() => setSocialToggle(!socialToggle)}>
                  <i className="icofont-info-square"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavItems;