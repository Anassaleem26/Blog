import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import appwriteservices from '../Appwrite/config-service'
import PostForm from '../Components/blog/PostForm'

function EditPost() {
    const [post, setPost] = useState(null)
    const navigate = useNavigate()
    const { slug } = useParams()


    useEffect(() => {
        (() => {
            try {
                if (slug) {
                    const post = appwriteservices.getPost(slug)
                    if (post) setPost(post)
                } else {
                    navigate("/")
                }
            } catch (error) {
                error
            }
        })()
        
    }, [navigate, slug])

    return post ? (
        <div>
            <div className='py-8'>
                <PostForm post={post} />
            </div>
        </div>
    ) : null
}

export default EditPost