const express = require('express');
const router = express.Router();
const authMidleware = require('../middleware/auth.middleware')
const {createPostController} = require('../controllers/post.controller')
const multer = require('multer')

const upload = multer({storage: multer.memoryStorage() })


/* POST /api/post [protected] */
router.post('/',authMidleware, //req.user = userData
    upload.single("image"),
    createPostController
)


module.exports = router
