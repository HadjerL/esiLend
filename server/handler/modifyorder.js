const express = require('express');
const router = express.Router();
const mysql = require("mysql");
router.post('/:id_user/myrequests',(req,res)=>{
   
    const quantity=req.body.quantity;
    const id_demande=req.body.id_demande;
    const operation=req.body.operation;
    const id_user=req.params.id_user;
    const hasdemande=`select id_pret from prets where id_demande="${id_demande}";`;
    
    db.query(hasdemande,(err,results)=>{
        if(!err){
            console.log(results);
            console.log(quantity);
            console.log(id_demande);
            
        }
        else{
            console.log(err);
        }
        if(results[0]==null){
            if(operation=='modify'){
            const modifyorder=`update demande set q_demande="${quantity}" where id_demande=${id_demande};`;
            db.query(modifyorder,(err,results)=>{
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
            })}
            else{
                const cancelorder=`update demande set q_demande=0 where id_demande=${id_demande};`;
                db.query(cancelorder,(err,results)=>{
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
        }
        
    };
})
})
module.exports=router