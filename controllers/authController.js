
const {
    registerUser,
    loginUser
} = require("../services/authService");

// Register Controller
const register = async (req, res) => {
    try {
        const result = await registerUser(req.body);

        res.status(201).json({
            message: "Registration successful",
            data: result
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Login Controller
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await loginUser(email, password);

        res.status(200).json({
            message: "Login successful",
            data: result
        });

    } catch (error) {
        res.status(401).json({
            message: error.message
        });
    }
};

module.exports = { register, login };
