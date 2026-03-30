import React from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import appwriteservices from '../../Appwrite/config-service'
import { useCallback } from 'react'
import { useEffect } from 'react'
import { Input, Button, Select, RTE } from './index'



function PostForm({ post }) {

  const { register, handleSubmit, watch, control, getValues, setValue, reset } = useForm({
    defaultValues: {
      title: post?.title || "",
      content: post?.content || "",
      slug: post?.$id || "",
      status: post?.status || "active"
    }
  })

  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.userData)
  
  const submit = async (data) => {

    try {
      if (post) {
        let file = data.image[0] ? await appwriteservices.uploadFile(data.image[0]) : null
        // if (file) {
        //   await appwriteservices.deleteFile(post.featuredImage)
        // }
        
        const dbPost = await appwriteservices.updatePost(post.$id, { ...data, featuredImage: file ? file.secure_url : post.featuredImage })
        console.log(dbPost);
        
        if (dbPost) {
          navigate(`/post/${dbPost.$id}`)
        }

      } else {
        let file = await appwriteservices.uploadFile(data.image[0])
        if (file) {
          const imageUrl = file.secure_url;
          data.featuredImage = imageUrl;
          const dbPost = await appwriteservices.createPost({ ...data, userId: userData.$id })

          
          if (dbPost) {
            navigate(`/post/${dbPost.$id}`)
          }

        }
      }

      reset()
      alert("Blog sucessfully added")

    } catch (error) {
      console.log(error);
    }
  }

  const slugTransForm = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        .replace(/\s/g, "-")

    return ""

  }, [])


  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue('slug', slugTransForm(value.title), { shouldValidate: true })
      }
    })
    return () => subscription.unsubscribe()

  }, [watch, slugTransForm, setValue])



  return (
    <form onSubmit={handleSubmit(submit)} className='flex flex-wrap relative w-full h-auto bg-gradient-to-br from-gray-50 to-gray-100 dark:from-zinc-900 dark:to-black ' >

      <div className='w-2/3 px-2 text-black mb-4'>

        <Input
          label="Title"
          placeholder="Title"
          className="mb-4 "
          {...register("title", { required: true })}
        />
        <Input
          label="slug"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            setValue('slug', slugTransForm(e.currentTarget.value), { shouldValidate: true })
          }}
        />
        <RTE
          label="Content"
          name="content"
          control={control}
          className= 'text-black '
          defaultValue={getValues("content")}
        />

      </div >

      <div className="w-1/3 px-2 text-black " >
        <Input
          label="Featured Image"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />

        {post && (
          <div className='w-full mb-4'>
            <img
              // src={appwriteservices.getFilePreview(post.featuredImage)}
              src={post.featuredImage}
              alt={post.title}
              className='rounded-lg'
            />
          </div>
        )}

        <Select
          label="Status"
          options={["active", "inactive"]}
          className="mb-4"
          {...register("status", { required: true })}
        />

        <Button
          type="submit"
          className='active:translate-y-0.5'
          bgcolor={post ? "bg-green-500" : undefined}
        >
          {post ? "Update" : "Submit"}
        </Button>

      </div>

    </form>
  )
}

export default PostForm