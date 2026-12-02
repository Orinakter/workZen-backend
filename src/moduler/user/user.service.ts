
// get my profile from DB 

import { prisma } from "../../lib/prisma"

const getMyProfileFromDB = async(id:string)=>{
    const result = await prisma.user.findUnique({
        where:{
            id,
        },
    })

    return result;

}

export const userService = {
    getMyProfileFromDB
}