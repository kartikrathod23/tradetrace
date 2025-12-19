import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="w-[100vw] py-4 text-center bg-gradient-to-br from-[#f7fafd] via-white to-[#f7fafd]">
            <div className="w-full mx-auto px-4">
                <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
                    <span className="text-gray-900">Understand Your</span>
                    <br />
                    <span className="text-blue-600">Trading Psychology</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 mb-8">
                    Upload your trades. Discover your patterns. Improve your results.<br />
                    TradeTrace helps retail investors identify and reduce psychological trading biases.
                </p>
                <div className="flex justify-center gap-4">
                    <Link to={"/signup"}>
                        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow hover:bg-blue-700 transition">
                            Get Started
                        </button>
                    </Link>

                    <Link to={"/login"}>
                        <button className="bg-white border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold shadow hover:bg-blue-50 transition">
                            View Demo
                        </button>
                    </Link>
                </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8 bg-white rounded-3xl shadow-md px-8 py-8 max-w-5xl mx-auto mt-10">
                {/* Left: Icon and Text */}
                <div className="flex-1 flex items-start gap-4">
                    <div className="bg-blue-100 rounded-xl p-4 flex items-center justify-center">
                        {/* Replace with your SVG or icon */}
                        <svg width="40" height="40" fill="none" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" fill="#2563eb" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Mirror Your Trading Behavior</h2>
                        <p className="text-gray-600 text-lg">
                            Advanced AI analyzes your trading patterns to identify cognitive biases that impact your performance.
                        </p>
                    </div>
                </div>
                {/* Right: Gradient Card */}
                <div className="flex-1 bg-gradient-to-r from-blue-500 to-green-400 rounded-2xl p-8 text-white flex flex-col justify-between min-w-[320px] max-w-[400px]">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-base">Overtrading Bias</span>
                        <span className="bg-white bg-opacity-20 rounded px-3 py-1 text-sm font-medium">High Risk</span>
                    </div>
                    <div className="text-2xl font-bold mb-1">73% of trades affected</div>
                    <div className="text-base opacity-90">Reduce by 45% this month</div>
                </div>
            </div>
        </section>
    );
};

export default Hero;