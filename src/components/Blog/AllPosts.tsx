"use client";

import React, { useState } from 'react';

// --- Icon Components (Saare icons yahaan hain) ---
const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-500">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-500 hover:text-blue-600">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);

const TwitterIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-500 hover:text-sky-500">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
    </svg>
);

const LinkedinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-gray-500 hover:text-blue-700">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
    </svg>
);

const ArrowRightIcon = ({ className }: { className: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);


// --- Reusable UI Components ---

// Category Item for Sidebar with Animation
const CategoryItem = ({ category }: { category: string }) => {
    const [isShooting, setIsShooting] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        if (isShooting) return;
        setIsShooting(true);
        setTimeout(() => {
            setIsShooting(false);
        }, 500);
    };

    return (
        <li className="font-semibold">
            <a href="#" onClick={handleClick} className="flex items-center justify-between py-2.5 px-3 rounded-md transition-colors duration-200 hover:bg-white/50 text-slate-700 hover:text-green-700">
                <span>{category}</span>
                <ArrowRightIcon className={`h-4 w-4 transition-all duration-500 ease-in-out ${isShooting ? 'transform translate-x-8 opacity-0' : 'transform translate-x-0 opacity-100'}`} />
            </a>
        </li>
    );
};

// Blog Post Card
const BlogPostCard = ({ post }: { post: { image: string; title: string; author: { avatar: string; name: string; }; date: string; } }) => (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
        <img src={post.image} alt={post.title} className="w-full h-48 object-cover flex-shrink-0" />
        <div className="p-5 flex flex-col flex-grow">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{post.title}</h3>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
                <div className="flex items-center">
                    <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full mr-3" />
                    <div>
                        <p className="text-sm font-medium text-gray-700">By {post.author.name}</p>
                        <p className="text-xs text-gray-500">{post.date}</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <a href="#" className="transition-transform duration-200 hover:scale-110"><FacebookIcon /></a>
                    <a href="#" className="transition-transform duration-200 hover:scale-110"><TwitterIcon /></a>
                    <a href="#" className="transition-transform duration-200 hover:scale-110"><LinkedinIcon /></a>
                </div>
            </div>
        </div>
    </div>
);


// --- MAIN CONTENT COMPONENT (Sidebar + AllPosts) ---
export default function BlogContent() {
    const categories = [
        'Apps', 'BI Blogs', 'Cloud Computing', 'Data Analytics', 'Data Visualization', 'Design',
        'Drones', 'Generative AI', 'Healthcare', 'IT Staff Augmentation', 'Oil and Gas',
        'SF Blogs', 'Web Application'
    ];

    const allPosts = [
        {
            title: 'Discover How Data Analytics is Transforming The Insurance Industry by Cutting Costs and Improving Insurer’s ROI',
            image: 'https://placehold.co/600x400/2D4B7A/FFFFFF?text=Analytics',
            author: { name: 'Gaurav Goyal', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=GG' },
            date: 'September 26, 2024'
        },
        {
            title: 'Top Ways Data Analytics Can Improve Insurance Claims Data Processing',
            image: 'https://placehold.co/600x400/3B82F6/FFFFFF?text=Claims',
            author: { name: 'Mustafa Marsobi', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=MM' },
            date: 'August 8, 2024'
        },
        {
            title: 'Discover How Augmented Reality is Reshaping Different Industries',
            image: 'https://placehold.co/600x400/F59E0B/FFFFFF?text=AR',
            author: { name: 'Ashish Malviya', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=AM' },
            date: 'June 4, 2024'
        },
        {
            title: 'Navigating the Future of Retail Demand with Machine Learning',
            image: 'https://placehold.co/600x400/10B981/FFFFFF?text=Retail',
            author: { name: 'Gaurav Goyal', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=GG' },
            date: 'May 9, 2024'
        },
        {
            title: 'Exploring How Data Mining Can Revolutionize Decision-Making Across Industries',
            image: 'https://placehold.co/600x400/6366F1/FFFFFF?text=Data+Mining',
            author: { name: 'Mustafa Marsobi', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=MM' },
            date: 'February 9, 2024'
        },
        {
            title: 'Big Data Analytics and AI Can Work Together to Supply Chain Optimization',
            image: 'https://placehold.co/600x400/EC4899/FFFFFF?text=AI+%26+Big+Data',
            author: { name: 'Gaurav Goyal', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=GG' },
            date: 'November 10, 2023'
        },
        {
            title: 'Unleashing the Potential of Business Analytics with Data Visualization',
            image: 'https://placehold.co/600x400/8B5CF6/FFFFFF?text=Visualization',
            author: { name: 'Mustafa Marsobi', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=MM' },
            date: 'October 27, 2023'
        },
        {
            title: '5 Brilliant Ways to Boost Your Decision-Making with Advanced BI Tools',
            image: 'https://placehold.co/600x400/D97706/FFFFFF?text=BI+Tools',
            author: { name: 'Sameer Goyal', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=SG' },
            date: 'October 13, 2023'
        },
        {
            title: '5 Key Data Integration Techniques to Help You Manage Data Efficiently',
            image: 'https://placehold.co/600x400/059669/FFFFFF?text=Data+Integration',
            author: { name: 'Mustafa Marsobi', avatar: 'https://placehold.co/100x100/E2E8F0/4A5568?text=MM' },
            date: 'October 10, 2023'
        },
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const POSTS_PER_PAGE = 6;

    // Pagination Logic
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
    const indexOfLastPost = currentPage * POSTS_PER_PAGE;
    const indexOfFirstPost = indexOfLastPost - POSTS_PER_PAGE;
    const currentPosts = allPosts.slice(indexOfFirstPost, indexOfLastPost);

    // Page Change Handlers
    const handleNextPage = () => {
        setCurrentPage((prev) => Math.min(prev + 1, totalPages));
    };

    const handlePrevPage = () => {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
    };

    return (
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Sidebar */}
                <aside className="w-full lg:w-[300px] lg:flex-shrink-0 lg:sticky lg:top-8 self-start">
                    <div className="bg-gradient-to-br from-green-100 to-cyan-100 p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-bold text-slate-800 mb-4 pb-2 border-b-2 border-green-300">
                            Explore By Categories
                        </h2>
                        <ul>
                            {categories.map((category, index) => (
                                <CategoryItem key={index} category={category} />
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* All Posts */}
                <section className="w-full lg:flex-1 bg-white p-6 sm:p-8 rounded-lg shadow-md">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
                            All Posts
                        </h2>
                        <div className="relative w-full sm:w-64">
                            <input
                                type="text"
                                placeholder="Search Here"
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {currentPosts.map((post, index) => (
                            <BlogPostCard key={index} post={post} />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    <div className="mt-12 flex justify-center items-center space-x-4">
                        <button
                            onClick={handlePrevPage}
                            disabled={currentPage === 1}
                            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Prev
                        </button>
                        <span className="font-semibold text-gray-700">
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={handleNextPage}
                            disabled={currentPage === totalPages}
                            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}




