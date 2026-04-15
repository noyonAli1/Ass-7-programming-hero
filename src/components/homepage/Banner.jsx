import React from 'react';
import Link from "next/link";
// import data from "/public/data.json";
const home = async () => {
    const response = await fetch("http://localhost:3000/data.json");
    const data = await response.json();
    console.log(data);
    
 
    
    return (
        <div>
            <div className="max-w-4xl mx-auto   text-[#1F2937] py-10 px-6 text-center rounded-md ">
               
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
                    Friends to keep close in your life
                </h1>

                <p className="mt-4 text-sm md:text-base text-gray-500 max-w-2xl mx-auto">
                    Your personal shelf of meaningful connections. Browse, tend, and nurture
                    the relationships that matter most.
                </p>

                <button className=" mt-6 px-5 py-2 bg-[#1f5b4a] text-white rounded-md hover:bg-[#174739] transition duration-300">
                    + Add a Friend
                </button>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-10 w-[90%]">

                <div className="bg-white shadow-sm rounded-xl p-6 text-center border">
                    <h2 className="text-4xl font-bold text-[#1f5b4a]">{data.length}</h2>
                    <p className="mt-2 text-gray-500">Total Friends</p>
                </div>

                <div className="bg-white shadow-sm rounded-xl p-6 text-center border">
                    <h2 className="text-4xl font-bold text-[#1f5b4a]">3</h2>
                    <p className="mt-2 text-gray-500">On Track</p>
                </div>

                <div className="bg-white shadow-sm rounded-xl p-6 text-center border">
                    <h2 className="text-4xl font-bold text-[#1f5b4a]">6</h2>
                    <p className="mt-2 text-gray-500">Need Attention</p>
                </div>

                <div className="bg-white shadow-sm rounded-xl p-6 text-center border">
                    <h2 className="text-4xl font-bold text-[#1f5b4a]">12</h2>
                    <p className="mt-2 text-gray-500">Interactions This Month</p>
                </div>

            </div>

                 
           <div className='mt-[100px] border-t border-gray-400 pt-10 container mx-auto'>
                <h2 className='text-black container mx-auto font-semibold text-[30px]'>Your Friends</h2>  
             <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 ">
               
                {data.map((friend) => (
                    <Link href={`/friends/${friend.id}`}
                        key={friend.id}
                        className="bg-[#FFFFFF] border border-gray-200   rounded-xl shadow-sm  p-6 text-center lg:w-full max-w-sm mx-auto w-[90%] "
                    >
                        <img
                            src={friend.picture}
                            alt={friend.name}
                            className="w-16 h-16 rounded-full mx-auto object-cover"
                        />

                        <h2 className="mt-4 text-xl font-semibold text-gray-800">
                            {friend.name}
                        </h2>

                        <p className="text-sm text-gray-400 mt-1">
                            {friend.days_since_contact}d ago
                        </p>

                        {/* Tags */}
                        <div className="flex justify-center gap-2 mt-3 flex-wrap">
                            {friend.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700 uppercase"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Status ....... */}
                        <div className="mt-3 flex justify-center">
                            <span
                                className={`px-3 py-1 text-xs rounded-full text-white ${friend.status === "Overdue"
                                    ? "bg-red-500"
                                    : friend.status === "Almost Due" ? "bg-yellow-500" : "bg-[#1f5b4a]"}`}
                            >
                                {friend.status}
                            </span>
                        </div>
                        {/* <Link href={`/home/${friend.id}`} className="mt-4 inline-block px-4 py-2 bg-[#1f5b4a] text-white rounded-md hover:bg-[#174739] transition duration-300">Dutles</Link> */}
                    </Link>
                ))}
            </div>
           </div>


        </div>
    );
};

export default home;