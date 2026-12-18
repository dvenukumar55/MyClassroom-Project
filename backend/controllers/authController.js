


const jwt = require("jsonwebtoken");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

// REGISTER
const register = async (req, res) => {
    try {
        const { rollNo, email, password, role } = req.body;

        // Validate role
        if (!["student", "faculty"].includes(role)) {
            return res.status(400).json({ msg: "Select a valid role" });
        }

        // Validate password
        if (!password || password.length < 8) {
            return res.status(400).json({
                msg: "Password must be at least 8 characters"
            });
        }

        let userData = {
            password,
            role
        };

        // Student registration
        if (role === "student") {
            if (!rollNo || !rollNo.trim()) {
                return res.status(400).json({
                    msg: "Roll number is required"
                });
            }

            const cleanRollNo = rollNo.trim().toUpperCase();

            const existingUser = await User.findOne({
                rollNo: cleanRollNo
            });

            if (existingUser) {
                return res.status(409).json({
                    msg: "Roll number already registered"
                });
            }

            userData.rollNo = cleanRollNo;
        }

        // Faculty registration
        if (role === "faculty") {
            if (!email || !email.trim()) {
                return res.status(400).json({
                    msg: "Email is required"
                });
            }

            const cleanEmail = email.trim().toLowerCase();

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(cleanEmail)) {
                return res.status(400).json({
                    msg: "Invalid email format"
                });
            }

            const existingUser = await User.findOne({
                email: cleanEmail
            });

            if (existingUser) {
                return res.status(409).json({
                    msg: "Email already registered"
                });
            }

            userData.email = cleanEmail;
        }

        // Create user (password hashed by model pre-save hook)
        const user = await User.create(userData);

        res.status(201).json({
            msg: "Registration successful",
            user: {
                _id: user._id,
                role: user.role,
                rollNo: user.rollNo,
                email: user.email
            }
        });

    } catch (err) {
        console.error("REGISTER ERROR:", err);

        if (err.code === 11000) {
            return res.status(409).json({
                msg: "Account already exists"
            });
        }

        res.status(500).json({
            msg: "Internal server error"
        });
    }
};


// LOGIN
const login = async (req, res) => {
    try {
        const { rollNo, email, password } = req.body;

        if ((!rollNo && !email) || !password) {
            return res.status(400).json({
                msg: "Login details and password are required"
            });
        }

        let user;

        // Student login
        if (rollNo) {
            user = await User.findOne({
                rollNo: rollNo.trim().toUpperCase()
            });
        }

        // Faculty login
        else if (email) {
            user = await User.findOne({
                email: email.trim().toLowerCase()
            });
        }

        if (!user) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        if (!user.password) {
            return res.status(401).json({
                msg: "Password not configured for this account"
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return res.status(401).json({
                msg: "Invalid credentials"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.status(200).json({
            msg: "Login successful",
            token,
            role: user.role
        });

    } catch (err) {
        console.error("LOGIN ERROR:", err);

        res.status(500).json({
            msg: "Internal server error"
        });
    }
};

module.exports = {
    register,
    login
};
