const mongoose=require("mongoose");
main().then(()=>{
    console.log("mongoose working");
}).catch((err)=>{
    console.log("an error occured",err);
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/newdb");
}

const chat=require("./models/chat.js");


const chats = [
    {
        from: "zendaya",
        to: "tom",
        message: "Hey! How are you doing?",
        createdat: new Date()
    },
    {
        from: "tom",
        to: "zendaya",
        message: "I'm doing great! What about you?",
        createdat: new Date()
    },
    {
        from: "sam",
        to: "alex",
        message: "Are we meeting today?",
        createdat: new Date()
    },
    {
        from: "alex",
        to: "sam",
        message: "Yes, let's meet at 5 PM.",
        createdat: new Date()
    },
    {
        from: "john",
        to: "emma",
        message: "Did you complete the assignment?",
        createdat: new Date()
    },
    {
        from: "emma",
        to: "john",
        message: "Yes, I submitted it yesterday.",
        createdat: new Date()
    },
    {
        from: "sarah",
        to: "mike",
        message: "Let's go for coffee tomorrow.",
        createdat: new Date()
    },
    {
        from: "mike",
        to: "sarah",
        message: "Sure! Sounds like a plan.",
        createdat: new Date()
    },
    {
        from: "riya",
        to: "priya",
        message: "Have you started learning JavaScript?",
        createdat: new Date()
    },
    {
        from: "priya",
        to: "riya",
        message: "Yes, I am learning async await.",
        createdat: new Date()
    },
    {
        from: "rahul",
        to: "aman",
        message: "Did you push the code to GitHub?",
        createdat: new Date()
    }
   
];
chat.insertMany(chats).then((res)=>{
    console.log("the chats are inserted");
    console.log(res);
}).catch((err)=>{
    console.log("an error occurred");
    console.log(err);
})