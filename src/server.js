const express=require('express');

const app=express();

app.use(express.json());



const products=[

{
id:1,
name:"Laptop",
price:55000,
category:"Electronics",
inStock:true
},

{
id:2,
name:"Shoes",
price:3000,
category:"Fashion",
inStock:true
},

{
id:3,
name:"Phone",
price:25000,
category:"Electronics",
inStock:false
},

{
id:4,
name:"Watch",
price:5000,
category:"Accessories",
inStock:true
},

{
id:5,
name:"Bag",
price:2000,
category:"Fashion",
inStock:true
}

];



let cart=[];



app.get('/products',(req,res)=>{

res.status(200).json({

success:true,
count:products.length,
data:products

});

});



app.post('/cart/add/:id',(req,res)=>{

const id=parseInt(req.params.id);

const product=products.find(p=>p.id===id);

if(!product){

return res.status(404).json({

success:false,
message:"Product not found"

});

}

cart.push(product);

res.status(201).json({

success:true,
message:`${product.name} added to cart`,
cart

});

});



app.delete('/cart/remove/:id',(req,res)=>{

const id=parseInt(req.params.id);

cart=cart.filter(product=>product.id!==id);

res.status(200).json({

success:true,
message:`Product ${id} removed from cart`,
cart

});

});



app.get('/cart',(req,res)=>{

res.status(200).json({

success:true,
count:cart.length,
data:cart

});

});



app.get('/products/filter',(req,res)=>{

const category=req.query.category;

const maxPrice=parseInt(req.query.maxPrice);

const filtered=products.filter(product=>

product.category===category &&
product.price<=maxPrice

);

res.status(200).json({

success:true,
data:filtered

});

});



app.get('/cart/total',(req,res)=>{

const total=cart.reduce(

(sum,item)=>sum+item.price,0

);

let finalAmount=total;

let discount=0;

if(total>5000){

discount=total*0.10;

finalAmount=total-discount;

}

res.status(200).json({

success:true,
total,
discount,
finalAmount

});

});



app.get('/cart/sort',(req,res)=>{

const sorted=[...cart].sort(

(a,b)=>a.price-b.price

);

res.status(200).json({

success:true,
data:sorted

});

});



app.listen(3000,()=>{

console.log("Server running on port 3000");

});