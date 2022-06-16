const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.put('/:id_user',(req,res)=>{
    const id_product=req.body.id_product;
    const getproductname= `SELECT désignation FROM my_data_base.products where id_product=${id_product}; `;
    db.query(getproductname,(err,results)=>{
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