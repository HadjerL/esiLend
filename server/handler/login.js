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

global.db=db;


    router.post('/login',(req,res,next)=>{
        
    const jwt = require('jsonwebtoken');
    const email=req.body.email;
    const password= req.body.password;
    const sql=`select * from users where email="${email}" and password="${password}" and state="allowed"`;
    
    db.query(sql, function(err, results){	
        
        if(results != ""){
            console.log(results);
            // res.send(results);
            
            console.log(JSON.stringify(results));
            
            const data = JSON.stringify(results);
            
            const secret = 'TOPSECRETTTTT';
               const now = Math.floor(Date.now() / 1000),
                   iat = (now - 10),
                   expiresIn = 3600,
                   expr = (now + expiresIn),
                   notBefore = (now - 10),
                   jwtId = Math.random().toString(36).substring(7);
               const payload = {
                   iat: iat,
                   jwtid : jwtId,
                   audience : 'TEST',
                   data : data
               };
               
            
            jwt.sign(payload, secret, { algorithm: 'HS256', expiresIn : expiresIn}, function(err, token) {
                   
               if(err){
                   console.log('Error occurred while generating token');
                   console.log(err);
                   return false;
               }
                else{
               if(token != false){
                   //res.send(token);
                   res.header();
                   res.json({
                         "results":
                                 {"status": "true"},
                         "token" : token,
                       "data" : results
                                       
                     });
                   res.end();
               }
               else{
                   res.send("Could not create token");
                   res.end();
               }
               
                }
           });
       
        }
        else if(results == ""){
                console.log("not a user");
                res.send("not a user");
                res.end();
        }
    });
})
    module.exports=router;
