import express from 'express'
const allstudent=(req,res)=>{
    res.send("all student")
}
const  newstudent=(req,res)=>{
    res.send("create student")
}

const   updatestudent=(req,res)=>{
    res.send("update student")
}
const  deletestudent=(req,res)=>{
    res.send("delete student")
}

export {allstudent, newstudent, updatestudent,deletestudent}