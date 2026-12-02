
import jwt from "jsonwebtoken";

const verifyToken = (token:string,secret:string)=>{
    try {
        const decodedToken = jwt.verify(token,secret);
        return{
            success:true,
            data:decodedToken
        }
        
    } catch (error:any) {
        console.log(error)
        return{
            success:false,
            data:error.message
        }
        
    }

}

export const jwtUtils = {
    verifyToken
}