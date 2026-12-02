import app from "./app";
import { prisma } from "./lib/prisma";

const port = 5000;

const main = async()=>{
    try {
        await prisma.$connect();
        console.log(`Prisma DB connected Successfully`);

        app.listen(port,()=>{
            console.log(`prisma press running on the port:${port}`)
        })
        
    } catch (error) {
        console.log(error);
        await prisma.$disconnect();
        process.exit(1)
        
    }
}

main();