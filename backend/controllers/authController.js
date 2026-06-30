const bcrypt = require("bcrypt")
const User = require("../models/User")
const jwt = require("jsonwebtoken")



const registerUser = async (req, res) => {

    try {

        const { fullName, email,phone, password } = req.body

        const existingUser = await User.findOne({ email })

        if (existingUser) {
             return res.status(400).json({
                success: false,
                message: "User already exist"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = new User({
            fullName,
            email,
            phone,
            password: hashedPassword
        })

        await user.save()

        res.status(201).json({
            message: "User registered successfully"
        })



    } catch (error) {
        res.status(500).json({
            "message": "Internal server error"
        })
    }
}


const login = async (req, res, expectedRole) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  if (user.role !== expectedRole) {
    return res.status(403).json({
      message: "You are not authorized to access this portal.",
    });
  }

 const token = jwt.sign(
        {
            id: user._id,
            email: user.email,
        },
        process.env.JWT,
        {
            expiresIn: "7d"
        }
    )
  res.json({
    message: "Login successful",
    role: user.role,
    token,
  });
};

module.exports = { registerUser, login }