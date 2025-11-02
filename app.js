import express from "express"
import path from 'path';
import { fileURLToPath } from 'url';
import { router } from "./router.js";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));


app.use("/",router)

app.listen(3000,()=>{
    console.log("open")
})