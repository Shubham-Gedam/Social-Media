require('dotenv').config()
const app= require("./src/app")
const ConnectDB = require('./src/db/db')

//connect to mongoDB
ConnectDB();


app.listen(3000,()=>{
    console.log("server is running on prot 3000");
    
})