const express=require('express')
const router=express.Router();
const userauthentication = require('../middleware/auth')

const admincontroller = require('../controllers/admincontroller');

router.get('/admin',admincontroller.adminpage);    
router.post('/staff/update-hours',admincontroller.updatestaffhours);
router.post('/report',admincontroller.report);

module.exports=router;