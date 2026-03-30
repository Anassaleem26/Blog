import React from "react";
import { useState, useEffect } from "react";
import configservice from "../../Appwrite/config-service";
import PostCard from "../blog/PostCard";

export default function Hero() {

        const [posts, setPosts] = useState([])

    useEffect(() => {
        const getPosts = async () => {
            try {
                const posts = await configservice.getPosts()
                if (posts) {
                    setPosts(posts.documents)
                }
            } catch (error) {
                console.log("Error get posts:", error);

            }
        }
        getPosts()
    }, [])



    return (
        <section className="relative w-full h-auto bg-gradient-to-br from-gray-50 to-gray-100 dark:from-zinc-900 dark:to-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                {/* Hero Intro */}
                <div className="text-center mb-20">


                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-8">
                        Insights for a<br />
                        Sustainable Future
                    </h1>

                    <p className="text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
                        Explore ideas, innovations, and real-world stories that inspire smarter living, cleaner energy choices, and a more sustainable tomorrow.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                        <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 text-xl">
                            Explore Articles
                        </button>

                    </div>
                </div>

                Features Grid
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-12 text-white">
                    {posts && posts.map((post) => <PostCard key={post.secure_url} {...post} />)}
                    { }
                </div>

            </div>

            {/* Gradient Blobs */}
            <div className="absolute top-1/4 left-10 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-purple-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-pink-500 rounded-full blur-3xl opacity-10 animate-pulse"></div>
        </section>
    );
}
