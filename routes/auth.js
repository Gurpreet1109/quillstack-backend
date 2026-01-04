const router = express.Router();
import express from "express";
import User from "../models/User.js";
import fetchUser from "../middleWare/fetchUser.js";
import { body, validationResult } from "express-validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = "Chahalisagoodb$oy";

// ROUTE 1 : Create a user using : POST "/api/auth/createuser". login not required

router.post(
  "/createuser",
  [
    body("name").isLength({ min: 3 }),
    body("email").isEmail(),
    body("phone").isMobilePhone(),
    body("password").isLength({ min: 8 }),
  ],
  async (req, res) => {
    // If there are errors, Return Bad request and errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      // Check weather the user with this email exists already
      let user = await User.findOne({ email: req.body.email });
      if (user) {
        return res
          .status(400)
          .json({ error: " Sorry a user with this email already exists" });
      }
      // Adding SALT and HASH using BCRYPR to protect the real password
      const salt = await bcrypt.genSalt(10);
      const secPassword = await bcrypt.hash(req.body.password, salt);

      // Create a New User
      user = await User.create({
        name: req.body.name,
        password: secPassword,
        phone: req.body.phone,
        email: req.body.email,
      });

      const data = {
        user: {
          id: user.id,
        },
      };
      const authToken = jwt.sign(data, JWT_SECRET);
      // console.log(authToken);

      // res.json(user);
      res.json({ authToken });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: "Some error occurred" });
    }
  }
);

// ROUTE 2 : Authenticate User using : POST "/api/auth/userlogin". login not required
router.post(
  "/userlogin",
  [
    body("email", "Enter a valid Email").isEmail(),
    body("password", "Password cannot be blank").exists(),
  ],
  async (req, res) => {
    // If there are errors, Return Bad request and errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      if (!user) {
        return res
          .status(400)
          .json({ error: "Use Correct Credentials to Login" });
      }

      const comparePassword = await bcrypt.compare(password, user.password);
      if (!comparePassword) {
        return res
          .status(400)
          .json({ error: "Use Correct Credentials to Login" });
      }

      const data = {
        user: {
          id: user.id,
        },
      };
      const authToken = jwt.sign(data, JWT_SECRET);
      res.json({ authToken });
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

// ROUTE 3 : Get Loggedin User Details using : POST "/api/auth/getuser". login required
router.post(
  "/getuser",
  fetchUser,
  [
    body("email", "Enter a valid Email").isEmail(),
    body("password", "Password cannot be blank").exists(),
  ],
  async (req, res) => {
    // If there are errors, Return Bad request and errors
    const errors = validationResult(req);
    try {
      userId = req.user.id;
      const user = await User.findById(userId).select("-password")
      res.send(user)
    } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);
export default router;
