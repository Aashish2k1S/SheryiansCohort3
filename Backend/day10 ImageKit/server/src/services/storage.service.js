import Imagekit from "imagekit";
import dotenv from "dotenv";
dotenv.config();

const storageIK = new Imagekit({
    urlEndpoint: process.env.IK_URL,
    publicKey: process.env.IK_PUBLIC_KEY,
    privateKey: process.env.IK_PRIVATE_KEY,
});

export const sendFile = async (file, fileName) => {
    try {
        console.log(process.env.IK_URL) 
        console.log(process.env.IK_PUBLIC_KEY) 
        console.log(process.env.IK_PRIVATE_KEY) 

        const obj = {
            file,
            fileName,
            folder: "imagekit"
        };

        return await storageIK.upload(obj);
    } catch (error) {
        console.error('Error uploading file to ImageKit:', error);
    }


};