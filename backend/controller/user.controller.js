import User from "../model/User.js";
import { generateTokenAndSaveInCookies } from '../utils/token.js';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

// Validation schema
const userSchema = z.object({
    email: z.string().email({ message: "Invalid email address." }),
    username: z.string().min(3, { message: "Username should have at least 3 characters" }),
    password: z.string().min(6, { message: "Password should have at least 6 characters" })
});

// REGISTER
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: "All fields are required." });
        }

        const validation = userSchema.safeParse(req.body);
        if (!validation.success) {
            const errorMessage = validation.error.issues.map(err => err.message);
            return res.status(400).json({ error: errorMessage });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "Email is already used." });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, email, password: hashedPassword });
        await newUser.save();

        // Generate token and save in cookie
        const token = generateTokenAndSaveInCookies(newUser._id, res);

        return res.status(201).json({
            message: "User registered successfully.",
            data: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email,
                token
            }
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error." });
    }
};

// LOGIN
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({ error: "All fields are required." });
        }

        const user = await User.findOne({ email }).select("+password");
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ error: "Invalid email or password." });
        }

        // Generate token and save in cookie
        const token = generateTokenAndSaveInCookies(user._id, res);

        return res.status(200).json({
            message: "Login successful",
            data: {
                _id: user._id,
                username: user.username,
                email: user.email,
                token
            }
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error." });
    }
};

// LOGOUT
export const logout = async (req, res) => {
    try {
        res.clearCookie("jwt", { path: "/" });
        return res.status(200).json({ message: "User logged out successfully." });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ error: "Internal server error." });
    }
};
