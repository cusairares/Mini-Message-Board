import { render } from "ejs";
import express from "express"
import { messages } from "./messages.js";
const router  = express.Router();


router.get("/",(req,res)=>{
    res.render("message/list",{title:"Welcome to the Message Board!",list:messages})
})

router.get("/new",(req,res)=>{
    res.render("new",{})
})

router.use(express.urlencoded({ extended: true }));
router.post("/new",(req,res)=>{
    console.log( req.body);
    messages.push({text:req.body.text,user:req.body.user,added:new Date()})
    res.redirect("/");
})

export {router}