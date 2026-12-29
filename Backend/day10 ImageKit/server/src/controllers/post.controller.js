import postModel from '../models/post.model.js';
import { sendFile } from '../services/storage.service.js';

export const createPost = async (req, res) => {
    try {

        const { caption } = req.body;
        // const image = req.file.buffer.toString('base64');
        const image = req.file;

        if (!caption || !image) {
            return res.status(400).json({
                sucess: false,
                message: 'Caption and image are required'
            });
        }

        const uploadImg = await sendFile(image.buffer, image.originalname);

        const post = await postModel.create({
            caption,
            image: uploadImg.url
        })

        return res.status(200).json({
            sucess: true,
            message: 'Post created successfully',
            post
        });
    } catch (error) {
        console.error('Error creating post:', error);
        res.status(500).json({
            sucess: false,
            message: 'Internal server error'
        });
    }
}; 

export const getAllPosts = async (req, res) => {
    try {        
        // const posts = await postModel.find().sort({ createdAt: -1 });
        const posts = await postModel.find();


        return res.status(200).json({
            sucess: true,
            message: 'Posts fetched successfully',
            posts
        });

    } catch (error) {
        console.error('Error creating post:', error);
        res.status(500).json({
            sucess: false,
            message: 'Internal server error'
        });
    }
};
