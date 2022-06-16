// const express = require('express');
// const router = express.Router();
// const mysql = require("mysql");

// router.put('/:id_user',(req,res)=>{
//     const id_user =req.body.id_user;
//     var result={demande:'',productName:'',acc_q:''};

//     const getuserreqs= `select * from demande where id_user="${id_user}"; `;
   
//     db.query(getuserreqs,(err,results)=>{
//         if(!err){
//             // console.log(results);
//             result.demande=results[0];
//             console.log(results[0]);
//         }
//         else{
//             console.log(err);
//         }
        
//         const id_product=results[0].id_product;
//         const getProductName=`select désignation from products where id_product ="${id_product}";`;
//         db.query(getProductName,(err,results)=>{
//             if(!err){
//                 // console.log(results); 
//                 result.productName=results[0].désignation;
//                 // localStorage.setItem('ProductName',JSON.stringify(results[0].désignation)) ;
//             }
//             else{
//                 console.log(err);
                
//             }
//         })
//         const getaccq='select accq from prets where id_demande=200;'
//         db.query(getaccq,(err,results)=>{
//             if(!err){
//                 console.log(results);

//             }
//             else{
//                 console.log(err);

//             }
//         })

        
        
//         })

//     });

// module.exports=router