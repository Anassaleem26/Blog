import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import appwriteservices from '../Appwrite/config-service'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Button } from '../Components/blog';
import parse from 'html-react-parser'


function Post() {

    const navigate = useNavigate();
    const { slug } = useParams()
    const [post, setPost] = useState(null)
    const userData = useSelector(state => state.auth.userData)

    const isAuthor = post && userData ? post.userId === userData.$id : false;

    useEffect(() => {
        (async () => {
            try {
                if (slug) {
                    const post = await appwriteservices.getPost(slug)
                    // const geImgPreview = await appwriteservices.getFilePreview(post?.featuredImage)
                    if (post) {
                        // setPost({...post, geImgPreview})
                        setPost(post)
                    } else {
                        navigate('/')
                    }

                } else {
                    navigate('/')
                }
            } catch (error) {
                console.log(error);

            }
        })()
    }, [slug, navigate])


    const deletePost = () => {
        try {
            let status = appwriteservices.deletePost(post.$id)
            if (status) {
                appwriteservices.deleteFile(post.featuredImage)
                navigate('/')
            }
        } catch (error) {
            console.log(error);

        }
    }
    
    return post ? (
        <div className="py-8">
            <div className="w-full flex justify-center mb-4 relative border rounded-xl p-2">
                <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="rounded-xl"
                />
                {isAuthor && (
                    <div className="absolute right-6 top-6">

                        <Link to={`/edit-post/${post.$id}`} >
                            <Button bgColor="bg-green-500" className="mr-3">
                                Edit
                            </Button>
                        </Link>

                        <Button bgColor="bg-red-500" onClick={deletePost} >
                            Delete
                        </Button>
                    </div>
                )}


            </div>

            <div className="w-full mb-6">
                <h2
                    className="text-2xl font-bold"
                >{post.title}</h2>
            </div>

            <div className="browser-css">
                {parse(post.content)}
            </div>
        </div>
    ) : null
}

export default Post



