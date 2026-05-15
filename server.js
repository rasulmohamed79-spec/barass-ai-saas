const express = require("express");
const session = require("express-session");

const app = express();

/* ================= CONFIG ================= */

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
secret: "BARASS_AI_SECRET",
resave: false,
saveUninitialized: true
}));

/* ================= DATABASE ================= */

const users = [];
const businesses = [];
const products = [];
const orders = [];
const notifications = [];
const activities = [];
const chats = [];

/* ================= AUTH ================= */

function auth(req,res,next){

if(!req.session.user){
return res.redirect("/");
}

next();

}

/* ================= HOME ================= */

app.get("/",(req,res)=>{

res.send(`

<!DOCTYPE html>
<html>
<head>

<title>BARASS AUTOMATION SERVICE</title>

<meta name="viewport" content="width=device-width, initial-scale=1.0"/>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial,sans-serif;
}

body{
height:100vh;
display:flex;
justify-content:center;
align-items:center;
background:
radial-gradient(circle at top,#0f172a,#020617);
overflow:hidden;
color:white;
}

/* BACKGROUND */

.bg1,.bg2{
position:absolute;
border-radius:50%;
filter:blur(180px);
opacity:0.18;
}

.bg1{
width:450px;
height:450px;
background:#22c55e;
top:-120px;
left:-120px;
}

.bg2{
width:450px;
height:450px;
background:#06b6d4;
bottom:-120px;
right:-120px;
}

/* CARD */

.card{
position:relative;
z-index:2;
width:400px;
padding:35px;
border-radius:28px;
background:rgba(255,255,255,0.06);
backdrop-filter:blur(25px);
border:1px solid rgba(255,255,255,0.08);
box-shadow:0 20px 45px rgba(0,0,0,0.45);
}

.logo{
font-size:34px;
font-weight:bold;
margin-bottom:8px;
}

.sub{
opacity:0.75;
margin-bottom:25px;
}

input,select{
width:100%;
padding:15px;
margin-top:15px;
border:none;
border-radius:14px;
background:#111827;
color:white;
outline:none;
font-size:15px;
}

button{
width:100%;
padding:15px;
margin-top:18px;
border:none;
border-radius:14px;
background:linear-gradient(90deg,#22c55e,#06b6d4);
color:white;
font-size:16px;
font-weight:bold;
cursor:pointer;
transition:0.3s;
}

button:hover{
transform:scale(1.03);
}

a{
color:#22c55e;
text-decoration:none;
}

.footer{
margin-top:20px;
text-align:center;
opacity:0.8;
}

</style>
</head>

<body>

<div class="bg1"></div>
<div class="bg2"></div>

<div class="card">

<div class="logo">🚀 BARASS</div>

<div class="sub">
AI AUTOMATION SERVICE
</div>

<form method="POST" action="/login">

<input name="email" placeholder="Email">

<input type="password" name="password" placeholder="Password">

<button>LOGIN</button>

</form>

<div class="footer">
No account?
<a href="/signup">Signup</a>
</div>

</div>

</body>
</html>

`);

});

/* ================= SIGNUP ================= */

app.get("/signup",(req,res)=>{

res.send(`

<!DOCTYPE html>
<html>
<head>

<title>Signup</title>

<meta name="viewport" content="width=device-width, initial-scale=1.0"/>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial;
}

body{
height:100vh;
display:flex;
justify-content:center;
align-items:center;
background:#020617;
color:white;
padding:20px;
}

.card{
width:420px;
padding:35px;
border-radius:25px;
background:rgba(255,255,255,0.05);
backdrop-filter:blur(20px);
}

input,select{
width:100%;
padding:15px;
margin-top:14px;
border:none;
border-radius:14px;
background:#111827;
color:white;
}

button{
width:100%;
padding:15px;
margin-top:18px;
border:none;
border-radius:14px;
background:linear-gradient(90deg,#22c55e,#06b6d4);
color:white;
font-weight:bold;
cursor:pointer;
}

a{
color:#22c55e;
text-decoration:none;
}

</style>

</head>

<body>

<div class="card">

<h1>Create Business Account</h1>

<form method="POST" action="/signup">

<input name="email" placeholder="Email">

<input type="password" name="password" placeholder="Password">

<input name="businessName" placeholder="Business Name">

<select name="businessType">

<option>Fashion</option>
<option>Shoes</option>
<option>Electronics</option>
<option>Cosmetics</option>
<option>General Store</option>

</select>

<input name="phone" placeholder="Phone Number">

<button>SIGNUP</button>

</form>

<br>

<a href="/">← Back</a>

</div>

</body>
</html>

`);

});

