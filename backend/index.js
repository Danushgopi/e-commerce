const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");


const port = process.env.PORT || 4000;

app.use(express.json());
app.use(cors());

// --------- MongoDB Connection ----------
const MONGO_URI = "mongodb+srv://Shoppy:Shoppy%40123@cluster0.vsa4qs8.mongodb.net/ShoppyDB";
mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection failed:", err.message));

// --------- Image Upload ----------
const storage = multer.diskStorage({
  destination: './upload/images',
  filename: (req, file, cb) => cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage });
app.post("/upload", upload.single('product'), (req, res) => {
  res.json({ success: 1, image_url: `/images/${req.file.filename}` });
});
app.use('/images', express.static('upload/images'));

// --------- Auth Middleware ----------
const fetchuser = async (req, res, next) => {
  const token = req.header("auth-token");
  if (!token) return res.status(401).send({ errors: "Please authenticate using a valid token" });

  try {
    const data = jwt.verify(token, "secret_ecom");
    req.user = data.user;
    next();
  } catch (error) {
    res.status(401).send({ errors: "Please authenticate using a valid token" });
  }
};

// --------- Models ----------
const Users = mongoose.model("Users", {
  name: String,
  email: { type: String, unique: true },
  password: String,
  cartData: Object,
  date: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", {
  id: { type: Number, required: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  new_price: Number,
  old_price: Number,
  date: { type: Date, default: Date.now },
  available: { type: Boolean, default: true }
});


// --------- Routes ----------

// Root
app.get("/", (req, res) => res.send("Root"));

// Signup
app.post('/signup', async (req, res) => {
  const { username, email, password } = req.body;
  let success = false;

  if (await Users.findOne({ email })) {
    return res.status(400).json({ success, errors: "User already exists" });
  }

  const cart = {};
  for (let i = 0; i < 300; i++) cart[i] = 0;

  const user = new Users({ name: username, email, password, cartData: cart });
  await user.save();

  const token = jwt.sign({ user: { id: user._id } }, 'secret_ecom');
  success = true;
  res.json({ success, token });
});

// Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  let success = false;
  const user = await Users.findOne({ email });

  if (!user || user.password !== password) {
    return res.status(400).json({ success, errors: "Invalid email/password" });
  }

  const token = jwt.sign({ user: { id: user._id } }, 'secret_ecom');
  success = true;
  res.json({ success, token });
});

// Products CRUD
app.get("/allproducts", async (req, res) => res.json(await Product.find()));
app.get("/newcollections", async (req, res) => {
  const products = await Product.find();
  res.json(products.slice(-8));
});
app.get("/popularinwomen", async (req, res) => {
  const products = await Product.find({ category: "women" });
  res.json(products.slice(0, 4));
});
app.post("/relatedproducts", async (req, res) => {
  const { category } = req.body;
  const products = await Product.find({ category });
  res.json(products.slice(0, 4));
});
app.post("/addproduct", async (req, res) => {
  const products = await Product.find();
  const id = products.length > 0 ? products[products.length - 1].id + 1 : 1;
  const product = new Product({ id, ...req.body });
  await product.save();
  res.json({ success: true, name: req.body.name });
});
app.post("/removeproduct", async (req, res) => {
  await Product.findOneAndDelete({ id: req.body.id });
  res.json({ success: true, name: req.body.name });
});

// Cart Operations
app.post('/addtocart', fetchuser, async (req, res) => {
  const userData = await Users.findById(req.user.id);
  userData.cartData[req.body.itemId] += 1;
  await Users.findByIdAndUpdate(req.user.id, { cartData: userData.cartData });
  res.send("Added");
});
app.post('/removefromcart', fetchuser, async (req, res) => {
  const userData = await Users.findById(req.user.id);
  if (userData.cartData[req.body.itemId] > 0) userData.cartData[req.body.itemId] -= 1;
  await Users.findByIdAndUpdate(req.user.id, { cartData: userData.cartData });
  res.send("Removed");
});
app.post('/getcart', fetchuser, async (req, res) => {
  const userData = await Users.findById(req.user.id);
  res.json(userData.cartData);
});

// Payment Processing
app.post("/api/payment", fetchuser, async (req, res) => {
  try {
    const { amount, items } = req.body;
    if (!amount || !items || items.length === 0) {
      return res.status(400).json({ success: false, message: "Invalid payment data" });
    }

    // Clear user's cart in DB
    const user = await Users.findById(req.user.id);
    for (let key in user.cartData) user.cartData[key] = 0;
    await Users.findByIdAndUpdate(req.user.id, { cartData: user.cartData });

    console.log("Payment successful for user:", req.user.id, { amount, items });

    res.json({ success: true, message: "Payment successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// --------- Start Server ----------
app.listen(port, () => console.log(`Server running on port ${port}`));
