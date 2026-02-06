import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import PageHeader from '../components/PageHeader';
import { FiSearch, FiMail, FiFacebook, FiTwitter, FiInstagram, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { FaPinterestP, FaQuoteLeft } from 'react-icons/fa';

const BlogDetail = () => {
    const { id } = useParams();
    const { blogData, assets } = useShop();

    const blog = blogData.find(b => b.id === parseInt(id));

    if (!blog) {
        return (
            <div className="py-20 text-center">
                <h2 className="text-2xl font-serif">Blog Post Not Found</h2>
                <Link to="/blog" className="text-[#a58063] mt-4 inline-block underline">Back to Blog</Link>
            </div>
        );
    }

    // Recent posts (3 excluding current)
    const recentPosts = blogData.filter(b => b.id !== blog.id).slice(0, 3);

    // All unique tags
    const allTags = Array.from(new Set(blogData.flatMap(b => b.tags || []))).slice(0, 5);

    return (
        <div className="w-full bg-white font-sans">
            <PageHeader title={blog.title} />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Sidebar */}
                    <aside className="w-full lg:w-[28%] order-2 lg:order-1">
                        <div className="space-y-12">
                            {/* Search */}
                            <div>
                                <div className="relative border-b border-gray-200 pb-2">
                                    <input
                                        type="text"
                                        placeholder="Search"
                                        className="w-full bg-transparent outline-none text-[14px] placeholder:text-gray-400 py-1"
                                    />
                                    <FiSearch className="absolute right-0 top-1.5 text-gray-400" />
                                </div>
                            </div>

                            {/* Recent Posts */}
                            <div>
                                <h3 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-8">
                                    Recent posts
                                </h3>
                                <div className="space-y-6">
                                    {recentPosts.map((post) => (
                                        <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                                            <div className="w-20 h-16 overflow-hidden flex-shrink-0 bg-gray-100 rounded-sm">
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                            </div>
                                            <div>
                                                <span className="text-[#a58063] text-[11px] font-bold uppercase tracking-widest block mb-1">
                                                    {post.date}
                                                </span>
                                                <h4 className="text-[14px] text-gray-800 font-medium leading-tight group-hover:text-[#a58063] transition-colors line-clamp-2">
                                                    {post.title}
                                                </h4>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Tags */}
                            <div>
                                <h3 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                    Tags
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {allTags.map((tag, idx) => (
                                        <span key={idx} className="px-3 py-1 border border-gray-200 text-gray-400 text-[10px] uppercase font-bold tracking-widest hover:border-[#a58063] hover:text-[#a58063] transition-all cursor-pointer">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Newsletter */}
                            <div>
                                <h3 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                    Newsletter
                                </h3>
                                <div className="relative border-b border-gray-200 pb-2">
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="w-full bg-transparent outline-none text-[14px] placeholder:text-gray-400 py-1"
                                    />
                                    <FiMail className="absolute right-0 top-1.5 text-gray-400" />
                                </div>
                            </div>

                            {/* Instagram */}
                            <div>
                                <h3 className="text-[14px] font-bold text-[#1a1a1a] uppercase tracking-[0.15em] mb-6">
                                    Instagram
                                </h3>
                                <div className="grid grid-cols-3 gap-2">
                                    {[assets.blogImg1, assets.blogImg2, assets.blogImg3, assets.blogImg4, assets.blogImg5, assets.blogImg6].map((img, idx) => (
                                        <div key={idx} className="aspect-square overflow-hidden bg-gray-100 rounded-sm group cursor-pointer">
                                            <img
                                                src={img}
                                                alt={`Instagram ${idx}`}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="w-full lg:w-[72%] order-1 lg:order-2">
                        {/* Featured Image */}
                        <div className="w-full aspect-video overflow-hidden rounded-sm mb-10">
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-3 text-[#a58063] font-serif italic text-[14px] md:text-[15px] mb-6">
                            <span>{blog.date}</span>
                            <span className="text-gray-300 italic">/</span>
                            <span>By {blog.author}</span>
                            <span className="text-gray-300 italic">/</span>
                            <span>{blog.comments}</span>
                        </div>

                        {/* Title */}
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#1a1a1a] mb-8 leading-tight">
                            {blog.title}
                        </h2>

                        {/* Description */}
                        <div className="space-y-6 text-gray-500 text-[15px] md:text-[16px] leading-relaxed mb-12">
                            <p>{blog.description}</p>
                            <p>{blog.extraDescription}</p>
                        </div>

                        {/* Middle Images */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            {blog.articleImages?.map((img, idx) => (
                                <div key={idx} className="aspect-[4/5] rounded-sm overflow-hidden bg-gray-100 shadow-sm">
                                    <img
                                        src={img}
                                        alt={`Article ${idx}`}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Blockquote */}
                        <div className="relative bg-[#fcf9f9] p-8 md:p-12 mb-12 rounded-sm italic border-l-4 border-[#a58063]">
                            <FaQuoteLeft className="text-[#a58063] text-2xl absolute top-6 left-6 opacity-20" />
                            <p className="text-gray-800 text-lg md:text-xl font-medium leading-relaxed">
                                {blog.quote}
                            </p>
                        </div>

                        {/* Bottom Description */}
                        <div className="text-gray-500 text-[15px] md:text-[16px] leading-relaxed mb-12">
                            <p>{blog.bottomDescription}</p>
                        </div>

                        {/* Tags & Social */}
                        <div className="flex flex-col md:flex-row items-center justify-between py-8 border-y border-gray-100 mb-12 gap-6">
                            <div className="flex flex-wrap gap-2">
                                {blog.tags?.map((tag, idx) => (
                                    <span key={idx} className="px-4 py-1.5 border border-gray-100 text-gray-400 text-[11px] font-bold uppercase tracking-widest hover:border-[#a58063] hover:text-[#a58063] transition-all cursor-pointer">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="flex items-center gap-6">
                                <FiFacebook className="text-gray-400 hover:text-[#3b5998] transition-colors cursor-pointer text-lg" />
                                <FiTwitter className="text-gray-400 hover:text-[#1da1f2] transition-colors cursor-pointer text-lg" />
                                <FaPinterestP className="text-gray-400 hover:text-[#bd081c] transition-colors cursor-pointer text-lg" />
                            </div>
                        </div>

                        {/* Post Navigation */}
                        <div className="flex items-center justify-between py-6 border-b border-gray-100 mb-16">
                            <Link
                                to={`/blog/${blogData[(blogData.findIndex(b => b.id === blog.id) - 1 + blogData.length) % blogData.length].id}`}
                                className="flex items-center gap-2 group cursor-pointer"
                            >
                                <FiArrowLeft className="text-gray-400 group-hover:text-[#a58063] transition-colors" />
                                <span className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-widest group-hover:text-[#a58063] transition-colors">PREV POST</span>
                            </Link>
                            <Link
                                to={`/blog/${blogData[(blogData.findIndex(b => b.id === blog.id) + 1) % blogData.length].id}`}
                                className="flex items-center gap-2 group cursor-pointer"
                            >
                                <span className="text-[12px] font-bold text-[#1a1a1a] uppercase tracking-widest group-hover:text-[#a58063] transition-colors">NEXT POST</span>
                                <FiArrowRight className="text-gray-400 group-hover:text-[#a58063] transition-colors" />
                            </Link>
                        </div>

                        {/* Comment Section */}
                        <div className="space-y-12">
                            <h3 className="text-xl font-bold text-[#1a1a1a]">
                                Comment (3)
                            </h3>
                            <div className="space-y-10">
                                {/* Sample Comment 1 */}
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 bg-[#bd8a61] flex items-center justify-center text-white font-bold text-xl rounded-sm flex-shrink-0">
                                        FS
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="font-bold text-[#1a1a1a] text-[15px]">fcfaf</span>
                                            <span className="text-gray-400 text-xs">Oct 03, 2025</span>
                                        </div>
                                        <p className="text-gray-500 text-[14px] leading-relaxed">
                                            ergdgdfgdgdgd
                                        </p>
                                    </div>
                                </div>

                                {/* Sample Comment 2 */}
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 bg-[#a58063] flex items-center justify-center text-white font-bold text-xl rounded-sm flex-shrink-0 opacity-80">
                                        SD
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="font-bold text-[#1a1a1a] text-[15px]">sdfj</span>
                                            <span className="text-gray-400 text-xs">Aug 28, 2025</span>
                                        </div>
                                        <p className="text-gray-500 text-[14px] leading-relaxed">
                                            test comment
                                        </p>
                                    </div>
                                </div>

                                {/* Sample Comment 3 */}
                                <div className="flex gap-6">
                                    <div className="w-14 h-14 bg-[#8e6d54] flex items-center justify-center text-white font-bold text-xl rounded-sm flex-shrink-0 opacity-80">
                                        CJ
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="font-bold text-[#1a1a1a] text-[15px]">CII kvkvkkv</span>
                                            <span className="text-gray-400 text-xs">Jun 28, 2025</span>
                                        </div>
                                        <p className="text-gray-500 text-[14px] leading-relaxed">
                                            3cjvvxcvjvhvccj
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Leave a Comment Form */}
                        <div className="mt-20 pt-12 border-t border-gray-100">
                            <h3 className="text-xl font-bold text-[#1a1a1a] mb-8">
                                Leave a comment
                            </h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 gap-6">
                                    {/* Name */}
                                    <div className="space-y-2">
                                        <label className="text-[14px] font-medium text-gray-700">Name*</label>
                                        <input
                                            type="text"
                                            placeholder="Name"
                                            className="w-full px-5 py-4 border border-gray-200 outline-none focus:border-[#a58063] transition-colors rounded-sm text-[14px]"
                                            required
                                        />
                                    </div>
                                    {/* Email */}
                                    <div className="space-y-2">
                                        <label className="text-[14px] font-medium text-gray-700">Email address*</label>
                                        <input
                                            type="email"
                                            placeholder="Email address"
                                            className="w-full px-5 py-4 border border-gray-200 outline-none focus:border-[#a58063] transition-colors rounded-sm text-[14px]"
                                            required
                                        />
                                    </div>
                                    {/* Message */}
                                    <div className="space-y-2">
                                        <label className="text-[14px] font-medium text-gray-700">Message*</label>
                                        <textarea
                                            rows="6"
                                            placeholder="Message"
                                            className="w-full px-5 py-4 border border-gray-200 outline-none focus:border-[#a58063] transition-colors rounded-sm text-[14px] resize-none"
                                            required
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="px-12 py-4 bg-[#a58063] text-white text-[12px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-[#8e6d54] transition-all duration-300 shadow-md cursor-pointer"
                                    >
                                        POST COMMENT
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BlogDetail;