/* ================= SIGNUP POST ================= */

app.post("/signup",(req,res)=>{

const userId =
"BARASS-" +
Math.floor(Math.random()*999999);

const user = {
id:userId,
email:req.body.email,
password:req.body.password,
businessName:req.body.businessName,
businessType:req.body.businessType,
phone:req.body.phone
};

users.push(user);

businesses.push({
owner:userId,
name:req.body.businessName,
type:req.body.businessType
});

notifications.push("👤 New business joined");
activities.push("New signup created");

res.redirect("/");

});

/* ================= LOGIN ================= */

app.post("/login",(req,res)=>{

const user = users.find(u=>
u.email===req.body.email &&
u.password===req.body.password
);

if(!user){
return res.send("❌ Invalid Login");
}

req.session.user = user;

activities.push("User logged in");

res.redirect("/dashboard");

});

/* ================= DASHBOARD ================= */

app.get("/dashboard",auth,(req,res)=>{

const user = req.session.user;

const myProducts =
products.filter(p=>p.owner===user.id);

const myOrders =
orders.filter(o=>o.owner===user.id);

res.send(`

<!DOCTYPE html>
<html>
<head>

<title>BARASS DASHBOARD</title>

<meta name="viewport" content="width=device-width, initial-scale=1.0"/>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Arial;
}

body{
background:#030712;
color:white;
display:flex;
overflow-x:hidden;
}

/* SIDEBAR */

.sidebar{
width:270px;
height:100vh;
position:fixed;
left:0;
top:0;
background:rgba(15,23,42,0.96);
backdrop-filter:blur(25px);
padding:22px;
transition:0.3s;
border-right:1px solid rgba(255,255,255,0.06);
overflow:auto;
z-index:999;
}

.sidebar.hide{
transform:translateX(-100%);
}

.logo{
font-size:26px;
font-weight:bold;
margin-bottom:30px;
color:#22c55e;
}

.menu-title{
opacity:0.5;
margin-top:20px;
margin-bottom:10px;
font-size:13px;
}

.sidebar a{
display:flex;
align-items:center;
gap:12px;
padding:15px;
margin-top:12px;
border-radius:16px;
text-decoration:none;
color:white;
transition:0.3s;
background:rgba(255,255,255,0.03);
}

.sidebar a:hover{
background:linear-gradient(90deg,#22c55e,#06b6d4);
transform:translateX(5px);
}

/* MAIN */

.main{
margin-left:270px;
padding:20px;
width:100%;
}

/* TOPBAR */

.topbar{
height:75px;
background:rgba(15,23,42,0.9);
backdrop-filter:blur(25px);
border:1px solid rgba(255,255,255,0.05);
border-radius:20px;
display:flex;
justify-content:space-between;
align-items:center;
padding:0 20px;
margin-bottom:25px;
}

.left-top{
display:flex;
align-items:center;
gap:15px;
}

.menu-btn{
font-size:30px;
cursor:pointer;
}

.search{
width:320px;
padding:13px;
border:none;
border-radius:14px;
background:#111827;
color:white;
outline:none;
}

.profile{
display:flex;
align-items:center;
gap:12px;
}

.avatar{
width:45px;
height:45px;
border-radius:50%;
background:linear-gradient(90deg,#22c55e,#06b6d4);
display:flex;
justify-content:center;
align-items:center;
font-weight:bold;
}

/* ALERT */

.alert{
background:linear-gradient(90deg,#22c55e,#06b6d4);
padding:14px 18px;
border-radius:15px;
font-weight:bold;
margin-bottom:20px;
display:inline-block;
}

/* GRID */

.grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
gap:20px;
}

.card{
background:rgba(255,255,255,0.05);
backdrop-filter:blur(20px);
padding:22px;
border-radius:24px;
position:relative;
overflow:hidden;
border:1px solid rgba(255,255,255,0.05);
}

.card::before{
content:"";
position:absolute;
width:140px;
height:140px;
background:rgba(34,197,94,0.12);
border-radius:50%;
top:-40px;
right:-40px;
}

.big{
font-size:35px;
font-weight:bold;
color:#22c55e;
margin-bottom:8px;
}

/* BOX */

.box{
margin-top:25px;
padding:25px;
background:rgba(255,255,255,0.05);
border-radius:24px;
backdrop-filter:blur(20px);
border:1px solid rgba(255,255,255,0.05);
}

/* FORM */

input,select{
width:100%;
padding:14px;
margin-top:12px;
border:none;
border-radius:12px;
background:#111827;
color:white;
outline:none;
}

button{
padding:14px 20px;
margin-top:15px;
border:none;
border-radius:14px;
background:linear-gradient(90deg,#22c55e,#06b6d4);
color:white;
font-weight:bold;
cursor:pointer;
}

/* TABLE */

table{
width:100%;
margin-top:20px;
border-collapse:collapse;
}

th{
background:#111827;
padding:15px;
text-align:left;
}

td{
padding:15px;
border-bottom:1px solid rgba(255,255,255,0.05);
}

.activity{
padding:12px;
margin-top:10px;
border-radius:12px;
background:#111827;
}

/* MOBILE */

@media(max-width:900px){

.sidebar{
transform:translateX(-100%);
}

.sidebar.show{
transform:translateX(0);
}

.main{
margin-left:0;
}

.grid{
grid-template-columns:1fr;
}

.search{
width:170px;
}

}

</style>

</head>

<body>

<!-- SIDEBAR -->

<div class="sidebar" id="sidebar">

<div class="logo">
🚀 BARASS
</div>

<div class="menu-title">
MAIN
</div>

<a href="/dashboard">📊 Dashboard</a>
<a href="/orders">🧾 Orders</a>
<a href="/notifications">🔔 Notifications</a>
<a href="/messages">💬 Messages</a>

<div class="menu-title">
BUSINESS
</div>

<a href="#">📦 Inventory</a>
<a href="#">📈 Analytics</a>
<a href="#">🚚 Delivery</a>
<a href="#">🤖 AI Assistant</a>

<div class="menu-title">
ACCOUNT
</div>

<a href="/profile">👤 Profile</a>
<a href="/logout">🚪 Logout</a>

</div>

<!-- MAIN -->

<div class="main">

<!-- TOPBAR -->

<div class="topbar">

<div class="left-top">

<div class="menu-btn" onclick="toggleMenu()">
☰
</div>

<input class="search" placeholder="Search...">

</div>

<div class="profile">

<div>
${user.businessName}
</div>

<div class="avatar">
B
</div>

</div>

</div>

<div class="alert">
🔥 BARASS AI BUSINESS ENGINE ACTIVE
</div>

<!-- STATS -->

<div class="grid">

<div class="card">
<div class="big">${myProducts.length}</div>
Products
</div>

<div class="card">
<div class="big">${myOrders.length}</div>
Orders
</div>

<div class="card">
<div class="big">${notifications.length}</div>
Notifications
</div>

<div class="card">
<div class="big">99%</div>
Automation
</div>

</div>

<!-- ADD PRODUCT -->

<div class="box">

<h2>Add Product</h2>

<form method="POST" action="/add-product">

<input name="name" placeholder="Product Name">

<input name="price" placeholder="Price">

<input name="category" placeholder="Category">

<input name="brand" placeholder="Brand">

<input name="color" placeholder="Color">

<input name="size" placeholder="Size">

<select name="stock">

<option>in_stock</option>
<option>out_of_stock</option>

</select>

<input name="restock" placeholder="Restock ETA">

<button>Add Product</button>

</form>

</div>

<!-- PRODUCTS -->

<div class="box">

<h2>Product Catalog</h2>

<table>

<tr>
<th>Name</th>
<th>Price</th>
<th>Stock</th>
<th>Brand</th>
</tr>

${myProducts.map(p=>`
<tr>
<td>${p.name}</td>
<td>${p.price}</td>
<td>${p.stock}</td>
<td>${p.brand}</td>
</tr>
`).join("")}

</table>

</div>

<!-- AI CHAT -->

<div class="box">

<h2>AI Auto Reply Preview</h2>

<div class="activity">
🤖 Customer: Je bidhaa ipo?
</div>

<div class="activity">
🧠 AI: Ndiyo, bidhaa ipo kwenye stock ya ${user.businessName}.
</div>

</div>

<!-- ACTIVITY -->

<div class="box">

<h2>System Activity</h2>

${activities.map(a=>`
<div class="activity">
⚡ ${a}
</div>
`).join("")}

</div>

</div>

<script>

function toggleMenu(){

document
.getElementById("sidebar")
.classList.toggle("hide");

}

</script>

</body>
</html>

`);

});

