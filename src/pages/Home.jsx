import React from 'react';
import Hero from '../components/Home/Hero';
import DiscountBanners from '../components/Home/DiscountBanners';
import PopularCategories from '../components/Home/PopularCategories';
import ServiceFeatures from '../components/Home/ServiceFeatures';
import NewsJewelrys from '../components/Home/NewsJewelrys';
import NewJewelrys from '../components/Home/NewJewelrys';
import PromoBanner from '../components/Home/PromoBanner';
import TrendingProducts from '../components/Home/TrendingProducts';
import HappyCustomer from '../components/Home/HappyCustomer';
import WatchShopReels from '../components/Home/WatchShopReels';

const Home = () => {
    return (
        <div>
            <Hero />
            <DiscountBanners />
            <PopularCategories />
            <ServiceFeatures />
            <NewJewelrys />
            <PromoBanner />
            <TrendingProducts />
            <HappyCustomer />
            <NewsJewelrys />
            <WatchShopReels />
        </div>
    );
};

export default Home;
