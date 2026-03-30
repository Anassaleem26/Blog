import React from 'react'
import { Client, Account, ID } from 'appwrite'
import config from '../config';

export class AuthService {

    client = new Client()
    account;

    constructor() {
        this.client
            .setEndpoint(config.appwriteURL)
            .setProject(config.appwriteProjectId)
        this.account = new Account(this.client)
    }

    async createAccount({ name, email, password }) {
        try {
            // console.log({ name, email, password});
            
            const userAccount = await this.account.create(ID.unique(), email, password, name)
            
            return userAccount ? this.userLogin({ email, password }) : userAccount

            // if (userAccount) {
            //     return this.userLogin({ email, password })
            // } else {
            //     return userAccount
            // }

        } catch (error) {

            console.log("Appwrite auth-servie :: createAccount :: error", error);
            throw error
        }
    }

    async userLogin({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password)

        } catch (error) {
            console.log("Appwrite auth-servie :: login :: error", error);
            throw error
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get()
        } catch (error) {
            console.log("Appwrite serive :: getCurrentUser :: error", error);
        }
        return null;
    }

    async logout() {
        try {
            return await this.account.deleteSessions("current")
        } catch (error) {
            console.log("Appwrite auth-servie :: logout :: error", error);

        }
    }




}

const authservice = new AuthService()

export default authservice