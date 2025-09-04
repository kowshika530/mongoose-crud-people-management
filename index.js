//mongoose load from library
const mongoose = require('mongoose');
//let's connect the mongoDB 
mongoose.connect("mongodb://localhost:27017/testdb")
.then(async ()=> {
     const Person= mongoose.model("person",{name:String,age:Number,dept:String,city:String},"myperson");
     await Person.create({name:"Kowshika",age:20,dept:"Aiml",city:"Cbe"});
     await Person.create({name:"Mathi",age:19,dept:"Aiml",city:"cbe"});
      await Person.create({name:"Priya",age:19,dept:"Aiml",city:"Mtp"});
       await Person.create({name:"Hima",age:20,dept:"Aiml",city:"Bangolore"}); 
       await Person.create({name:"Swetha",age:19,dept:"Aiml",city:"Sathy"});
     console.log("persons Added!");
     //Read 
      const allpeople=await  Person.find();
      console.log("All people:",allpeople);
      //update 
      await Person.updateOne({name:"Priya"} ,{age:20});
       console.log("Age updated!");
       //delete
       await Person.deleteOne({name:"Hima"});
       console.log("Deleted successfully!") 
       //youngest
       const youngest = await Person.find().sort({ age: 1 }).limit(1);
       console.log("Youngest one:", youngest);
        // Eldest
         const eldest = await Person.find().sort({ age: -1 }).limit(1);
        console.log("Eldest one:", eldest);
        await mongoose.disconnect();
})
.catch(err=>console.error(err));
