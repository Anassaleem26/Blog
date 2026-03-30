import React from 'react'
// import configservice from '../../Appwrite/config-service'
import { Link } from 'react-router-dom'

function PostCard({ $id, title, content, featuredImage }) {


    const cleanText = content.replace(/<\/?[^>]+(>|$)/g, "");

    return (
        <Link to={`/post/${$id}`}>
            {/* <div className="group p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <img
                        src={configservice.getFilePreview(featuredImage)}
                        alt={title} />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{title}</h3>
                </div>
            </div> */}

            <div className="card bg-base-100 w-80 shadow-md h-105 rounded-xl bg-white">
                <figure>
                    <img
                    className='rounded-xl mb-5 w-full h-70 object-cover object-center shadow-lg'
                        src={featuredImage}
                        alt={title} />
                </figure>
                <div className="text-black pl-4 ">
                    <h2 className="font-bold text-xl mb-2">{title}</h2>
                    <p className='pl-1.5 line-clamp-2'>{cleanText}</p>
                </div>
            </div>

        </Link>
    )
}

export default PostCard


