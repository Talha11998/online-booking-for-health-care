const express=require('express')
const router=express.Router();
const path=require('path');
const Controller=require('../controllers/user');
const userauthentication = require('../middleware/auth')


router.post('/signingup',Controller.signup);
router.post('/logindetails',Controller.login);
router.get('/logout',Controller.logout);
router.get('/loyaltyprogram',Controller.loyaltyprogram);
router.post('/loyalty',userauthentication.authenticate,Controller.loyalty);

module.exports=router;