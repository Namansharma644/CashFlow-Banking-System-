const express=require("express");
const router=express.Router();
const authMiddleware=require("../middleware/auth.middleware");
const accountController=require("../controllers/account.controller");


router.post("/",authMiddleware.authMiddleware,accountController.accountCreate);
router.get("/", authMiddleware.authMiddleware, accountController.getUserAccountsController)
router.get("/balance/:accountId", authMiddleware.authMiddleware, accountController.getAccountBalanceController)


module.exports=router;
