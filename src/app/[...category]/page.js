import React from 'react';
import Bar from '@/components/mycomponent/Bar';
import FlexBar from '@/components/ShopComponents/FlexBar';
import ProductCarousel, { SmallCarousel } from '@/components/ShopComponents/ProductCarousel';
import { BarData, ProductDataCarousel, images, appleProducts } from '@/constants/config';
import Link from 'next/link';

// Use the dynamic params to show content specific to the category
const CategoryPage = ({ params }) => {
    // Basic formatting for the category title. params.category is now an array.
    const pathArray = params.category || [];
    const lastSegment = pathArray[pathArray.length - 1] || 'category';
    const categoryTitle = lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1).replace(/-/g, ' ');

    return (
        <div className='w-full h-auto flex flex-col'>
            {/* Promo Bar */}
            <Bar link={BarData[1].link} title={BarData[1].title} />

            {/* Secondary Navbar */}
            <FlexBar />

            {/* Category Header */}
            <div className="w-full flex flex-col items-center justify-center py-16 px-4 bg-gray-50 border-b">
                <h1 className="text-5xl font-semibold mb-4 text-center">Shop {categoryTitle}</h1>
                <p className="text-xl text-gray-500 text-center max-w-2xl">
                    Discover the latest {categoryTitle} products. Enjoy free delivery, or easy pickup from an Apple Store.
                </p>
            </div>

            <div className="w-full">
                <div className="carousel_section">
                    <ProductCarousel
                        sub={`The latest ${categoryTitle}.`}
                        title={"Take a look at what’s new right now."}
                        val={ProductDataCarousel}
                        MT={""}
                    />
                </div>

                <div className="carousel_section mt-10">
                    <ProductCarousel
                        sub={"Help is here."}
                        title={"Whenever and however you need it."}
                        val={images}
                        MT={"-mr-24"}
                    />
                </div>
            </div>

            <div className="quicklink h-auto py-16 flex flex-col px-8 md:px-28 gap-8 justify-center w-full bg-white">
                <h1 className='md:ml-4 text-2xl font-semibold text-center md:text-left'>Quick Links</h1>
                <div className="links flex flex-col md:flex-row gap-4 items-center md:items-start justify-center md:justify-start">
                    <Link className='border rounded-3xl py-3 font-semibold text-sm hover:bg-black hover:text-white transition-all ease-in px-8 text-center w-full md:w-auto' href={"/order"}>
                        Order Status
                    </Link>
                    <Link className='border rounded-3xl py-3 font-semibold text-sm hover:bg-black hover:text-white transition-all ease-in px-8 text-center w-full md:w-auto' href={"/"}>
                        Shopping Help
                    </Link>
                    <Link className='border rounded-3xl py-3 font-semibold text-sm hover:bg-black hover:text-white transition-all ease-in px-8 text-center w-full md:w-auto' href={"/cart"}>
                        Your Bag
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default CategoryPage;

export function generateMetadata({ params }) {
    const pathArray = params.category || [];
    const lastSegment = pathArray[pathArray.length - 1] || 'category';
    const title = lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1).replace(/-/g, ' ');
    return {
        title: `Shop ${title} - Apple (IN)`,
        description: `Buy the latest ${title} products.`
    };
}