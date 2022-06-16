const express = require('express');
const router = express.Router();
const mysql = require("mysql");

router.post('/:id_admin/userlist/:id_user',(req,res)=>{
    const id_user=req.body.id_user;
    const state=req.body.state;
    if (state=='block'){
    const blockuser=`update users set state="blocked" where id_user=${id_user};`;
    db.query(blockuser,(err,results)=>{
        if(!err){
            console.log(results);
            res.send(results);
            res.end();
        }
        else{
            console.log(err);
            res.send(err);
            res.end();
        }
    })}
    else {
    const unblockuser=`update users set state="allowed" where id_user=${id_user};`;
    db.query(unblockuser,(err,results)=>{
        if(!err){
            console.log(results);
            res.send(results);
            res.end();
        }
        else{
            console.log(err);
            res.send(err);
            res.end();
        }
    })
    }


})
module.exports=router