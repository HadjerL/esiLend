const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.post('/:id_admin/productsorders',(req,res)=>{
    
    const id_demande = req.body.id_demande;
    const id_user = req.body.id_user;
    const accorded_quantity=req.body.quantity;
    const id_product=req.body.id_product;
    const operation=req.body.operation;
    const id_admin = req.body.id_admin;
    
    
    if(operation=='approuve'){
    const setpret= `insert into prets (id_demande, id_user,accq,id_product,date_de_pret,id_admin) values (${id_demande},${id_user},${accorded_quantity},${id_product},now(),${id_admin});`;
   
    db.query(setpret,(err,results)=>{
        if(!err){
            console.log(results);
            // console.log(product+' '+id_user);
            res.send(results);
            res.end();
        }
        else{
            console.log(err);
            // console.log('jad babak athali');
            console.log(id_product);
            res.send(err);
            res.end();
        } 
    })}
    else{
        const setpret= `insert into prets(id_demande, id_user,accq,id_product,date_de_pret,id_admin) values (${id_demande},${id_user},0,${id_product},now(),${id_admin});`;
        db.query(setpret,(err,results)=>{
            if(!err){
                console.log(results);
                // console.log(product+' '+id_user);
                res.send(results);
                res.end();
            }
            else{
                console.log(err);
                // console.log('jad babak athali');
                console.log(id_user);
                res.send(err);
                res.end();
            } 
        })
    }
})
module.exports=router
