const Auth = require('../Module/Auth');
const login = require('../Module/Login');

const LoginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log('Login request received:', req.body);
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await Auth.findOne({ email });
        console.log('Existing user found:', existingUser);
        if (!existingUser) {
            return res.status(400).json({ message: "User does not exist" });
        }

        
        return res.status(200).json({ message: "Login successful", user: existingUser });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}
module.exports = LoginController; 