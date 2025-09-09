const express = require('express');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const connectDB = require('./database/db.js');

connectDB();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth.js");
const perfumeRoutes = require("./routes/perfume.js");

// 👇 FIX: mount routers with a base path, not directly on ":id"
app.use("/auth", authRoutes);       // login, register, profile under /auth/*
app.use("/perfumes", perfumeRoutes); // all perfume related routes


app.listen(5000, () => {
  console.log('Server is running on port 5000');
});
