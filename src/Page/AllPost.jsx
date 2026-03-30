import React, { useEffect, useState } from 'react'
import appwriteservices from '../Appwrite/config-service'
import PostCard from '../Components/blog/PostCard'

function AllPost() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        const fetchPOsts = async () => {

            // console.log(fetchPOsts);
            
            try {
                const response = await appwriteservices.getPosts([])
                        // console.log(response);

                if (response) {
                    setPosts(response.documents)
                }
            } catch (error) {
                console.log("AllPost :: Error ::", error)
            }
        }
        fetchPOsts()
        // console.log(fetchPOsts());
    }, [])

    return (
        <div className='w-full py-8'>
            <div className='flex flex-wrap'>
                {posts?.map((post) => (
                    <div key={post.secure_url} className='p-2 w-1/4'>
                        <PostCard {...post} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AllPost