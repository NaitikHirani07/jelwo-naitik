import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { FiArrowRight } from 'react-icons/fi';

const Blog = () => {
    const { blogData } = useShop();

    return (
        <div className="w-full bg-white font-sans">
            <PageHeader title="News" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {blogData && blogData.map((blog) => (
                        <Link to={`/blog/${blog.id}`} key={blog.id} className="group cursor-pointer">
                            {/* Image Container */}
                            <div className="relative aspect-[4/3] overflow-hidden mb-6 rounded-sm bg-gray-100">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                />
                                {/* Circular Arrow Button */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100 shadow-md hover:bg-[#a58063] group/arrow">
                                    <FiArrowRight className="text-gray-800 group-hover/arrow:text-white transition-colors duration-300" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="text-center px-4">
                                <div className="flex items-center justify-center gap-2 text-[#a58063] font-serif italic text-[14px] md:text-[15px] mb-3">
                                    <span className="uppercase tracking-wider">{blog.date}</span>
                                    <span className="text-gray-300 italic">|</span>
                                    <span className="capitalize">By {blog.author}</span>
                                </div>
                                <h3 className="text-[#1a1a1a] text-xl md:text-2xl font-serif mb-4 leading-snug group-hover:text-[#a58063] transition-colors duration-300">
                                    {blog.title}
                                </h3>
                                <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8 line-clamp-2 max-w-[90%] mx-auto">
                                    {blog.description}
                                </p>
                                <button className="px-8 py-3 bg-[#a58063] text-white text-[12px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-[#8e6d54] transition-colors duration-300 cursor-pointer">
                                    READ MORE
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
