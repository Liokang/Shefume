const mongoose = require("mongoose");
const Product = require("./Product");

// Define schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // no duplicate emails
      lowercase: true,
    },
    password: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    cart: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",   // references Product schema
      },
      quantity: {
        type: Number,
        default: 1,
      },
    },
  ],
   order: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",   // references Product schema
      },
      quantity: {
        type: Number,
        default: 1,
      },
    },
  ]
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

// Create model
const User = mongoose.model("User", userSchema);

module.exports = User;


