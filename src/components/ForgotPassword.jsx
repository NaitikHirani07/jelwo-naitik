import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from './PageHeader';

const ForgotPassword = () => {
    return (
        <div className="w-full">
            <PageHeader title="Account" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="max-w-[480px] mx-auto text-center">
                    {/* Header */}
                    <h2 className="text-4xl font-serif text-[#1a1a1a] mb-2">
                        Reset your password
                    </h2>
                    <p className="text-gray-500 text-[15px] mb-12">
                        We will send you an email to reset your password.
                    </p>

                    {/* Form */}
                    <form className="flex flex-col gap-6 text-left">
                        {/* Email Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">Email address</label>
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Buttons & Links */}
                        <div className="mt-4 flex items-center justify-between">
                            <button
                                type="submit"
                                className="bg-[#a58063] hover:bg-[#8e6d52] text-white px-10 py-3.5 rounded-full text-[13px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer"
                            >
                                SUBMIT
                            </button>

                            <Link
                                to="/account"
                                className="text-gray-500 hover:text-gray-800 text-[15px] underline decoration-gray-300 underline-offset-4 transition-colors cursor-pointer"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
