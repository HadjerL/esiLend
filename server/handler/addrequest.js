const express = require('express');
const router = express.Router();
const mysql = require("mysql");
const db = mysql.createConnection({
    user:"root",
    host:"localhost",
    password:"hadjer",
    database:"my_data_base",
    port:3306
});

db.connect((err) =>{
    if (!err)
    console.log('connection succeeded');
    else
    console.log('connection failed \n Error:'+JSON.stringify(err,undefined,2));
   
});

router.post('/:id_user/:category/:product',(req,res)=>{
    
    const quantity = req.body.quantity;
    const id_user = req.body.params.id_user;
    
    const product = req.body.params.product;
    const getProductId= `select id_product from products where désignation="${product}"; `;
   
    db.query(getProductId,(err,results)=>{
        if(!err){
            console.log(results);
            console.log(product+' '+id_user);
        }
        else{
            console.log(err);
            // console.log('jad babak athali');
            console.log(id_user);
        }
        
        const product_id=results[0].id_product;
        const addreq=`insert into demande (q_demande, id_user, id_product, date_demande,id_admin) values (${quantity},${id_user},${product_id},now(),00000);`;
        db.query(addreq,(err,results)=>{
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
    });
})
module.exports=router