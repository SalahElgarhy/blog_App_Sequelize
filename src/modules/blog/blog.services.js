import { where } from "sequelize";
import { blog } from "./../../DB/model/blog.model.js";
import { User } from "./../../DB/model/User.model.js";
export const createBlog = async(req, res) => {
    try {

        const { userId } = req.body;

        // check if user exists
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ message: "user not found" });
        // إضافة قيمة author للـ body
        req.body.userId = user.id; 
        req.body.author = user.name;
        // Create a new blog
        const Blog = await blog.create(req.body, {
            fields: ["title", "content", "userId", "author"],
        });
         return res.status(201).json({message : "Blog created successfully", Blog});
           
    } catch (error) {
        return res.status(500).json({ message: "Error occurred while creating blog", error: error.message });
    }
}


export const updateBlog = async (req, res) => {
    try {
        const { userId } = req.body;
        const { id } = req.params;

        // تحقق من وجود userId
        if (!userId) {
            return res.status(400).json({ message: "User ID is required" });
        }

        // تحقق من وجود المستخدم
        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // تحقق من وجود المدونة
        const existingBlog = await blog.findByPk(id);
        if (!existingBlog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        // تحقق من أن المستخدم هو صاحب المدونة
        if (existingBlog.userId !== parseInt(userId)) {
            return res.status(403).json({ message: "You are not authorized to update this blog - you are not the owner" });
        }

        const results = await blog.update({ ...req.body }, {where: {id: req.params.id}})
        if (!results[0]) {
            return res.status(404).json({ message: "No data was updated" });
        }
        return res.status(200).json({ message: "Blog updated successfully", results });

        
    } catch (error) {
        return res.status(500).json({ message: "Error occurred while updating blog: " + error.message });
    }
}

export const deleteBlog = async (req, res) => {
    
    try {

        const { id } = req.params;
        const { userId } = req.body;

       

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" + error.message });
        }

         await blog.destroy({ where: { id } });
        
         return res.status(200).json({ message: "Blog deleted successfully" });
       

        
    } catch (error) {
        return res.status(500).json({ message: "Error occurred while deleting blog: " + error.message });
    }
    
}

