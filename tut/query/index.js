import express from "express"
// import students from './routes/student.js'
// const app=express()
// // app.use('/students',students)
// app.get('/product',(req,res)=>{
//     // res.send(`response ok ${req.query.cateogeory}`)
//     const {cateogeory,id}=req.query
//     res.send(`product category:${cateogeory},id will be${id}`)
// })
import usercreaditials from "./middleware/logs.js"
const app=express()

app.get('/', usercreaditials, (req, res) => {
    res.send('<h1>hello from admin</h1>');
});


app.listen(8000,()=>console.log("server up"))