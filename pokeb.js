const express = require('express');
const cors = require('cors');

const app = express();


// Middleware
app.use(cors());
app.use(express.json());
app.get('/pokemon',async(req,res)=>{
    try{
    const name=req.query.name;
    const responce=await fetch(`
       https://pokeapi.co/api/v2/pokemon/${name} `);
    const data= await responce.json();
    console.log(data);
    if(!responce.ok){
        return res.status(responce.status).json();
    };
    res.json(data);
}catch(err){
     console.log(err);
     res.status(500).json({
         message:"Somthing Went Wrong"
     });
}
});
app.listen(3003,()=>{
    console.log("Server running in 3003 port")
})