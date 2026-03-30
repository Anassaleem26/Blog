import { Storage, Databases, Client, Query, ID } from "appwrite";
import config from "../config";

export class ConfigService {
    client = new Client()
    storage;
    databases;

    constructor() {
        this.client
            .setEndpoint(config.appwriteURL)
            .setProject(config.appwriteProjectId)
        this.databases = new Databases(this.client);
        this.storage = new Storage(this.client)
    }

    async createPost({ title, slug, featuredImage, content, status, userId }) {
        try {
            return await this.databases.createDocument({
                databaseId: config.appwriteDatabaseId,
                collectionId: config.appwriteCollectionId,
                documentId: slug,
                data: {
                    title,
                    featuredImage,
                    content,
                    status,
                    userId
                }
            });
        } catch (error) {
            console.log("Appwrite service :: createPost :: error", error);
        }
    }

    async updatePost(slug, { title, featuredImage, content, status }) {
        try {
            return await this.databases.updateDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug,
                {
                    title,
                    featuredImage,
                    content,
                    status,
                }
            );

        } catch (error) {
            console.log("Appwrite service :: upadatePost :: error", error);
        }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error", error);
            return false
        }
    }


    async getPost(slug) {
        try {
            const response = await this.databases.getDocument({
                databaseId: config.appwriteDatabaseId,
                collectionId: config.appwriteCollectionId,
                documentId: slug,
            })
            return response
        } catch (error) {
            console.log("Appwrite service :: getPost :: error", error);
            return false
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(
                config.appwriteDatabaseId,
                config.appwriteCollectionId,
                queries,
            )
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error", error);
            return false
        }
    }


    // file upload services

    async uploadFile(file) {
        try {
            const formData = new FormData();
            formData.append('file', file)
            formData.append('upload_preset', config.cloudinaryPresetName)

            const uploadURL = `https://api.cloudinary.com/v1_1/${config.cloudinaryCloudName}/image/upload`;

            const response = await fetch(uploadURL, {
                method: 'POST',
                body: formData
            })

            if (!response.ok) {
                throw new Error("Cloudinary upload failed");
            }

            const data = await response.json()
            
            return data

        } catch (error) {
            console.log("Cloudinary service :: uploadFile :: error", error);
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.storage.deleteFile(
                config.appwriteBucketId,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error", error);
            return false
        }
    }

    // async getFilePreview(fileId) {
    //     try {
    //         return await this.storage.getFilePreview(
    //             config.appwriteBucketId,
    //             fileId,
    //         )
    //     } catch (error) {
    //         console.log("Appwrite service :: getFilePreview :: error", error);
    //         return false
    //     }
    // }


}

const configservice = new ConfigService();

export default configservice



