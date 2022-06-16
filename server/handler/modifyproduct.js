const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.post('/:id_admin/:category/:product/modify',(req,res)=>{
    const id_admin=req.body.id_admin;
    const quantity=req.body.quantit;
    const operation=req.body.operation;
    const product=req.body.product;
    const obs= req.body.obs;
    const getProductId= `select id_product from products where désignation="${product}"; `;
   
    db.query(getProductId,(err,results)=>{
        if(!err){
            console.log(results);
        }
        else{
            console.log(err);
        }
        const id_product=results[0].id_product;
        console.log(id_product);
        const getTypeId=`select id_type from type where désignation="${operation}";`;

        db.query(getTypeId,(err,results)=>{
            if(!err){
                console.log(results);
              
            }
            else{
                console.log(err);
            }
            const id_type=results[0].id_type;
            console.log(id_type);
            const getSign=`select signe from type where id_type="${id_type}";`;
            db.query(getSign,(err,results)=>{
                if(!err){
                    console.log(results);
                  
                }
                else{
                    console.log(err);
                }
                const sign=results[0].signe;
                console.log(sign);
                let quantite=0;
                quantite=sign*quantity;
                console.log( quantite);
                const addmodification=`insert into opération (id_product,id_type,quantité,obs,id_admin,date_opération) values(${id_product},${id_type},${quantite},"${obs}",${id_admin},now());`;
                db.query(addmodification,(err,results)=>{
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
            
            
        })
    })
});
})
module.exports=router