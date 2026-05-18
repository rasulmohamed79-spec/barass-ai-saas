const express = require("express");
const session = require("express-session");

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: "BARASS_FINAL_SECRET",
  resave: false,
  saveUninitialized: true
}));

/* ================= DATABASE ================= */

const DB = {
  users: [],
  products: [],
  orders: [],
  notifications: [],
  activities: []
};

/* ================= WHATSAPP MOCK SAFE ENGINE ================= */

let WA = {
  pairingCode: null,
  connected: false
};

/* ================= AUTH ================= */

function auth(req, res, next) {
  if (!req.session.user) return res.redirect("/");
  next();
}

/* ================= HOME ================= */

app.get("/", (req, res) => {

res.send(`
<!DOCTYPE html>
<html>
<head>
<title>BARASS LOGIN</title>
<style>
body{
margin:0;
height:100vh;
display:flex;
justify-content:center;
align-items:center;
background:#020617;
color:white;
font-family:Arial;
}
.card{
width:350px;
padding:30px;
background:rgba(255,255,255,0.06);
border-radius:20px;
}
input{
width:100%;
padding:12px;
margin-top:10px;
border-radius:10px;
border:none;
background:#111827;
color:white;
}
button{
width:100%;
padding:12px;
margin-top:15px;
border:none;
border-radius:10px;
background:linear-gradient(90deg,#22c55e,#06b6d4);
color:white;
font-weight:bold;
}
a{color:#22c55e}
</style>
</head>
<body>

<div class="card">
<h2>🚀 BARASS LOGIN</h2>

<form method="POST" action="/login">
<input name="email" placeholder="Email">
<input name="password" type="password" placeholder="Password">
<button>LOGIN</button>
</form>

<p>No account? <a href="/signup">Create account</a></p>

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
<style>
body{
background:#020617;
color:white;
display:flex;
justify-content:center;
align-items:center;
height:100vh;
font-family:Arial;
}
.card{
width:360px;
padding:30px;
background:rgba(255,255,255,0.06);
border-radius:20px;
}
input{
width:100%;
padding:12px;
margin-top:10px;
border-radius:10px;
border:none;
background:#111827;
color:white;
}
small{
color:#9ca3af;
display:block;
margin-top:5px;
}
button{
width:100%;
padding:12px;
margin-top:15px;
border:none;
border-radius:10px;
background:linear-gradient(90deg,#22c55e,#06b6d4);
color:white;
font-weight:bold;
}
</style>
</head>
<body>

<div class="card">

<h2>🟢 Create Business Account</h2>

<form method="POST" action="/signup">

<input name="email" placeholder="Email" required>
<small>👉 Utatumia hii ku-login</small>

<input name="password" type="password" placeholder="Password" required>
<small>👉 Usisahau password yako</small>

<input name="businessName" placeholder="Business Name" required>
<small>👉 Jina la biashara yako (itaonekana dashboard)</small>

<input name="phone" placeholder="Phone Number">
<small>👉 Optional: kwa mawasiliano</small>

<button>SIGNUP</button>

</form>

</div>

</body>
</html>
`);

});

/* ================= SIGNUP POST ================= */

app.post("/signup",(req,res)=>{

DB.users.push({
id:"BARASS-"+Date.now(),
email:req.body.email,
password:req.body.password,
businessName:req.body.businessName,
phone:req.body.phone
});

DB.activities.push("New user registered");

res.redirect("/");
});

/* ================= LOGIN ================= */

app.post("/login",(req,res)=>{

const user = DB.users.find(u =>
u.email === req.body.email &&
u.password === req.body.password
);

if(!user) return res.send("❌ Invalid login");

req.session.user = user;

res.redirect("/dashboard");

});

/* ================= DASHBOARD (LEGEND UI ORIGINAL STYLE) ================= */

app.get("/dashboard", auth, (req,res)=>{

const user = req.session.user;

const myProducts = DB.products.filter(p=>p.owner===user.id);

res.send(`
<!DOCTYPE html>
<html>
<head>
<title>DASHBOARD</title>
<style>

body{
margin:0;
background:#030712;
color:white;
font-family:Arial;
display:flex;
}

.sidebar{
width:250px;
height:100vh;
background:#0f172a;
padding:20px;
position:fixed;
}

.sidebar a{
display:block;
padding:12px;
margin-top:10px;
background:#111827;
color:white;
text-decoration:none;
border-radius:10px;
}

.main{
margin-left:260px;
padding:20px;
width:100%;
}

.grid{
display:grid;
grid-template-columns:repeat(4,1fr);
gap:15px;
}

.card{
background:#111827;
padding:20px;
border-radius:15px;
}

.box{
background:#111827;
padding:20px;
margin-top:20px;
border-radius:15px;
}

input,button{
width:100%;
padding:10px;
margin-top:10px;
border-radius:10px;
border:none;
}

button{
background:linear-gradient(90deg,#22c55e,#06b6d4);
color:white;
}

</style>
</head>
<body>

<div class="sidebar">
<h2>🚀 BARASS</h2>
<a href="/dashboard">Dashboard</a>
<a href="/logout">Logout</a>
</div>

<div class="main">

<h2>👋 Welcome ${user.businessName}</h2>

<h3>WhatsApp: ${WA.connected ? "🟢 Connected" : "🔴 Offline"}</h3>

<div class="grid">

<div class="card">Products: ${myProducts.length}</div>
<div class="card">Orders: ${DB.orders.length}</div>
<div class="card">Notifications: ${DB.notifications.length}</div>
<div class="card">Automation: 99%</div>

</div>

<div class="box">

<h2>📲 WhatsApp Pairing Code</h2>

<button onclick="gen()">Generate Code</button>

<h3 id="code">${WA.pairingCode || "Click generate"}</h3>

<button onclick="copy()">Copy Code</button>

</div>

<div class="box">

<h2>➕ Add Product</h2>

<form method="POST" action="/add-product">

<input name="name" placeholder="Product Name" required>
<input name="price" placeholder="Price" required>
<input name="stock" placeholder="Stock" required>

<button>Add</button>

</form>

</div>

<div class="box">

<h2>📦 Products</h2>

${myProducts.map(p=>`
<div>${p.name} - ${p.price} - Stock: ${p.stock}</div>
`).join("")}

</div>

</div>

<script>

function gen(){
fetch("/generate-code")
.then(r=>r.json())
.then(d=>{
document.getElementById("code").innerText = d.code;
});
}

function copy(){
navigator.clipboard.writeText(document.getElementById("code").innerText);
alert("Copied");
}

</script>

</body>
</html>
`);

});

/* ================= GENERATE CODE (SAFE) ================= */

app.get("/generate-code", auth, (req,res)=>{

WA.pairingCode = "BARASS-" + Math.floor(100000 + Math.random()*900000);

res.json({ code: WA.pairingCode });

});

/* ================= ADD PRODUCT ================= */

app.post("/add-product", auth, (req,res)=>{

const user = req.session.user;

DB.products.push({
owner:user.id,
name:req.body.name,
price:req.body.price,
stock:req.body.stock
});

res.redirect("/dashboard");

});

/* ================= LOGOUT ================= */

app.get("/logout",(req,res)=>{
req.session.destroy(()=>res.redirect("/"));
});

/* ================= SERVER ================= */

app.listen(3000,()=>{
console.log("🚀 BARASS FINAL SYSTEM RUNNING");
});