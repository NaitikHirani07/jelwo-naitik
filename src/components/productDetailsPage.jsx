import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { FaStar, FaRegStar, FaStarHalfAlt, FaMinus, FaPlus, FaHeart, FaRegHeart, FaShareAlt, FaQuestionCircle, FaRulerCombined, FaChevronLeft, FaChevronRight, FaCloudUploadAlt, FaFacebookF, FaTelegramPlane, FaPinterestP } from 'react-icons/fa';
import { useWishlist } from '../hooks/useWishlist';
import { useCart } from '../hooks/useCart';
import { FaXTwitter } from 'react-icons/fa6';
import { MdOutlineLocalShipping, MdOutlineLoop, MdOutlineSecurity } from 'react-icons/md';
import paymentIcons from '../assets/payments_png.png';
import ProductCard from './ProductCard';
import sizeImg from '../assets/size_img.png';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const { getProductById, assets, popularProducts } = useShop();
    const navigate = useNavigate();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const { addToCart, buyNow } = useCart();

    const [product, setProduct] = useState(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [selectedColor, setSelectedColor] = useState('');
    const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const [activeAccordion, setActiveAccordion] = useState('description');
    const [showReviewForm, setShowReviewForm] = useState(false);
    const [showSizeGuide, setShowSizeGuide] = useState(false);
    const [showQuestionModal, setShowQuestionModal] = useState(false);
    const [showShareModal, setShowShareModal] = useState(false);
    const [questionForm, setQuestionForm] = useState({ name: '', phone: '', email: '', message: '' });
    const [copySuccess, setCopySuccess] = useState(false);

    // Review State
    const [reviews, setReviews] = useState([]);
    const [reviewForm, setReviewForm] = useState({
        rating: 5,
        title: '',
        content: '',
        displayName: '',
        email: ''
    });

    useEffect(() => {
        if (id) {
            const storedReviews = JSON.parse(localStorage.getItem(`reviews_${id}`)) || [];
            setReviews(storedReviews);
        }
    }, [id]);

    const handleReviewChange = (e) => {
        const { name, value } = e.target;
        setReviewForm(prev => ({ ...prev, [name]: value }));
    };

    const handleRatingChange = (rating) => {
        setReviewForm(prev => ({ ...prev, rating }));
    };

    const handleSubmitReview = () => {
        if (!reviewForm.title || !reviewForm.content || !reviewForm.displayName) {
            alert("Please fill in all required fields");
            return;
        }

        const newReview = {
            id: Date.now(),
            ...reviewForm,
            date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' })
        };

        const updatedReviews = [newReview, ...reviews];
        setReviews(updatedReviews);
        localStorage.setItem(`reviews_${id}`, JSON.stringify(updatedReviews));

        // Reset form
        setReviewForm({ rating: 5, title: '', content: '', displayName: '', email: '' });
        setShowReviewForm(false);
    };

    // Custom Zoom State
    const ZOOM_FACTOR = 2.5;
    const LENS_SIZE = 120;
    const [showZoom, setShowZoom] = useState(false);
    const [zoomData, setZoomData] = useState({ bgX: 50, bgY: 50 });
    const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
    const imageContainerRef = useRef(null);

    useEffect(() => {
        const foundProduct = getProductById(id);
        if (foundProduct) {
            setProduct(foundProduct);
            setSelectedImageIndex(0);
            if (foundProduct.colors && foundProduct.colors.length > 0) {
                setSelectedColor(foundProduct.colors[0]);
            }
            if (foundProduct.timer) {
                setTimeLeft(foundProduct.timer);
            }
        }
    }, [id, getProductById]);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { hours, minutes, seconds } = prev;
                if (seconds > 0) seconds--;
                else if (minutes > 0) { minutes--; seconds = 59; }
                else if (hours > 0) { hours--; minutes = 59; seconds = 59; }
                return { hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Mouse move handler for zoom
    const handleMouseMove = (e) => {
        const container = imageContainerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Calculate background position for zoom
        const bgX = (x / rect.width) * 100;
        const bgY = (y / rect.height) * 100;
        setZoomData({ bgX, bgY });

        // Calculate lens position (centered on cursor)
        const lensX = x - LENS_SIZE / 2;
        const lensY = y - LENS_SIZE / 2;
        setLensPos({ x: lensX, y: lensY });
    };

    if (!product) return <div className="py-20 text-center">Loading...</div>;

    const mainImage = product.images[selectedImageIndex];

    const handlePrevImage = () => {
        setSelectedImageIndex(prev => (prev === 0 ? product.images.length - 1 : prev - 1));
    };

    const handleNextImage = () => {
        setSelectedImageIndex(prev => (prev === product.images.length - 1 ? 0 : prev + 1));
    };

    const handleCopyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) stars.push(<FaStar key={i} className="text-yellow-400" />);
            else if (i === Math.ceil(rating) && rating % 1 !== 0) stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />);
            else stars.push(<FaRegStar key={i} className="text-yellow-400" />);
        }
        return stars;
    };

    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Breadcrumbs */}
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-6 text-sm text-gray-500">
                <Link to="/" className="hover:text-[#a58063]">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-gray-900">{product.title}</span>
            </div>

            <div className="max-w-[1400px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Column: Images */}
                <div className="flex flex-col gap-4">
                    {/* Main Image Container with Custom Zoom */}
                    <div
                        ref={imageContainerRef}
                        className="relative aspect-square bg-white rounded-xl overflow-hidden border border-gray-100 group cursor-crosshair"
                        onMouseEnter={() => setShowZoom(true)}
                        onMouseLeave={() => setShowZoom(false)}
                        onMouseMove={handleMouseMove}
                    >
                        {/* Zoom Portal - Magnified Background */}
                        {showZoom && (
                            <div
                                className="absolute inset-0 z-10 rounded-xl"
                                style={{
                                    backgroundImage: `url(${mainImage})`,
                                    backgroundPosition: `${zoomData.bgX}% ${zoomData.bgY}%`,
                                    backgroundSize: `${ZOOM_FACTOR * 100}%`,
                                    backgroundRepeat: 'no-repeat',
                                }}
                            />
                        )}

                        {/* Base Image */}
                        <img
                            src={mainImage}
                            alt={product.title}
                            className="w-full h-full object-contain"
                        />

                        {/* Custom Lens Indicator */}
                        {showZoom && (
                            <div
                                className="absolute border-2 border-[#a58063] rounded-full pointer-events-none z-20 bg-white/10"
                                style={{
                                    left: `${lensPos.x}px`,
                                    top: `${lensPos.y}px`,
                                    width: `${LENS_SIZE}px`,
                                    height: `${LENS_SIZE}px`,
                                }}
                            />
                        )}

                        {/* Navigation Arrows Overlay */}
                        <button
                            onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                            onMouseEnter={() => setShowZoom(false)}
                            onMouseLeave={() => setShowZoom(true)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow-md flex items-center justify-center text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#a58063] hover:text-white z-30 cursor-pointer"
                        >
                            <FaChevronLeft size={16} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                            onMouseEnter={() => setShowZoom(false)}
                            onMouseLeave={() => setShowZoom(true)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow-md flex items-center justify-center text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#a58063] hover:text-white z-30 cursor-pointer"
                        >
                            <FaChevronRight size={16} />
                        </button>
                    </div>

                    {/* Thumbnails */}
                    <div className="grid grid-cols-5 gap-4">
                        {product.images.map((img, idx) => (
                            <div
                                key={idx}
                                onClick={() => setSelectedImageIndex(idx)}
                                className={`aspect-square bg-[#f9f9f9] rounded-lg border-2 cursor-pointer p-1 transition-all ${selectedImageIndex === idx ? 'border-[#a58063]' : 'border-transparent hover:border-gray-200'}`}
                            >
                                <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Info */}
                <div className="flex flex-col">
                    <h1 className="text-3xl md:text-4xl font-normal text-gray-900 mb-4 libre-baskerville-italic">
                        {product.title}
                    </h1>

                    <div className="flex items-center gap-4 mb-6">
                        <div className="flex text-yellow-400 gap-1">
                            {[...Array(5)].map((_, i) => {
                                const ratingValue = i + 1;
                                const totalReviews = reviews.length;
                                const averageRating = totalReviews > 0
                                    ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews
                                    : 0;

                                return (
                                    <span key={i}>
                                        {ratingValue <= Math.round(averageRating) ? (
                                            <FaStar size={16} />
                                        ) : (
                                            <FaRegStar size={16} />
                                        )}
                                    </span>
                                );
                            })}
                        </div>
                        <span className="text-sm text-gray-500 underline cursor-pointer">{reviews.length} reviews</span>
                    </div>

                    <div className="mb-6">
                        <div className="text-4xl text-[#a58063] font-light mb-1">
                            Rs. {product.price.toFixed(2)}
                        </div>
                        <p className="text-xs text-gray-400">Tax included. Shipping calculated at checkout.</p>
                    </div>

                    <div className="flex items-center gap-2 mb-6">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-sm text-gray-600">{product.stock || 0} in stock</span>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-8">
                        {product.description || "Care for fiber: 30% more recycled polyester. We label garments manufactured using environmentally friendly technologies and raw materials with the Join Life label."}
                    </p>

                    {/* Sale Timer */}
                    <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
                        <span className="text-red-600 font-bold text-sm tracking-wide uppercase italic">
                            Hurry up! Sale ends in:
                        </span>
                        <div className="flex gap-4 text-xl md:text-2xl font-mono text-red-600">
                            <span>{String(timeLeft.hours).padStart(2, '0')}</span> :
                            <span>{String(timeLeft.minutes).padStart(2, '0')}</span> :
                            <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                        </div>
                    </div>

                    {/* Color Variants */}
                    {product.colors && (
                        <div className="mb-8">
                            <span className="block text-sm font-semibold mb-3">Color: <span className="font-normal capitalize text-gray-500">{selectedColor}</span></span>
                            <div className="flex gap-3">
                                {product.colors.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-8 h-8 rounded-full border-2 p-0.5 transition-all cursor-pointer ${selectedColor === color ? 'border-gray-900' : 'border-transparent'}`}
                                    >
                                        <div className={`w-full h-full rounded-full`} style={{ backgroundColor: color }}></div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quantity & Actions */}
                    <div className="flex flex-col gap-4 mb-10">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center border border-gray-200 rounded-full px-4 py-2">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:text-[#a58063] cursor-pointer"><FaMinus size={12} /></button>
                                <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:text-[#a58063] cursor-pointer"><FaPlus size={12} /></button>
                            </div>
                            <button
                                onClick={() => addToCart({ ...product, selectedColor }, quantity)}
                                className="flex-1 bg-white border border-[#a58063] text-[#a58063] py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#a58063] hover:text-white transition-all duration-300 cursor-pointer"
                            >
                                ADD TO CART
                            </button>
                        </div>
                        <button
                            onClick={() => {
                                // Direct Buy Logic: Pass item via router state, skip storage/cart
                                const directItem = { ...product, selectedColor, quantity };
                                navigate('/checkout', { state: { buyNowItem: directItem } });
                            }}
                            className="w-full bg-gray-900 text-white py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-black transition-all duration-300 cursor-pointer"
                        >
                            BUY IT NOW
                        </button>
                    </div>

                    {/* Utility Links */}
                    <div className="flex flex-wrap gap-8 items-center border-b border-gray-100 pb-8 mb-8 text-xs font-bold uppercase tracking-widest text-gray-500">
                        <button
                            onClick={() => toggleWishlist(product)}
                            className={`flex items-center gap-2 transition-colors cursor-pointer ${isInWishlist(product?.title) ? 'text-[#a58063]' : 'hover:text-[#a58063]'}`}
                        >
                            {isInWishlist(product?.title) ? <FaHeart /> : <FaRegHeart />} wishlist
                        </button>
                        <button onClick={() => setShowSizeGuide(true)} className="flex items-center gap-2 hover:text-[#a58063] transition-colors cursor-pointer"><FaRulerCombined /> sizeguide</button>
                        <button onClick={() => setShowQuestionModal(true)} className="flex items-center gap-2 hover:text-[#a58063] transition-colors cursor-pointer"><FaQuestionCircle /> question</button>
                        <button onClick={() => setShowShareModal(true)} className="flex items-center gap-2 hover:text-[#a58063] transition-colors cursor-pointer"><FaShareAlt /> share</button>
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-col gap-3 text-sm text-gray-600 mb-10">
                        <div className="flex gap-4">
                            <span className="w-20 font-semibold text-gray-900">Delivery:</span>
                            <span>Estimated delivery time: 5-7 days</span>
                        </div>
                        <div className="flex gap-4">
                            <span className="w-20 font-semibold text-gray-900">Returns:</span>
                            <span>Within 45 days of purchase</span>
                        </div>
                        <div className="flex gap-4">
                            <span className="w-20 font-semibold text-gray-900">Sku:</span>
                            <span>{product.sku || product.meta?.sku || "N/A"}</span>
                        </div>
                    </div>

                    {/* Payment & Security Section */}
                    <div className="bg-[#f4ede4] rounded-lg p-6 mb-8">
                        <h4 className="text-base font-bold text-gray-800 mb-4">Payment & Security</h4>
                        <div className="mb-4">
                            <img
                                src={paymentIcons}
                                alt="Payment Methods - Visa, PayPal, Mastercard, Amex, Diners Club"
                                className="h-7"
                            />
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Your payment information is processed securely. We do not store credit card details nor have access to your credit card information.
                        </p>
                    </div>

                    {/* Assurance Features */}
                    <div className="grid grid-cols-3 gap-4 text-center border-t border-gray-100 pt-8">
                        <div className="flex flex-col items-center gap-2 group cursor-pointer">
                            <MdOutlineLocalShipping size={24} className="text-gray-400 group-hover:text-[#a58063] transition-colors" />
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter">Order tracking</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 group cursor-pointer">
                            <MdOutlineLoop size={24} className="text-gray-400 group-hover:text-[#a58063] transition-colors" />
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter">90 days return</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 group cursor-pointer">
                            <MdOutlineSecurity size={24} className="text-gray-400 group-hover:text-[#a58063] transition-colors" />
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-tighter">Money guarantee</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Accordion Section */}
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-16">
                <div className="border-t border-gray-200">
                    {/* Description */}
                    <div className="border-b border-gray-200">
                        <button
                            onClick={() => setActiveAccordion(activeAccordion === 'description' ? null : 'description')}
                            className="w-full py-5 flex items-center justify-between text-left hover:text-[#a58063] transition-colors cursor-pointer"
                        >
                            <span className="text-sm font-medium text-gray-800">Description</span>
                            <span className="text-xl text-gray-400 transition-transform duration-300">{activeAccordion === 'description' ? '−' : '+'}</span>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'description' ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="pb-8">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    {/* Product Image */}
                                    <div className="lg:col-span-1">
                                        <img
                                            src={product?.descriptionImage || assets.product_description_img}
                                            alt={product?.title}
                                            className="w-full max-w-[280px] rounded-[50%] object-cover"
                                        />
                                    </div>

                                    {/* Product Specifications & Washing */}
                                    <div className="lg:col-span-1">
                                        <h4 className="font-bold text-gray-800 mb-3">Product Specifications</h4>
                                        <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                            {product?.specifications?.intro || product?.description || "Care for fiber: 30% more recycled polyester. We label garments manufactured using environmentally friendly technologies and raw materials with the Join Life label."}
                                        </p>

                                        <h4 className="font-bold text-gray-800 mb-3">Washing Instructions</h4>
                                        <div className="space-y-2">
                                            {(product?.specifications?.washing || [
                                                "Iron maximum 100°C.",
                                                "Do not bleach/bleach.",
                                                "Do not dry clean."
                                            ]).map((instruction, idx) => (
                                                <div key={idx} className="flex items-center gap-3 text-sm text-gray-600">
                                                    <span className="text-gray-400">
                                                        {idx === 0 && '🔲'}
                                                        {idx === 1 && '⚠'}
                                                        {idx === 2 && '⊗'}
                                                    </span>
                                                    <span>{instruction}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Material & Wearing */}
                                    <div className="lg:col-span-1">
                                        <h4 className="font-bold text-gray-800 mb-3">Material</h4>
                                        <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                            {product?.specifications?.material || "The Green to Wear 2.0 standard aims to minimize the environmental impact of textile production. To this end, we have developed Inditex's The List program."}
                                        </p>

                                        <h4 className="font-bold text-gray-800 mb-3">Wearing</h4>
                                        <div className="text-sm text-gray-600 space-y-1">
                                            <p>Model is {product?.specifications?.wearing?.modelHeight || "1.84 m"} wearing</p>
                                            <p>Size {product?.specifications?.wearing?.size || "M"}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Additional info */}
                    <div className="border-b border-gray-200">
                        <button
                            onClick={() => setActiveAccordion(activeAccordion === 'additional' ? null : 'additional')}
                            className="w-full py-5 flex items-center justify-between text-left hover:text-[#a58063] transition-colors cursor-pointer"
                        >
                            <span className="text-sm font-medium text-gray-800">Additional info</span>
                            <span className="text-xl text-gray-400 transition-transform duration-300">{activeAccordion === 'additional' ? '−' : '+'}</span>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'additional' ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="pb-8">
                                <table className="w-full border-collapse">
                                    <tbody>
                                        <tr className="border-b border-gray-100 bg-gray-50">
                                            <td className="py-4 pl-4 pr-8 text-sm font-semibold text-gray-800 w-1/3">Vendor</td>
                                            <td className="py-4 text-sm text-gray-600">Jelwo</td>
                                        </tr>
                                        <tr className="border-b border-gray-100">
                                            <td className="py-4 pl-4 pr-8 text-sm font-semibold text-gray-800">Type</td>
                                            <td className="py-4 text-sm text-gray-600">{product?.category || "Jewelry"}</td>
                                        </tr>
                                        <tr className="border-b border-gray-100 bg-gray-50">
                                            <td className="py-4 pl-4 pr-8 text-sm font-semibold text-gray-800">Color</td>
                                            <td className="py-4 text-sm text-gray-600">
                                                {product?.colors?.map((color, idx) => (
                                                    <span key={idx} className="capitalize">
                                                        {color}{idx < product.colors.length - 1 ? ', ' : ''}
                                                    </span>
                                                )) || "Gold, Brown, Silver"}
                                            </td>
                                        </tr>
                                        <tr className="border-b border-gray-100">
                                            <td className="py-4 pl-4 pr-8 text-sm font-semibold text-gray-800">Sku</td>
                                            <td className="py-4 text-sm text-gray-600">{product?.meta?.sku || product?.sku || "445"}</td>
                                        </tr>
                                        <tr className="border-b border-gray-100 bg-gray-50">
                                            <td className="py-4 pl-4 pr-8 text-sm font-semibold text-gray-800">Barcode</td>
                                            <td className="py-4 text-sm text-gray-600">123456789</td>
                                        </tr>
                                        <tr className="border-b border-gray-100">
                                            <td className="py-4 pl-4 pr-8 text-sm font-semibold text-gray-800">Weight</td>
                                            <td className="py-4 text-sm text-gray-600">90.718 kg</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Return policies */}
                    <div className="border-b border-gray-200">
                        <button
                            onClick={() => setActiveAccordion(activeAccordion === 'return' ? null : 'return')}
                            className="w-full py-5 flex items-center justify-between text-left hover:text-[#a58063] transition-colors cursor-pointer"
                        >
                            <span className="text-sm font-medium text-gray-800">Return policies</span>
                            <span className="text-xl text-gray-400 transition-transform duration-300">{activeAccordion === 'return' ? '−' : '+'}</span>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'return' ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="pb-8 text-sm text-gray-600 leading-relaxed">
                                <p className="mb-4">
                                    Provided the conditions in our refund policy have been met, <span className="text-[#a58063]">refunds</span> will be processed using the original form of payment. You can <span className="text-[#a58063]">return</span> an item <span className="text-[#a58063]">purchased</span> online by posting it to us. Please contact customer service for return address. Please <span className="text-[#a58063]">note</span> that delivery costs will be excluded from the refund unless goods are <span className="text-[#a58063]">returned</span> in accordance with your statutory rights (e.g. they are faulty or not as ordered).
                                </p>
                                <ul className="list-disc list-inside space-y-2 mb-6 ml-4">
                                    <li>The items with the original receipt are <span className="text-[#a58063]">returned within</span> 30 days of purchase.</li>
                                    <li>Items must be in the original condition as purchased with all labels/tickets attached.</li>
                                </ul>
                                <p>
                                    Provided the conditions in our refund policy have been met, <span className="text-[#a58063]">refunds</span> will be processed using the original form of payment. You can <span className="text-[#a58063]">return</span> an item <span className="text-[#a58063]">purchased</span> online by posting it to us. Please contact customer service for return address. Please <span className="text-[#a58063]">note</span> that delivery costs will be excluded from the refund unless goods are <span className="text-[#a58063]">returned</span> in accordance with your statutory rights (e.g. they are faulty or not as ordered).
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Review */}
                    <div className="border-b border-gray-200">
                        <button
                            onClick={() => setActiveAccordion(activeAccordion === 'review' ? null : 'review')}
                            className="w-full py-5 flex items-center justify-between text-left hover:text-[#a58063] transition-colors cursor-pointer"
                        >
                            <span className="text-sm font-medium text-gray-800">Review</span>
                            <span className="text-xl text-gray-400 transition-transform duration-300">{activeAccordion === 'review' ? '−' : '+'}</span>
                        </button>
                        <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${activeAccordion === 'review' ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                            <div className="pb-8">
                                {/* Customer Reviews Header */}
                                <h3 className="text-xl font-semibold text-gray-800 text-center mb-8">Customer Reviews</h3>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                                    {/* Overall Rating */}
                                    <div className="flex flex-col items-center lg:items-start">
                                        <div className="flex text-yellow-400 mb-2">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} size={16} />
                                            ))}
                                        </div>
                                        <p className="text-sm text-[#a58063] mb-1">5.00 out of 5</p>
                                        <p className="text-xs text-gray-500 flex items-center gap-1">
                                            Based on {product?.reviewCount || 1} review
                                            <span className="text-[#a58063]">✓</span>
                                        </p>
                                    </div>

                                    {/* Rating Bars */}
                                    <div className="space-y-2">
                                        {[5, 4, 3, 2, 1].map((stars) => (
                                            <div key={stars} className="flex items-center gap-2">
                                                <div className="flex text-yellow-400">
                                                    {[...Array(5)].map((_, i) => (
                                                        i < stars ? <FaStar key={i} size={12} /> : <FaRegStar key={i} size={12} />
                                                    ))}
                                                </div>
                                                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full ${stars === 5 ? 'bg-gray-800 w-full' : 'bg-[#d4e9d6] w-0'}`}
                                                    ></div>
                                                </div>
                                                <span className="text-xs text-gray-500 w-4">{stars === 5 ? 1 : 0}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Write Review Button */}
                                    <div className="flex justify-center lg:justify-end items-start">
                                        <button
                                            onClick={() => setShowReviewForm(!showReviewForm)}
                                            className="bg-[#a58063] text-white px-8 py-3 rounded-full text-sm font-medium uppercase tracking-wider hover:bg-[#8a6a52] transition-colors cursor-pointer"
                                        >
                                            {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                                        </button>
                                    </div>
                                </div>

                                {/* Review Form */}
                                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showReviewForm ? 'max-h-[1000px] opacity-100 mb-12' : 'max-h-0 opacity-0'}`}>
                                    <div className="max-w-2xl mx-auto">
                                        <h3 className="text-xl font-bold text-gray-600 text-center mb-6">Write a review</h3>

                                        {/* Reference Image Layout */}
                                        <div className="space-y-6">
                                            {/* Rating */}
                                            <div className="text-center space-y-2">
                                                <label className="block text-gray-500 text-sm">Rating</label>
                                                <div className="flex justify-center text-yellow-400 gap-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <span key={i} onClick={() => handleRatingChange(i + 1)}>
                                                            {i < reviewForm.rating ? (
                                                                <FaStar size={24} className="cursor-pointer hover:scale-110 transition-transform" />
                                                            ) : (
                                                                <FaRegStar size={24} className="cursor-pointer hover:scale-110 transition-transform" />
                                                            )}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Review Title */}
                                            <div className="space-y-2">
                                                <label className="block text-center text-gray-500 text-sm">Review Title (100)</label>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    value={reviewForm.title}
                                                    onChange={handleReviewChange}
                                                    placeholder="Give your review a title"
                                                    className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-[#a58063] placeholder-gray-400"
                                                />
                                            </div>

                                            {/* Review Content */}
                                            <div className="space-y-2">
                                                <label className="block text-center text-gray-500 text-sm">Review content</label>
                                                <textarea
                                                    rows="4"
                                                    name="content"
                                                    value={reviewForm.content}
                                                    onChange={handleReviewChange}
                                                    placeholder="Start writing here..."
                                                    className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-[#a58063] placeholder-gray-400 resize-none"
                                                ></textarea>
                                            </div>

                                            {/* Picture/Video */}
                                            <div className="space-y-2">
                                                <label className="block text-center text-gray-500 text-sm">Picture/Video (optional)</label>
                                                <div className="flex justify-center">
                                                    <div className="w-24 h-24 border border-gray-200 flex items-center justify-center cursor-pointer hover:border-[#a58063] transition-colors">
                                                        <FaCloudUploadAlt size={24} className="text-gray-400" />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Display Name */}
                                            <div className="space-y-2">
                                                <label className="block text-center text-gray-500 text-sm">Display name</label>
                                                <input
                                                    type="text"
                                                    name="displayName"
                                                    value={reviewForm.displayName}
                                                    onChange={handleReviewChange}
                                                    placeholder="Display name"
                                                    className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-[#a58063] placeholder-gray-400"
                                                />
                                            </div>

                                            {/* Email Address */}
                                            <div className="space-y-2">
                                                <label className="block text-center text-gray-500 text-sm">Email address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={reviewForm.email}
                                                    onChange={handleReviewChange}
                                                    placeholder="Your email address"
                                                    className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-[#a58063] placeholder-gray-400"
                                                />
                                            </div>

                                            {/* Disclaimer */}
                                            <p className="text-xs text-gray-500 text-center leading-relaxed px-4">
                                                How we use your data: We'll only contact you about the review you left, and only if necessary. By submitting your review, you agree to Judge.me's <span className="font-bold">terms</span>, <span className="font-bold">privacy</span> and <span className="font-bold">content</span> policies.
                                            </p>

                                            {/* Form Buttons */}
                                            <div className="flex justify-center gap-4 pt-4">
                                                <button
                                                    onClick={() => setShowReviewForm(false)}
                                                    className="bg-[#a58063] text-white px-8 py-3 rounded-full text-sm font-medium uppercase tracking-wider hover:bg-[#8a6a52] transition-colors cursor-pointer w-48"
                                                >
                                                    Cancel Review
                                                </button>
                                                <button
                                                    onClick={handleSubmitReview}
                                                    className="bg-[#a58063] text-white px-8 py-3 rounded-full text-sm font-medium uppercase tracking-wider hover:bg-[#8a6a52] transition-colors cursor-pointer w-48"
                                                >
                                                    Submit Review
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="border-b border-gray-200 mt-12 mb-8"></div>
                                </div>

                                {/* Sort Dropdown */}
                                <div className="flex items-center gap-2 mb-6 border-t border-gray-100 pt-6">
                                    <span className="text-sm font-medium text-gray-800">Most Recent</span>
                                    <span className="text-gray-400">▼</span>
                                </div>

                                {/* Reviews List */}
                                <div className="space-y-6">
                                    {reviews.length > 0 ? (
                                        reviews.map((review) => (
                                            <div key={review.id} className="border-l-2 border-gray-200 pl-6">
                                                <div className="flex items-center justify-between mb-3">
                                                    <div className="flex text-yellow-400">
                                                        {[...Array(5)].map((_, i) => (
                                                            i < review.rating ? <FaStar key={i} size={14} /> : <FaRegStar key={i} size={14} />
                                                        ))}
                                                    </div>
                                                    <span className="text-xs text-gray-400">{review.date}</span>
                                                </div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                                                        <span className="text-xs">👤</span>
                                                    </div>
                                                    <span className="text-sm text-gray-600 font-medium">{review.displayName}</span>
                                                </div>
                                                <h5 className="font-bold text-gray-800 mb-1">{review.title}</h5>
                                                <p className="text-sm text-gray-600">{review.content}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="border-l-2 border-gray-200 pl-6 text-gray-500 italic">
                                            No reviews yet. Be the first to write a review!
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* New Woman Fashion Arrivals Section */}
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-24 mb-16">
                {/* Row 1: Image Left, Text Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-50 overflow-hidden">
                    <div className="w-full h-full min-h-[400px]">
                        <img
                            src={assets.woman_fasion_arrive_img1}
                            alt="Fashion Arrival"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col justify-center items-start p-8 md:p-16 lg:p-24 bg-white">
                        <h2 className="text-3xl lg:text-4xl text-gray-800 font-normal mb-6 libre-baskerville-italic leading-tight">
                            New woman fashion <br /> arrivals
                        </h2>
                        <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
                            As part of our mission create space for women to express their sensuality without shame fear or the patriarchal gaze we're asking women to invite us into their most intimate space.
                        </p>
                        <button
                            onClick={() => navigate('/collection')}
                            className="bg-[#a58063] text-white px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#8e6d54] transition-all transform hover:scale-105 cursor-pointer"
                        >
                            SHOP NOW
                        </button>
                    </div>
                </div>

                {/* Row 2: Text Left, Image Right */}
                <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-50 overflow-hidden mt-0">
                    <div className="flex flex-col justify-center items-start p-8 md:p-16 lg:p-24 bg-white order-2 md:order-1">
                        <h2 className="text-3xl lg:text-4xl text-gray-800 font-normal mb-6 libre-baskerville-italic leading-tight">
                            I make clothes make <br /> fashion
                        </h2>
                        <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
                            As part of our mission create space for women to express their sensuality without shame fear or the patriarchal gaze we're asking women to invite us into their most intimate space.
                        </p>
                        <button
                            onClick={() => navigate('/collection')}
                            className="bg-[#a58063] text-white px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-[#8e6d54] transition-all transform hover:scale-105 cursor-pointer"
                        >
                            SHOP NOW
                        </button>
                    </div>
                    <div className="w-full h-full min-h-[400px] order-1 md:order-2">
                        <img
                            src={assets.woman_fasion_arrive_img2}
                            alt="Fashion Philosophy"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Recommended Products Section */}
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-24 mb-16">
                <div className="text-center mb-12">
                    <p className="text-[#a58063] text-sm font-bold tracking-[0.2em] uppercase mb-4">YOU MIGHT ALSO LIKE</p>
                    <h2 className="text-3xl md:text-4xl text-gray-800 font-normal libre-baskerville-italic">Recommended product</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {popularProducts && popularProducts.filter(p => [1010, 1011, 1007, 1012].includes(p.id))
                        .sort((a, b) => {
                            const order = [1010, 1011, 1007, 1012];
                            return order.indexOf(a.id) - order.indexOf(b.id);
                        })
                        .map((item) => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                </div>
            </div>
            {/* Size Guide Modal */}
            {showSizeGuide && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-pointer" onClick={() => setShowSizeGuide(false)}></div>
                    <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl animate-fadeIn">
                        {/* Close Button */}
                        <button
                            onClick={() => setShowSizeGuide(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10 cursor-pointer"
                        >
                            <FaPlus className="rotate-45" size={20} />
                        </button>

                        <div className="p-8 md:p-12">
                            <h2 className="text-2xl md:text-3xl text-gray-800 font-normal text-center mb-10 libre-baskerville-italic">Size guide</h2>

                            {/* Size Table */}
                            <div className="overflow-x-auto mb-12">
                                <table className="w-full text-center border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50 border-y border-gray-100">
                                            <th className="py-4 px-2 text-xs font-bold text-gray-900 uppercase tracking-tighter">Size</th>
                                            <th className="py-4 px-2 text-xs font-bold text-gray-900 uppercase tracking-tighter">US</th>
                                            <th className="py-4 px-2 text-xs font-bold text-gray-900 uppercase tracking-tighter">Bust</th>
                                            <th className="py-4 px-2 text-xs font-bold text-gray-900 uppercase tracking-tighter">Waist</th>
                                            <th className="py-4 px-2 text-xs font-bold text-gray-900 uppercase tracking-tighter">Low Hip</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm text-gray-600">
                                        {[
                                            ['XS', '2', '32', '24 - 25', '33 - 34'],
                                            ['S', '4', '34 - 35', '26 - 27', '35 - 36'],
                                            ['M', '6', '36 - 37', '28 - 29', '38 - 40'],
                                            ['L', '8', '38 - 39', '30 - 31', '42 - 44'],
                                            ['XL', '10', '40 - 41', '32 - 33', '45 - 47'],
                                            ['XXL', '12', '42 - 43', '34 - 35', '48 - 50'],
                                        ].map(([size, us, bust, waist, hip], idx) => (
                                            <tr key={size} className="border-b border-gray-50 last:border-none">
                                                <td className="py-4 font-semibold text-gray-800">{size}</td>
                                                <td className="py-4">{us}</td>
                                                <td className="py-4">{bust}</td>
                                                <td className="py-4">{waist}</td>
                                                <td className="py-4">{hip}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* How to measure section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-6">How to measure</h3>
                                    <div className="flex flex-col gap-6">
                                        <div className="flex flex-col gap-2">
                                            <p className="text-sm font-bold text-gray-900">1. Chest</p>
                                            <p className="text-sm text-gray-500 leading-relaxed">Measure under your arms around the fullest part of your chest.</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <p className="text-sm font-bold text-gray-900">2. Waist</p>
                                            <p className="text-sm text-gray-500 leading-relaxed">Measure around your natural waistline, keeping the tape a bit loose.</p>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <p className="text-sm font-bold text-gray-900">3. Low hip</p>
                                            <p className="text-sm text-gray-500 leading-relaxed">With your feet together measure around the fullest part of your hips/rear.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-6 flex items-center justify-center">
                                    <img
                                        src={sizeImg}
                                        alt="How to measure diagram"
                                        className="w-full max-w-[400px] h-auto object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Ask a Question Modal */}
            {showQuestionModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-pointer" onClick={() => setShowQuestionModal(false)}></div>
                    <div className="relative bg-white w-full max-w-md rounded-lg shadow-2xl animate-fadeIn overflow-hidden">
                        {/* Close Button */}
                        <button
                            onClick={() => setShowQuestionModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10 cursor-pointer"
                        >
                            <FaPlus className="rotate-45" size={20} />
                        </button>

                        <div className="p-8 md:p-10">
                            <h2 className="text-xl md:text-2xl text-gray-800 font-bold text-center mb-10">Ask a question</h2>

                            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowQuestionModal(false); alert("Question submitted!"); }}>
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your name*"
                                        required
                                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#a58063] transition-colors"
                                        value={questionForm.name}
                                        onChange={(e) => setQuestionForm({ ...questionForm, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        placeholder="Your phone number"
                                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#a58063] transition-colors"
                                        value={questionForm.phone}
                                        onChange={(e) => setQuestionForm({ ...questionForm, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Your email*"
                                        required
                                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#a58063] transition-colors"
                                        value={questionForm.email}
                                        onChange={(e) => setQuestionForm({ ...questionForm, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <textarea
                                        placeholder="Your message*"
                                        required
                                        rows="4"
                                        className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#a58063] transition-colors resize-none"
                                        value={questionForm.message}
                                        onChange={(e) => setQuestionForm({ ...questionForm, message: e.target.value })}
                                    />
                                </div>

                                <p className="text-[10px] text-gray-400 font-medium">* Required fields</p>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        className="w-full bg-[#a58063] text-white py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#8a6a52] transition-colors cursor-pointer"
                                    >
                                        SUBMIT NOW
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Share Modal */}
            {showShareModal && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-pointer" onClick={() => setShowShareModal(false)}></div>
                    <div className="relative bg-white w-full max-w-md rounded-lg shadow-2xl animate-fadeIn overflow-hidden">
                        {/* Close Button */}
                        <button
                            onClick={() => setShowShareModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10 cursor-pointer"
                        >
                            <FaPlus className="rotate-45" size={20} />
                        </button>

                        <div className="p-8 md:p-10">
                            <h2 className="text-xl font-bold text-gray-800 mb-6">Copy link</h2>

                            <div className="flex mb-8">
                                <div className="flex-1 border border-gray-200 border-r-0 rounded-l-md px-4 py-3 text-sm text-gray-500 overflow-hidden whitespace-nowrap text-ellipsis bg-gray-50">
                                    {window.location.href}
                                </div>
                                <button
                                    onClick={handleCopyLink}
                                    className="bg-[#a58063] text-white px-6 py-3 rounded-r-md text-sm font-bold transition-colors hover:bg-[#8a6a52] cursor-pointer"
                                >
                                    {copySuccess ? 'Copied!' : 'Copy'}
                                </button>
                            </div>

                            <div className="flex flex-col gap-4">
                                <span className="text-sm font-bold text-gray-800">Share</span>
                                <div className="flex gap-6">
                                    <button className="text-gray-600 hover:text-[#1877F2] transition-colors cursor-pointer">
                                        <FaFacebookF size={20} />
                                    </button>
                                    <button className="text-gray-600 hover:text-black transition-colors cursor-pointer">
                                        <FaXTwitter size={20} />
                                    </button>
                                    <button className="text-gray-600 hover:text-[#26A5E4] transition-colors cursor-pointer">
                                        <FaTelegramPlane size={20} />
                                    </button>
                                    <button className="text-gray-600 hover:text-[#E60023] transition-colors cursor-pointer">
                                        <FaPinterestP size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetailsPage;
