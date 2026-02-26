const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({extended:true}));

app.get("/register", (req, res)=>{
    let {user, password} = req.query;
    console.log(req.query);
    res.send(`Standard GET Response WELCOME ${user}`);
});
app.post("/register", (req, res)=>{
    let {user, password} = req.body;
    console.log(req.body);
    res.send(`Standard POST Response WELCOME ${user}`);
});



app.listen(port,()=>{
    console.log(`App is listen on Port ${port}`);
});