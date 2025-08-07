import { asyncModel, connectDB } from "./../DB/connection.js";
import authRouter from "./auth/auth.controller.js";
import blogRouter from "./blog/blog.controller.js";
import userRouter from "./user/User.controller.js"; 
import { blog } from "../DB/model/blog.model.js";  
import {User} from "./../DB/model/User.model.js";   

const bootstrap = async (app, express) => {
    await connectDB();
    await asyncModel();
    app.use(express.json());
    
    app.use("/auth", authRouter);
    app.use("/blog", blogRouter);
    app.use("/user", userRouter);


// app.all("*", (req, res) => res.status(404).json({ message: "error not found request" }));    
    
}



export default bootstrap;