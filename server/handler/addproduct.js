const express = require('express')
const router = express.Router();

router.post( '/:id_admin/:category',(req,res)=>{
    
    const designation=req.body.designation;
    const description=req.body.description;
    const category=req.params.category;
    const admin=req.params.id_admin;
    const obs=req.body.obs;
    const quantity=req.body.quantity;
    const getIdCategory=`select id_category from catégories where name_category="${category}";`;
    
    
    db.query(getIdCategory,(err,results)=>{
        if(!err){
            console.log(results);
            // idcat=results[0].id_category;
            // console.log(results[0].id_category);
            console.log(idcat);  
        }
        else{
            console.log(err);
        }
        const addproduct=`insert into products (id_category,désignation,description,id_admin) values(${idcat},"${designation}","${description}",${admin});`;
    db.query(addproduct,(err,results)=>{
        if(!err){
            console.log(results);
            console.log(results.insertId);
         
        }
        else{
            console.log(err);
           
        }
    

    const productID=results.insertId;
    const addoperation=`insert into opération (id_product,id_type,quantité,obs,id_admin,date_opération) values(${productID},${2},${quantity},"${obs}",${admin},now());`;
    db.query(addoperation,(err,results)=>{
        if(!err){
            console.log(results);
            res.send(results);
            res.end();
        }
        else{
            res.send(err);
            res.end();
        }
    })
});
    
    });
       
});
module.exports=router;
