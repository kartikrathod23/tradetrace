import User  from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const register = async (req, res) => {
    const {fullName, email, password} = req.body;
    try{
        const existingUser = await User.find({email});
        if(existingUser.length > 0) {
            return res.status(400).json({message: "User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        })
        await newUser.save();
        const token = jwt.sign({id: newUser._id}, process.env.JWT_SECRET, {expiresIn: '30d'});
        res.status(201).json({user: newUser, token});   
    }
    catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({message: "Internal server error"});
    }
}


const login = async (req, res) => {
    const {email, password} = req.body;
    try{
        const user = await User.findOne ({email});
        if(!user) { 
            return res.status(400).json({message: "User not found"});
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) {
            return res.status(400).json({message: "Invalid password"});
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '30d'});
        res.status(200).json({user, token});
    }
    catch (error) {
        console.error("Login error:", error);
        res.status(500).json({message: "Internal server error"});
    }
}

export {
    register,
    login
}
