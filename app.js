const express=require('express');
const app=express();
const Path=require('path');
const UserModel=require('./models/user');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(Path.join(__dirname,'public')));
app.set('view engine', 'ejs');   

app.get('/',(req,res)=>{
    res.render("index");
}
);

app.get('/read', async(req,res)=>{
    let allusers=await UserModel.find();
    res.render("read",{allusers});
}
);

app.post('/create',async (req,res)=>{
    let{name,email,image}=req.body;
   let createuser=  await UserModel.create({
        name
        ,email
        ,image
    });
    res.redirect('/read');
});

app.get('/delete/:id', async(req,res)=>{
    let userid=req.params.id;
    await UserModel.findByIdAndDelete(userid);
    res.redirect('/read');
}
);
app.listen(3000);