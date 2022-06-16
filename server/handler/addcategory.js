const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.post('/:id_admin',(req,res)=>{
   
    const cname=req.body.cname;
    const admin=req.params.id_admin;
    const addcategory=`insert into catégories (name_category,id_admin) values ("${cname}","${admin}");`;
    
    db.query(addcategory,(err,results)=>{
        if(!err){
            console.log(results);
            res.send(results);
            res.end()
        }
        else{
            console.log(err);
            res.send(err);
            res.end();
        }
    });
})
module.exports=router