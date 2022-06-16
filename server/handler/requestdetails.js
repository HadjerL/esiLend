const express = require('express');
const router = express.Router();
const mysql = require("mysql");

router.put('/:id_admin/ad5ol/jadek/7ambook',(req,res)=>{
    const id_demande =req.body.id_demande;
    var result={demande:'',productName:'',username:'',stock_quantity:''};

    const getReqInfo= `select * from demande where id_demande="${id_demande}"; `;
   
    db.query(getReqInfo,(err,results)=>{
        if(!err){
            console.log(results);
            result.demande=results[0];
        }
        else{
            console.log(err);
        }
        
        const id_product=results[0].id_product;
        const getProductName=`select désignation from products where id_product ="${id_product}";`;
        db.query(getProductName,(err,results)=>{
            if(!err){
                console.log(results); 
                result.productName=results[0].désignation;
                // localStorage.setItem('ProductName',JSON.stringify(results[0].désignation)) ;
            }
            else{
                console.log(err);
            }
        })

        const id_user=results[0].id_user;
        const getUserName=`select first_name,last_name from users where id_user ="${id_user}";`;
        db.query(getUserName,(err,results)=>{
            if(!err){
                console.log(results); 
                result.username=results[0].first_name+' '+results[0].last_name;
                // localStorage.setItem('UserName',JSON.stringify(results[0].first_name+' '+results[0].last_name)) ;
            }
            else{
                console.log(err);
            }
        })
        const stock_quantity=`select sum(quantité) As stock_quantity from opération where id_product=${id_product};`;
        db.query(stock_quantity,(err,results)=>{
            if(!err){
                console.log(results); 
                result.stock_quantity=results[0].stock_quantity;
                console.log(result);
                res.send(result);
                res.end();
                // localStorage.setItem('UserName',JSON.stringify(results[0].sum(quantité))) ;
            }
            else{
                console.log(err);
                res.send(err);
                res.end();
            }
        })

    });
})
module.exports=router