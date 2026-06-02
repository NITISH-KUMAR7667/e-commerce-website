import React, { useState } from 'react';

const reviwtitle = "Add a Review";

// ✅ Updated Review List
const ReviewList = [
  {
    imgUrl: "/src/assets/images/instructor/01.jpg",
    imgAlt: "Client thumb",
    name: "Ganelon Boileau",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovative initiatives before long-term high-impact awesome theme SEO PSD portal, monetize covalent leadership after without resource.",
  },
  {
    imgUrl: "/src/assets/images/instructor/02.jpg",
    imgAlt: "Client thumb",
    name: "Morgana Cailot",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovative initiatives before long-term high-impact awesome theme SEO PSD portal, monetize covalent leadership after without resource.",
  },
  {
    imgUrl: "/src/assets/images/instructor/03.jpg",
    imgAlt: "Client thumb",
    name: "Telford Bois",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovative initiatives before long-term high-impact awesome theme SEO PSD portal, monetize covalent leadership after without resource.",
  },
  {
    imgUrl: "/src/assets/images/instructor/04.jpg",
    imgAlt: "Client thumb",
    name: "Cher Daviau",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovative initiatives before long-term high-impact awesome theme SEO PSD portal, monetize covalent leadership after without resource.",
  },
];

const Review = () => {
  const [reviewShow, setReviewShow] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: '',
    desc: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Review:", formData);
    alert("Review submitted successfully!");

    // Clear form
    setFormData({ name: '', email: '', rating: '', desc: '' });
  };

  return (
    <>
      <ul className={`review-nav lab-ul ${reviewShow ? "RevActive" : "DescActive"}`}>
        <li className='desc' onClick={() => setReviewShow(false)}>Description</li>
        <li className='rev' onClick={() => setReviewShow(true)}>Reviews ({ReviewList.length})</li>
      </ul>

      <div className={`review-content ${reviewShow ? "review-content-show" : "description-show"}`}>
        {reviewShow ? (
          <div className='review-showing'>
            <ul className='content lab-ul'>
              {ReviewList.map((review, i) => (
                <li key={i} className='review-item'>
                  <div className='review-author'>
                    <img src={review.imgUrl} alt={review.imgAlt} />
                  </div>
                  <div className='review-details'>
                    <h6>{review.name}</h6>
                    <span>{review.date}</span>
                    <p>{review.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* ✅ Review Form */}
            <div className="review-form mt-4">
              <h5>{reviwtitle}</h5>
              <form onSubmit={handleSubmit} className='lab-form'>
                <div className="row mb-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-12">
                    <select
                      name="rating"
                      value={formData.rating}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Rate the product</option>
                      <option value="5">★★★★★ (5)</option>
                      <option value="4">★★★★☆ (4)</option>
                      <option value="3">★★★☆☆ (3)</option>
                      <option value="2">★★☆☆☆ (2)</option>
                      <option value="1">★☆☆☆☆ (1)</option>
                    </select>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-12">
                    <textarea
                      name="desc"
                      rows="4"
                      placeholder="Your Review"
                      value={formData.desc}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">Submit Review</button>
              </form>
            </div>
          </div>
        ) : (
          <div className='description-showing'>
            <p>This is the product description section (you can customize this).</p>
          </div>

        )}
        <div className="description">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus fuga atque nihil illo doloremque aliquam reprehenderit eos praesentium vitae
                 magnam minima dicta officiis perferendis, eius commodi iste rem doloribus id nemo. Cumque odit inventore dolorem ratione similique quisquam 
                 possimus vero autem tempore assumenda perspiciatis minus, veniam numquam odio quidem non!Lorem ipsum dolor sit amet consectetur adipisicing
                 elit. Ducimus fuga atque nihil illo doloremque aliquam reprehenderit eos praesentium vitaemagnam minima dicta officiis perferendis, eius commodi
                  iste rem doloribus id nemo. Cumque odit inventore dolorem ratione similique quisquam 
                 possimus vero autem tempore assumenda perspiciatis minus, veniam numquam odio quidem non!</p>
                 <div className='post-item'>
                    <div className='post-image'>
                        <img src='/src/assets/images/shop/01.jpg' alt='shop Post' />
                    </div>
                    <div className='post-content'>
                        <ul className='lab-ul'>
                             <li>lorem,ipsum dolor sit amet, consectetur adipiscing elit. pariatur, soluta?</li>
                             <li> amet, consectetur adipiscing elit. pariatur, soluta?</li>
                             <li> amet, consectetur adipiscing elit. pariatur, soluta?</li>
                             <li>lorem,ipsum dolor sit amet, consectetur adipiscing elit. pariatur, soluta?</li>
                             <li>lorem,ipsum dolor sit amet, consectetur adipiscing elit. pariatur, soluta?</li>
                             <li>lorem,ipsum dolor sit amet, consectetur adipiscing elit. pariatur, soluta?</li>
                            
                        </ul>
                        </div>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus fuga atque nihil illo doloremque aliquam reprehenderit eos praesentium vitae
                 magnam minima dicta officiis perferendis, eius commodi iste rem doloribus id nemo. Cumque odit inventore dolorem ratione similique quisquam 
                 possimus vero autem tempore assumenda perspiciatis minus, veniam numquam odio quidem non!Lorem ipsum dolor sit amet consectetur adipisicing
                 elit. Ducimus fuga atque nihil illo doloremque aliquam reprehenderit eos praesentium vitaemagnam minima dicta officiis perferendis, eius commodi
                  iste rem doloribus id nemo. Cumque odit inventore dolorem ratione similique quisquam 
                 possimus vero autem tempore assumenda perspiciatis minus, veniam numquam odio quidem non!</p>

                 </div>

        </div>
      </div>
    </>
  );
};

export default Review;
