import React from 'react';

import Image from "next/image";
import { FiBell, FiArchive, FiTrash2 } from "react-icons/fi";
import Link from 'next/link';


const ShowDetalsPage = async ({ params }) => {
    const { id } = await params;

    // console.log(id);
    const res = await fetch(`http://localhost:3000/data.json`);
    const data = await res.json();
    
    const singleData = data.find(item => item.id === parseInt(id));
    console.log(singleData);

    return (
        <div className='mt-[100px]'>

            {singleData && <div className=' ' key={singleData.id}>
                <div className="max-w-7xl mx-auto p-6  min-h-screen">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">

                        {/* Left Profile Card */}
                        <div className="space-y-4">
                            <div className="bg-white rounded-2xl shadow-sm border p-6 text-center">
                                <img
                                    src={singleData.picture}
                                    alt={singleData.name}
                                    className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-gray-100"
                                />

                                <h2 className="text-2xl font-bold text-gray-800 mt-4">
                                    {singleData.name}
                                </h2>

                                <span
                                    className={`inline-block mt-3 px-3 py-1 text-xs rounded-full text-white ${singleData.status === "Overdue"
                                        ? "bg-red-500"
                                        : singleData.status === "Almost Due"
                                            ? "bg-yellow-500"
                                            : "bg-green-600"
                                        }`}
                                >
                                    {singleData.status}
                                </span>

                                <div className="mt-3 flex justify-center gap-2 flex-wrap">
                                    {singleData.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <p className="italic text-gray-500 mt-5 text-sm leading-6">
                                    {singleData.bio}
                                </p>

                                <p className="text-sm text-gray-400 mt-2">
                                    Preferred: email
                                </p>
                            </div>

                            {/* Action Left Buttons */}
                            <div className="space-y-3">
                                <button className="w-full bg-white border border-gray-400 rounded-xl text-black py-3 hover:bg-gray-50 transition flex items-center justify-center gap-2">
                                    <FiBell className="text-[20px]" />
                                    <span>Snooze 2 Weeks</span>
                                </button>

                                <button className="w-full bg-white border border-gray-400 rounded-xl py-3 text-black hover:bg-gray-50 transition flex items-center justify-center gap-2">
                                    <FiArchive className="text-[20px]" />
                                    <span>Archive</span>
                                </button>

                                <button className="w-full bg-white border rounded-xl py-3 text-red-500 hover:bg-red-50 transition flex items-center justify-center gap-2">
                                    <FiTrash2 className="text-[20px]" />
                                    <span>Delete</span>
                                </button>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="lg:col-span-3 space-y-5">

                            {/* Top Stats */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                                <div className="bg-white rounded-2xl shadow-sm border p-6 text-center">
                                    <h2 className="text-4xl font-bold text-[#1f5b4a]">
                                        {singleData.days_since_contact}
                                    </h2>
                                    <p className="text-gray-500 mt-2">Days Since Contact</p>
                                </div>

                                <div className="bg-white rounded-2xl shadow-sm border p-6 text-center">
                                    <h2 className="text-4xl font-bold text-[#1f5b4a]">
                                        {singleData.goal}
                                    </h2>
                                    <p className="text-gray-500 mt-2">Goal (Days)</p>
                                </div>

                                <div className="bg-white rounded-2xl shadow-sm border p-6 text-center">
                                    <h2 className="text-3xl font-bold text-[#1f5b4a]">
                                        {singleData.next_due_date}
                                    </h2>
                                    <p className="text-gray-500 mt-2">Next Due</p>
                                </div>
                            </div>

                            {/* Goal Card */}
                            <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8 flex justify-between items-center">
                                <div>
                                    <h2 className="text-2xl font-semibold text-[#1f5b4a]">
                                        Relationship Goal
                                    </h2>

                                    <p className="text-gray-500 mt-2">
                                        Connect every{" "}
                                        <span className="font-bold text-gray-800">
                                            {singleData.goal} days
                                        </span>
                                    </p>
                                </div>

                                <button className="px-4 py-2 border border-gray-400 text-black rounded-lg hover:bg-gray-100 transition ">
                                    Edit
                                </button>
                            </div>

                            {/* Quick Check-In */}
                            <div className="bg-white rounded-2xl shadow-sm border p-6">
                                <h2 className="text-2xl font-semibold text-[#1f5b4a] mb-4">
                                    Quick Check-In
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <button className="border cursor-pointer rounded-xl border-gray-400 p-6 hover:bg-gray-100 text-black text-lg">
                                        <Image className=' mx-auto'
                                            src="/call.png"
                                            alt="You pic"
                                            width={30}
                                            height={30}
                                        />   <br /> Call
                                    </button>

                                    <button className="border cursor-pointer rounded-xl border-gray-400 p-6 hover:bg-gray-100 text-black text-lg">
                                        <Image className=' mx-auto'
                                            src="/text.png"
                                            alt="You pic"
                                            width={30}
                                            height={30}
                                        />  <br /> Text
                                    </button>

                                    <button className="border cursor-pointer rounded-xl border-gray-400 p-6 hover:bg-gray-100 text-black text-lg">
                                        <Image className=' mx-auto'
                                            src="/video.png"
                                            alt="You pic"
                                            width={30}
                                            height={30}
                                        />  <br /> Video
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>}
        </div>
    );
};

export default ShowDetalsPage;