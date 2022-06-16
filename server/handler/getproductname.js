const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.put('/:id_user/illogic/error/people/lollipop/hey',(req,res)=>{
    const id_pro=req.body.id_product;
    const getproductname= `SELECT désignation FROM my_data_base.products where id_product=${id_pro}; `;
    db.query(getproductname,(err,results)=>{
        if (!err){
            console.log(results);
            res.send(results);
            res.end();
        }
        else {
            console.log(err);
            res.send(err);
            res.end();
            
        }
    })
   
   
})
module.exports=router