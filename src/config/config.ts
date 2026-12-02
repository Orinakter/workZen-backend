
import dotenv from "dotenv";
import path from "path"

dotenv.config({
    path : path.join(process.cwd(), ".env")
});

export default {
    database_url : process.env.DATABASE_URL!,
    jwt_access_secret: process.env.JWT_ACCESS_SECRET!,
    jwt_refresh_secret: process.env.JWT_REFRESH_SECRET!,
    jwt_access_expires: process.env.JWT_ACCESS_EXPIRE!,
    jwt_refresh_expires: process.env.JWT_REFRESH_EXPIRE!,

}