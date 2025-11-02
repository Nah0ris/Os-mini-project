const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const LoginModel = require('./Model/Login');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/user")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("MongoDB connection error:", err));

app.post("/login", (req, res) => {
    const {email, password} = req.body;
    LoginModel.findOne({email: email})
    .then(user => {
        if(user) {
            if(user.password === password) {
                res.json("Success")
            } else {
                res.json("Password is incorrect")
            }
        } else {
            res.json("No record existed")
        }
    })
});

app.post('/register', (req, res) => {
    LoginModel.create(req.body)
    .then(employees => res.json(employees))
    .catch(err => res.json(err))
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
