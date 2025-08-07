//routes kon kon se hain uske liye kam ati hai
const {registerController , loginController} = require('../controllers/auth.controller')
const express = require('express')

const router = express.Router()


router.post('/register',registerController)
router.post("/login",loginController)

module.exports = router  