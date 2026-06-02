import React from 'react';
import { Link } from 'react-router-dom';

const title = "About ShopCart"; 
const desc = "ShopCart is a leading e-commerce platform offering high-quality products and great deals globally. Shop anytime, anywhere.";

const quickTitle = "Quick Links"; 
const tweetTitle = "Recent Tweets";
const ItemTitle = "Categories";

const addressList = [  
    { iconName: 'icofont-user', text: 'Nitish Kumar' },
    { iconName: 'icofont-google-map', text: 'India, Delhi' },
    { iconName: 'icofont-phone', text: '7667724611, 9973223461' },
    { iconName: 'icofont-envelope', text: 'info@shopcart.com' }
];

const socialList = [ 
    { iconName: 'icofont-facebook', siteLink: '#', className: 'facebook' },
    { iconName: 'icofont-twitter', siteLink: '#', className: 'twitter' },
    { iconName: 'icofont-linkedin', siteLink: '#', className: 'linkedin' },
    { iconName: 'icofont-instagram', siteLink: '#', className: 'instagram' },
    { iconName: 'icofont-pinterest', siteLink: '#', className: 'pinterest' }
];

const ItemList = [ 
    { text: 'All Products', link: '/shop' },
    { text: 'Shop', link: '/shop' }, 
    { text: 'Blog', link: '/blog' }, 
    { text: 'About', link: '/about' },
    { text: 'Policy', link: '#' }, 
    { text: 'FAQs', link: '/about' } 
];

const quickList = [
    { text: 'Summer Sessions', link: '#' },
    { text: 'Events', link: '#' },
    { text: 'Gallery', link: '#' },
    { text: 'Forums', link: '#' },
    { text: 'Privacy Policy', link: '#' },
    { text: 'Terms of Use', link: '#' }
];

const tweetList = [ 
    { iconName: 'icofont-twitter', desc: 'Gaurav Kumar @ShopCart Greetings! #HTML_Template Grab your item, 50% Big Sale Offer !!' },
    { iconName: 'icofont-twitter', desc: 'Saurav @ShopCart Hey! #HTML_Template Grab your item, 50% Big Sale Offer !!' }
];

const footerbottomList = [
    { text: 'Home', link: '/' },
    { text: 'Terms & Conditions', link: '/terms' },
    { text: 'Privacy Policy', link: '/privacy' }
];

const Footer = () => {
  return (
    <footer className="style-2">
      <div className="footer-top dark-view padding-tb">
        <div className="container">
          <div className="row g-4 row-cols-xl-4 row-cols-sm-2 row-cols-1 justify-content-center">
            
            {/* About Section */}
            <div className="col">
              <div className="footer-item our-address">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h4>{title}</h4>
                    </div>
                    <div className="content">
                      <p>{desc}</p>
                      <ul className="lab-ul office-address">
                        {addressList.map((item, index) => (
                          <li key={index}>
                            <i className={item.iconName}></i> {item.text}
                          </li>
                        ))}
                      </ul>
                      <ul className="lab-ul social-icons">
                        {socialList.map((val, i) => (
                          <li key={i}>
                            <a href={val.siteLink} className={val.className}>
                              <i className={val.iconName}></i>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links Section */}
            <div className="col">
              <div className="footer-item quick-links">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h4>{quickTitle}</h4>
                    </div>
                    <div className="content">
                      <ul className="lab-ul">
                        {quickList.map((item, index) => (
                          <li key={index}>
                            <a href={item.link}>{item.text}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Categories Section */}
            <div className="col">
              <div className="footer-item categories">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h4>{ItemTitle}</h4>
                    </div>
                    <div className="content">
                      <ul className="lab-ul">
                        {ItemList.map((item, index) => (
                          <li key={index}>
                            <a href={item.link}>{item.text}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Tweets Section */}
            <div className="col">
              <div className="footer-item recent-tweets">
                <div className="footer-inner">
                  <div className="footer-content">
                    <div className="title">
                      <h4>{tweetTitle}</h4>
                    </div>
                    <ul className="lab-ul tweet-list">
                      {tweetList.map((tweet, index) => (
                        <li key={index}>
                          <i className={tweet.iconName}></i> {tweet.desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div> {/* End row */}
        </div> {/* End container */}
      </div>
      
      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="section-wrapper">
            <p>&copy; 2025 <Link to="/">ShopCart</Link> Designed by <a href="/" target="_blank" rel="noopener noreferrer">XYZ</a></p>
            <div className="footer-bottom-list">
              {footerbottomList.map((item, index) => (
                <a key={index} href={item.link}>{item.text}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
