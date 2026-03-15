const homecontroller=(req,res)=>{

    const data={
        name:"athul",
        userid:67,
    }
    res.render("index",data)

}
export{homecontroller}