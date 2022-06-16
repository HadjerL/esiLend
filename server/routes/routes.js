const express=require("express");
const router =express.Router();
const login=require('../handler/login.js');
const addproduct=require('../handler/addproduct')
const falselogin=require('../handler/falselogin.js');
const addrequest=require('../handler/addrequest.js');
const getcat=require('../getCategories');
const getrequest=require('../handler/getrequest.js');
const requestdetails =require('../handler/requestdetails');
const block=require('../handler/blockuser');
const addcategory=require('../handler/addcategory');
const modify=require('../handler/modifyproduct');
const modifyorder=require('../handler/modifyorder');
const approuval=require('../handler/approuval');
const getusers=require('../handler/getusers');
const getmyrequests= require('../handler/getmyrequests');
const productname=require('../handler/getpname');
const pnameonly=require('../handler/getproductname')
const getuserproduct=require('../handler/getuserproduct');

router.put('/userslist',getusers);
router.post('/:id_admin/:category',addproduct);
router.post('/:id_admin/productsorders',approuval);
router.post('/:id_admin/userlist/:id_user',block);
router.post('/login',login);
router.put('/myrequests',getmyrequests)
router.post('/tryagain',falselogin);
router.post('/:id_user/:category/:product',addrequest);
router.get('/login',getrequest);
router.put('/:id_admin/ad5ol/jadek/7ambook',requestdetails);
router.post('/:id_admin',addcategory);
router.post('/:id_admin/:category/:product/modify',modify);
router.post('/:id_user/myrequests',modifyorder);
router.post('/:id_user/illogic/error/people/lollipop/hey',productname);
router.put('/:id_user/illogic/error/people/lollipop/hey',pnameonly);
router.put('/myrequests/mine/yours/ours/karmous',getuserproduct);
module.exports=router;