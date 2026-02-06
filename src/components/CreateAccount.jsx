import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from './PageHeader';

const CreateAccount = () => {
    const [agreed, setAgreed] = useState(false);

    return (
        <div className="w-full">
            <PageHeader title="Create Account" />

            <div className="max-w-[1400px] mx-auto px-5 py-16 md:py-24">
                <div className="max-w-[480px] mx-auto text-center">
                    {/* Header */}
                    <h2 className="text-4xl font-serif text-[#1a1a1a] mb-12">
                        Create account
                    </h2>

                    {/* Form */}
                    <form className="flex flex-col gap-6 text-left">
                        {/* First Name */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">First name</label>
                            <input
                                type="text"
                                placeholder="First name"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Last Name */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">Last name</label>
                            <input
                                type="text"
                                placeholder="Last name"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Email Address */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">Email address</label>
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-2">
                            <label className="text-gray-500 text-[15px]">Password</label>
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full h-[52px] px-4 border border-gray-200 outline-none focus:border-gray-400 transition-colors text-gray-700 text-[15px] placeholder:text-gray-400"
                                required
                            />
                        </div>

                        {/* Terms and Condition */}
                        <div className="flex items-center gap-3 mt-2">
                            <input
                                type="checkbox"
                                id="terms"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                                className="w-5 h-5 border-gray-200 rounded cursor-pointer accent-[#a58063]"
                            />
                            <label htmlFor="terms" className="text-gray-500 text-[15px] cursor-pointer">
                                I have read and agree with the <span className="underline decoration-gray-300 underline-offset-4">Terms and condition</span>
                            </label>
                        </div>

                        {/* Buttons */}
                        <div className="mt-6 flex flex-col items-start gap-4">
                            <button
                                type="submit"
                                disabled={!agreed}
                                className={`px-10 py-3.5 rounded-full text-[13px] font-bold uppercase tracking-widest transition-colors duration-300 ${agreed
                                        ? "bg-[#a58063] hover:bg-[#8e6d52] text-white cursor-pointer"
                                        : "bg-gray-300 text-white cursor-not-allowed"
                                    }`}
                            >
                                CREATE
                            </button>

                            <Link
                                to="/account"
                                className="text-gray-500 hover:text-gray-800 text-[15px] underline decoration-gray-300 underline-offset-4 transition-colors cursor-pointer"
                            >
                                Back to Login
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateAccount;
