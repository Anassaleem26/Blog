const config = {
    // Appwrite config
    appwriteURL: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    // appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),



     // Cloudinary config
    cloudinaryCloudName: String(import.meta.env.VITE_CLOUDINARY_CLOUD_NAME),
    cloudinaryPresetName: String(import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET_NAME),
    cloudinaryUploadURL: String(import.meta.env.VITE_CLOUDINARY_URL),
    // cloudinaryApiKey: String(import.meta.env.VITE_CLOUDINARY_API_KEY),
    // cloudinaryApiSecretKey: String(import.meta.env.VITE_CLOUDINARY_API_SECRET_KEY),
}

export default config