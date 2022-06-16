const mysql=require('mysql');
const express = require('express');
const router = express.Router();
router.get('/login',(req,res)=>{
    const sql=`SELECT * FROM my_data_base.catégories;`;
    db.query(sql,(err,results)=>{
        if(!err){
            res.send(results);
            console.log(results);
            res.end()
        }
        else
        res.send(err);
        console.log(err);
        res.end();
    })
})
module.exports=router;