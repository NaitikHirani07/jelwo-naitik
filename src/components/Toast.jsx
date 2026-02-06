import React from 'react';
import { useShop } from '../context/ShopContext';
import { FaCheckCircle, FaInfoCircle, FaTimesCircle, FaTimes } from 'react-icons/fa';

const Toast = () => {
    const { toast, setToast } = useShop();

    if (!toast.show) return null;

    const getIcon = () => {
        switch (toast.type) {
            case 'success': return <FaCheckCircle className="text-emerald-500" />;
            case 'info': return <FaInfoCircle className="text-amber-500" />;
            case 'error': return <FaTimesCircle className="text-rose-500" />;
            default: return null;
        }
    };

    const getBgColor = () => {
        switch (toast.type) {
            case 'success': return 'border-emerald-100 bg-emerald-50';
            case 'info': return 'border-amber-100 bg-amber-50';
            case 'error': return 'border-rose-100 bg-rose-50';
            default: return 'border-gray-100 bg-white';
        }
    };

    return (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[2000] animate-fadeIn">
            <div className={`flex items-center gap-3 px-6 py-4 rounded-xl border shadow-xl ${getBgColor()} min-w-[320px]`}>
                <div className="text-xl">
                    {getIcon()}
                </div>
                <p className="flex-1 text-sm font-bold text-gray-800 uppercase tracking-widest leading-none">
                    {toast.message}
                </p>
                <button
                    onClick={() => setToast({ ...toast, show: false })}
                    className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                    <FaTimes size={14} />
                </button>
            </div>
        </div>
    );
};

export default Toast;
