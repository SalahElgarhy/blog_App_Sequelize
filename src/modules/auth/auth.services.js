import { User } from "../../DB/model/User.model.js";

export const register = async (req, res) => {
    try {
        // Validate required fields
        const { name, email, password, gender, dob } = req.body;
        if (!name || !email || !password || !gender || !dob) {
            return res.status(400).json({ message: "Please fill in all fields" });
        }

        // Create a new user
        const user = await User.create({ name, email, password, gender, dob });
        res.status(201).json({ message: "Registration successful", user });
    } catch (error) {
        res.status(500).json({ message: "Error occurred during registration", error: error.message });
    }
}


export const login = async (req, res) => {

    // try {

    //     const user = await User.findAll();
    //     return res.status(200).json({ message: "Login successful", user });
        
    // } catch (error) {


    //     return res.status(500).json({ message: "Error occurred during login", error: error.message });
        
    // }
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        // search for user by email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ message: "User not found" });
        }

        // validate كلمة المرور
        if (user.password !== password) {
            return res.status(401).json({ message: "Password is incorrect" });
        }

        return res.status(200).json({ message: "Login successful", user });
    } catch (error) {
        return res.status(500).json({ message: "Error occurred during login", error: error.message });
    }
};