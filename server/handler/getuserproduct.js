const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.put('/myrequests/mine/yours/ours/karmous',(req,res)=>{

    const id_userr=req.body.id_user;
    const getrequests= `SELECT * FROM my_data_base.prets where id_user=${id_userr} and  accq !=0; `;
    db.query(getrequests,(err,results)=>{
        if (!err){
            res.send(results);
            console.log(results);
            res.end();
        }
        else {
            res.send(err)
            console.log(id_userr);
            console.log(err);
            res.end();
        }
    })

   
})
module.exports=router