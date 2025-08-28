const express=require('express')
const router=express.Router();
const path=require('path');
const loginsignuppageController=require('../controllers/loginsignuppage');

router.get('/loginpage',loginsignuppageController.loginpage);
router.get('/signuppage',loginsignuppageController.signuppage);

module.exports=router;