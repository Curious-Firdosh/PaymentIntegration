'use server'

import { headers } from "next/headers"
import { auth } from "../auth"


type createAccount = {
    email : string,
    name : string ,
    password : string
}

export const signup = async ( {email , password , name} :createAccount) => {
     try {

        const result = await auth.api.signUpEmail({
            body : {
                email,
                password ,
                 name,
                callbackURL : '/dashboard'
            }
        })

        return result
     }
     catch (err){
        console.log("Error While Creating Account " , err);
        
     }
}



export const signIn = async (email : string , password : string) => {
     try {

        const result = await auth.api.signInEmail({
            body : {
                email,
                password ,
                callbackURL : '/dashboard'
            }
        })

        return result
     }
     catch (err){
        console.log("Error While Creating Account " , err);
        
     }
}


export const signOut = async () => {
     try {

        const result = await auth.api.signOut({headers : await headers()})
        return result
     }
     catch (err){
        console.log("Error While Creating Account " , err);
        
     }
}

