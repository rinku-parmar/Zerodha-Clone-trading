require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const { HoldingModel } = require("./model/HoldingModel");
const { OrdersModel } = require("./model/OrdersModel");
const { PositionsModel } = require("./model/PositionsModel");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./model/UserModel");

const auth = require("./middleware/auth");

const app = express();

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

app.use(cors());
app.use(express.json());

/* ---------------- FETCH DATA ---------------- */

app.get("/holdings", auth, async (req, res) => {
  const holdings = await HoldingModel.find({
    userId: req.user.id
  });

  res.json(holdings);
});

app.get("/positions", auth, async (req, res) => {
  const positions = await PositionsModel.find({
    userId: req.user.id
  });

  res.json(positions);
});

app.get("/orders", auth, async (req, res) => {
  const orders = await OrdersModel.find({
    userId: req.user.id
  });

  res.json(orders);
});

/* ---------------- PLACE ORDER ---------------- */

app.post("/orders", auth, async (req, res) => {

  const { name, mode } = req.body;

  const qty = Number(req.body.qty);
  const price = Number(req.body.price);

  try {

    /* ---- Save order history ---- */

    const newOrder = new OrdersModel({
      name,
      qty,
      price,
      mode,
      userId: req.user.id
    });

    await newOrder.save();

    /* ---- Find existing holding ---- */

    let holding = await HoldingModel.findOne({
      name,
      userId: req.user.id
    });

    /* ---------- BUY ---------- */

    if (mode === "BUY") {

      if (!holding) {

        const newHolding = new HoldingModel({
          name,
          qty,
          avg: price,
          price,
          net: "0%",
          day: "0",
          userId: req.user.id
        });

        await newHolding.save();

      } else {

        const totalQty = holding.qty + qty;

        const newAvg =
          ((holding.avg * holding.qty) + (price * qty)) / totalQty;

        holding.qty = totalQty;
        holding.avg = newAvg;
        holding.price = price;

        await holding.save();
      }
    }

    /* ---------- SELL ---------- */

    if (mode === "SELL") {

      if (!holding || holding.qty < qty) {
        return res.status(400).send("Not enough stock to sell");
      }

      holding.qty -= qty;

      if (holding.qty === 0) {

        await HoldingModel.deleteOne({
          name,
          userId: req.user.id
        });

      } else {

        await holding.save();
      }
    }

    res.send("Order processed");

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Order failed"
    });

  }
});

/* ---------------- DELETE HOLDING ---------------- */

app.delete("/holding/:name", auth, async (req, res) => {

  const stockName = req.params.name;

  try {

    await HoldingModel.deleteOne({
      name: stockName,
      userId: req.user.id
    });

    res.json({
      message: "Holding deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      error: "Delete failed"
    });

  }

});

/* ---------------- REGISTER ---------------- */

app.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  try {

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      message: "User registered successfully"
    });

  } catch (error) {

    res.status(500).json({
      error: "Registration failed"
    });

  }
});

/* ---------------- LOGIN ---------------- */

// app.post("/login", async (req, res) => {

//   const { email, password } = req.body;

//   try {

//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(400).json({
//         message: "User not found"
//       });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);

//     if (!isMatch) {
//       return res.status(400).json({
//         message: "Invalid password"
//       });
//     }

//     const token = jwt.sign(
//       { id: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email
//       }
//     });

//   } catch (error) {

//     console.log(error);

//     res.status(500).json({
//       error: "Login failed"
//     });

//   }
// });


app.post("/login", async (req,res)=>{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
return res.status(400).json({message:"User not found"});
}

const token = jwt.sign(
{
id: user._id,
email: user.email
},
process.env.JWT_SECRET
);

res.json({
token: token,
user: user
});

});
/* ---------------- DATABASE ---------------- */

mongoose.connect(uri)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});