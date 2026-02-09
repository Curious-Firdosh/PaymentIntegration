"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { headers } from "next/headers";

export const getCurentDbUser = async () => {
  try {
    const user = await auth.api.getSession({
      headers: await headers(),
    });

    const dbUser = await db.user.findUnique({
        where : {
            id : user?.user.id
        }
    })

    if(!dbUser){
        throw new Error("User Not Found")
    }

    return dbUser
    
    
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
};
