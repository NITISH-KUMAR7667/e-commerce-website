import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { Swiper, SwiperSlide } from "swiper/react";
import PopularPost from "./PopularPost";
import Tags from "./Tags";



// Swiper styles and modules
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";

import ProductDisplay from './ProductDisplay';
import Review from './Review';


const SingleProduct = () => {
    const [product, setProduct] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        fetch("/src/products.json")
            .then(res => res.json())
            .then(data => setProduct(data));
    }, []);

    // Convert id to number if your JSON uses numbers
    const result = product.filter((p) => p.id === id || p.id === parseInt(id));

    if (product.length === 0) return <div>Loading...</div>;
    if (result.length === 0) return <div>Product not found</div>;

    return (
        <div>
            <PageHeader title={"OUR SHOP SINGLE"} curPage={"Shop / Single Product"} />

            <div className='shop-single padding-tb aside-bg'>
                <div className='container'>
                    <div className='row justify-content-center'>
                        <div className='col-lg-8 col-12'>
                            <article>
                                <div className='product-details'>
                                    <div className='row align-items-center'>
                                        {/* Image slider */}
                                        <div className='col-md-6 col-12'>
                                            <div className="product-thumb">
                                                <div className="swiper-container pro-single-top">
                                                    <Swiper
                                                        spaceBetween={30}
                                                        slidesPerView={1}
                                                        loop={true}
                                                        autoplay={{
                                                            delay: 2000,
                                                            disableOnInteraction: false,
                                                        }}
                                                        modules={[Autoplay, Navigation]}
                                                        navigation={{
                                                            prevEl: ".pro-single-prev",
                                                            nextEl: ".pro-single-next",
                                                        }}
                                                    >
                                                        {result.map((item) => (
                                                            <SwiperSlide key={item.id}>
                                                                <div className="single-thumb">
                                                                    <img src={item.img} alt={item.name} />
                                                                </div>
                                                            </SwiperSlide>
                                                        ))}
                                                    </Swiper>

                                                    {/* Navigation Buttons */}
                                                    <div className="pro-single-next">
                                                        <i className="icofont-rounded-left"></i>
                                                    </div>
                                                    <div className="pro-single-prev">
                                                        <i className="icofont-rounded-right"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Product Info */}
                                        <div className='col-md-6 col-12'>
                                            <div className="post-content">
                                                {result.map(item => (
                                                    <ProductDisplay key={item.id} item={item} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Actual Review Component Here */}
                                <div className='review'>
                                    <Review />
                                </div>
                            </article>
                        </div>

                        {/* Right Sidebar Placeholder */}
                        <div className='col-lg-4 col-12'>
                            <aside className="ps-1g-4">
                                <PopularPost/>
                                <Tags/>

                            </aside>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleProduct;