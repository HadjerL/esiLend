const express = require("express");
const app = express();
const mysql = require("mysql");
const cors = require("cors");
const routes=require('./routes/routes.js');
const parser = require("body-parser");
const http = require("http");
app.use(express.json());
app.use(
    cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST" , "PUT","DELETE"],
   credentials: true,
    header:["Access-Control-Allow-Origin: *"]
    }));app.use(parser.json());
/*
    app.use(function(req, res, next) {
        res.header("Access-Control-Allow-Origin", "*");
        res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
        next();
  });*/
 app.use(parser.json());
 app.use(parser.urlencoded({ extended: true }))

const db = mysql.createConnection({
    user:"root",
    host:"localhost",
    password:"hadjer",
    database:"my_data_base",
    port:3306
});

//ALTER USER 'root'@'localhost' IDENTIFIED  WITH mysql_native_password BY '';
db.on('error', function(err) {
    console.log("[mysql error]",err);
  });

db.connect((err) =>{
    if (!err)
    console.log('connection succeeded');
    else
    console.log('connection failed \n Error:'+JSON.stringify(err,undefined,2));
   
});
app.use('/',routes);
app.listen(4000,()=> {
    console.log("listening on port 4000 ...");
});

