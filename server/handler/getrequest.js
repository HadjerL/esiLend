const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.get('/login',(req,res)=>{
    
    const getrequests= `SELECT * FROM my_data_base.demande; `;
    db.query(getrequests,(err,results)=>{
        if (!err){
            res.send(results);
            console.log(results);
            res.end();
        }
        else {
            res.send(err)
            console.log(err);
            res.end();
        }
    })

   
})
module.exports=router