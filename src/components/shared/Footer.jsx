import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from 'next/link';

const FooterPage = () => {
    return (
        <footer className="bg-[#1f5b4a] text-white mt-16">
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">

                {/* Top Content */}
                <div className="text-center space-y-5">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        KeenKeeper
                    </h1>

                    <p className="text-sm md:text-base text-gray-200 max-w-2xl mx-auto">
                        Your personal shelf of meaningful connections. Browse, tend, and
                        nurture the relationships that matter most.
                    </p>

                    <div className="pt-3">
                        <h3 className="text-lg font-semibold mb-4">Social Links</h3>

                        <div className="flex justify-center gap-4">
                            <a
                                href="#"
                                className="w-11 h-11 rounded-full bg-white text-[#1f5b4a] flex items-center justify-center hover:scale-110 transition duration-300"
                            >
                                <FaInstagram size={25} />
                            </a>

                            <Link
                                href="#"
                                className="w-11 h-11 rounded-full bg-white text-[#1f5b4a] flex items-center justify-center hover:scale-110 transition duration-300"
                            >
                                < FaFacebook size={25}/>
                            </Link>

                            <Link
                                href="#"
                                className="w-11 h-11 rounded-full bg-white text-[#1f5b4a] flex items-center justify-center hover:scale-110 transition duration-300"
                            >
                                <FaXTwitter />
                                
                            </Link>

                          
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-300">
                    <p>© 2026 KeenKeeper. All rights reserved.</p>

                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition">Privacy Policy</a>

                        <a href="#" className="hover:text-white transition">Terms of Service</a>

                        <a href="#" className="hover:text-white transition">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default FooterPage;