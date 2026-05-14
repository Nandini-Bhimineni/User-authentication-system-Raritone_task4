const express = require("express");
const bcryptjs = require("./.gitignore/node_modules/bcryptjs/umd");

require("./db");

const User = require("./models/User");

const app = express();

app.use(express.json());


// Home API
app.get("/", (req, res) => {
    res.send("API is working");
});


// Register API
app.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    // Empty fields validation
    if (!name || !email || !password) {
        return res.json({
            message: "All fields are required"
        });
    }

    // Password length validation
    if (password.length < 6) {
        return res.json({
            message: "Password must be at least 6 characters"
        });
    }

    // Duplicate email check
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.json({
            message: "Email already registered"
        });
    }

    // Hash password
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Save user
    const user = new User({
        name,
        email,
        password: hashedPassword
    });

    await user.save();

    res.json({
        message: "User registered successfully"
    });

});


// Login API
app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    // Check user
    const user = await User.findOne({ email });

    if (!user) {
        return res.json({
            message: "User not found"
        });
    }

    // Compare password
    const isMatch = await bcryptjs.compare(
        password,
        user.password
    );

    if (!isMatch) {
        return res.json({
            message: "Invalid Password"
        });
    }

    res.json({
        message: "Login successful"
    });

});


// Get All Users API
app.get("/users", async (req, res) => {

    const users = await User.find();

    res.json(users);

});


// Delete User API
app.delete("/user/:id", async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.json({
        message: "User deleted successfully"
    });

});


// Server
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});