/* ================= ADD PRODUCT ================= */

app.post("/add-product",auth,(req,res)=>{

const user = req.session.user;

products.push({

owner:user.id,

name:req.body.name,
price:req.body.price,
category:req.body.category,
brand:req.body.brand,
color:req.body.color,
size:req.body.size,

stock:req.body.stock,
restock:req.body.restock

});

notifications.push("📦 New product added");
activities.push("Product uploaded");

res.redirect("/dashboard");

});

/* ================= ORDERS ================= */

app.get("/orders",auth,(req,res)=>{

const user=req.session.user;

const myOrders =
orders.filter(o=>o.owner===user.id);

res.send(`

<h1>🧾 Orders</h1>

<ul>

${myOrders.map(o=>`
<li>
${o.id} - ${o.status}
</li>
`).join("")}

</ul>

<br>

<a href="/dashboard">← Back</a>

`);

});

/* ================= PROFILE ================= */

app.get("/profile",auth,(req,res)=>{

const user=req.session.user;

res.send(`

<h1>👤 Business Profile</h1>

<p><b>ID:</b> ${user.id}</p>

<p><b>Business:</b> ${user.businessName}</p>

<p><b>Type:</b> ${user.businessType}</p>

<p><b>Phone:</b> ${user.phone}</p>

<br>

<a href="/dashboard">← Back</a>

`);

});

/* ================= NOTIFICATIONS ================= */

app.get("/notifications",auth,(req,res)=>{

res.send(`

<h1>🔔 Notifications</h1>

<ul>

${notifications.map(n=>`
<li>${n}</li>
`).join("")}

</ul>

<br>

<a href="/dashboard">← Back</a>

`);

});

/* ================= MESSAGES ================= */

app.get("/messages",auth,(req,res)=>{

res.send(`

<h1>💬 Communication Center</h1>

<p>✔ AI Replies</p>
<p>✔ Dynamic Responses</p>
<p>✔ Customer Automation</p>

<br>

<a href="/dashboard">← Back</a>

`);

});

/* ================= LOGOUT ================= */

app.get("/logout",(req,res)=>{

req.session.destroy(()=>{
res.redirect("/");
});

});

/* ================= SERVER ================= */

app.listen(3000,()=>{

console.log("🚀 BARASS AI SAAS RUNNING");
console.log("🌐 http://localhost:3000");

});