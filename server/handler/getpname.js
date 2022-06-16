const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.post('/:id_user/illogic/error/people/lollipop/hey',(req,res)=>{
    const id_pro=req.body.id_product;
    const id=req.body.id_demande;
    var infos={productName:'',accq:''}
    const getaccq=`select accq from my_data_base.prets where id_demande=${id};`
    const getproductname= `SELECT désignation FROM my_data_base.products where id_product=${id_pro}; `;
    db.query(getproductname,(err,results)=>{
        if (!err){
            infos.productName=results[0].désignation;
            console.log(results);
            
        }
        else {
            
            console.log(err);
            
        }
    })
    db.query(getaccq,(err,result)=>{
        if (!err){
            
            infos.accq=result[0].accq;
            console.log(infos);
            res.send(infos);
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