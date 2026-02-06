import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from './PageHeader';

const Account = () => {
    return (
        <div className="w-full">
            <PageHeader title="Account" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="max-w-[480px] mx-auto">
                    {/* Header */}
                    <h2 className="text-4xl text-center font-serif text-[#1a1a1a] mb-12">
                        Login account
                    </h2>

                    {/* Form */}
                    <form className="flex flex-col gap-6">
                        {/* Email Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">Email address</label>
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">Password</label>
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                            />
                        </div>

                        {/* Buttons & Links */}
                        <div className="mt-4 flex flex-col items-center gap-8">
                            <div className="w-full flex items-center justify-between">
                                <button
                                    type="submit"
                                    className="bg-[#a58063] hover:bg-[#8e6d52] text-white px-10 py-3.5 rounded-full text-[13px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-pointer"
                                >
                                    Sign In
                                </button>

                                <Link
                                    to="/forgot-password"
                                    className="text-gray-500 hover:text-gray-800 text-[15px] underline decoration-gray-300 underline-offset-4 transition-colors cursor-pointer"
                                >
                                    Forgot your password?
                                </Link>
                            </div>

                            <Link
                                to="/create-account"
                                className="bg-[#a58063] hover:bg-[#8e6d52] text-white px-10 py-3.5 rounded-full text-[13px] font-bold uppercase tracking-widest transition-colors duration-300 mt-2 cursor-pointer inline-block text-center"
                            >
                                Create Account
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Account;
