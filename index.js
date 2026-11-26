const express=require("express");
const app=express();
const mongoose=require("mongoose");
const path=require("path");
const chat=require("./models/chat.js");
const methodoverride=require("method-override");
app.use(express.urlencoded({extended:true}));

app.use(methodoverride("_method"));


app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

port=3000;

main().then(()=>{
    console.log("mongoose working");
}).catch((err)=>{
    console.log("an error occured",err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/newdb");
}

app.listen(port,()=>{
    console.log("server is working");
})
app.get("/",(req,res)=>{
    res.send("yep it is working");
});

// chat1= new chat({
//     from:"zendaya",
//     to:"tom",
//     message:"hey there this is zendaya, hope you all are doing fine!",
//     createdat: new Date(),

// });
// chat1.save().then((res)=>{
//     console.log("chat saved successfully");
//     console.log(res);
// }).catch(()=>{
//     console.log("an error occured");
// });
app.use(express.static(path.join(__dirname,"public")));

//index route
app.get("/chats",async(req,res)=>{
    let allchats=await chat.find();
    res.render("index.ejs",{chats:allchats});
});

// new route
app.get("/chats/new",(req,res)=>{
   // res.send("working");
    res.render("new.ejs");
});

// create route
app.post("/chats",(req,res)=>{
    let{from,message,to}=req.body;
    let newchat= new chat({
        from:from,
        message:message,
        to:to,
        createdat:new Date()
    });
     newchat.save().then(()=>{
        console.log("chat saved successfully");
    })
    .catch(()=>{
        condole.log("an error occured");
    })
    res.redirect("/chats");
});

//edit route
app.get("/chats/:id/edit",async (req,res)=>{
    let {id}=req.params;
    let chatid= await chat.findById(id);
    res.render("edit.ejs",{chatid});
})

//update route
app.put("/chats/:chatid", async (req,res)=>{
    let {chatid}=req.params;
    let {message:newmsg}=req.body;
    let upchat= await chat.findByIdAndUpdate(chatid,{message:newmsg},{runvalidators:true,new:true});
    // console.log(upchat);
    res.redirect("/chats");
})

// destroy route
app.delete("/chat/:id/",async(req,res)=>{
    let {id}=req.params;
    let delchat= await chat.findByIdAndDelete(id);
    console.log(delchat);
    res.redirect("/chats");
})