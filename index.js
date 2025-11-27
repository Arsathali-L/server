require("dotenv").config();
const express = require("express");
const cors = require("cors");

const db = require("./db");
const productRouter = require("./routes/productRouter");
const userRouter = require("./routes/userRouter");

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();

/* -------------------- CORS -------------------- */
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://foodarsh.netlify.app"  // add your Netlify domain here
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  })
);

/* -------------------- JSON Parser -------------------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* -------------------- Stripe Webhook -------------------- */
app.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        req.headers["stripe-signature"],
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "payment_intent.succeeded") {
      console.log("💰 Payment successful");
    }

    res.sendStatus(200);
  }
);

/* -------------------- Routes -------------------- */
app.use("/api/products", productRouter);
app.use("/api/users", userRouter);

/* -------------------- Stripe Payment Intent -------------------- */
const calculateOrderAmount = (items) => {
  return items.reduce((total, item) => {
    const price = Number(item.price);
    const amount = Number(item.amount);
    return total + price * amount;
  }, 0);
};

app.post("/create-payment-intent", async (req, res) => {
  try {
    const { orderItems } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: "No order items" });
    }

    const totalPrice = calculateOrderAmount(orderItems);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalPrice * 100),
      currency: "usd",
    });

    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* -------------------- Start Server -------------------- */
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
