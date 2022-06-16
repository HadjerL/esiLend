const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.put('/userslist',(req,res)=>{
    
    const getusers= `SELECT * FROM my_data_base.users; `;
    db.query(getusers,(err,results)=>{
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