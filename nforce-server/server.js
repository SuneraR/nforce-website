const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require('body-parser');
const cors = require('cors')
const auth = require('./middleware/auth');
const dotenv = require('dotenv')

const adminRoutes = require('./routes/admin');
const authRoutes = require('./routes/auth');
const addProduct =require('./routes/addProduct');
const addNews =require('./routes/addNews');
const removeProduct =require('./routes/removeProduct');
const removeNews =require('./routes/removeNews');

dotenv.config();
const app = express();
// app.use('/admin', auth, adminRoutes);

app.use(bodyParser.json());
app.use(cors());

app.use('/admin',adminRoutes); 
app.use('/auth', authRoutes);
app.use('/addproduct', addProduct);
app.use('/addnews', addNews);
app.use('/delete',removeProduct);
app.use('/delete',removeNews);

app.use('/uploads', express.static('uploads'));
// MongoDB Connection
const dbURI = process.env.DATABASE_URL;
mongoose.connect(dbURI, {})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));





app.get("/", (req, res) => {
    res.send("<h1><i>Hello World!</i></h1>");
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.listen(process.env.PORT, () => {
    console.log("Server is running.");
  });