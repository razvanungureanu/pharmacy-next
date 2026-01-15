"use client";
import React from 'react';
import Link from 'next/link';

export default function NewsroomPage() {
    const articles = [
        {
            date: "January 15, 2026",
            title: "PharmaConnect Launches in Scotland",
            excerpt: "Expanding our footprint to Edinburgh and Glasgow to serve 2 million more citizens."
        },
        {
            date: "December 10, 2025",
            title: "Series B Funding Announcement",
            excerpt: "Securing £20M to accelerate our AI-driven prescription sorting centers."
        },
        {
            date: "November 2, 2025",
            title: "Partnership with GreenCross Pharmacies",
            excerpt: "Welcoming the UK's largest independent pharmacy chain to our platform."
        }
    ];

    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-12">Newsroom</h1>

                <div className="space-y-12">
                    {articles.map((article, i) => (
                        <div key={i} className="border-l-4 border-teal-500 pl-8 py-2">
                            <p className="text-sm font-semibold text-teal-600 mb-2">{article.date}</p>
                            <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-teal-700 cursor-pointer">{article.title}</h2>
                            <p className="text-gray-600 text-lg mb-4">{article.excerpt}</p>
                            <Link href="#" className="text-teal-600 font-medium hover:underline">Read Full Release &rarr;</Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
