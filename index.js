import express from "express";
const port = 5000;
const app = express();
app.get("/",(req,res)=>{
    res.send("hell world");
});

app.listen(port,()=>{
    console.log(`sererver is running on ${port}`);
})

