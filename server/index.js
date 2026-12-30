import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Razorpay from "razorpay";
import crypto from "crypto";
dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req,res)=>res.json({ok:true,store:"Sumukha Collections"}));

// Create an order on the server. Never expose the Razorpay secret in browser code.
app.post("/api/payment/create-order", async (req,res)=>{
  try {
    const amount = Number(req.body.amount);
    if (!Number.isFinite(amount) || amount < 1) return res.status(400).json({error:"Invalid amount"});
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) return res.status(503).json({error:"Payment gateway is not configured yet"});
    const razorpay = new Razorpay({key_id:process.env.RAZORPAY_KEY_ID,key_secret:process.env.RAZORPAY_KEY_SECRET});
    const order = await razorpay.orders.create({amount:Math.round(amount*100),currency:"INR",receipt:`sc_${Date.now()}`});
    res.json({orderId:order.id,amount:order.amount,currency:order.currency,keyId:process.env.RAZORPAY_KEY_ID});
  } catch(e) { res.status(500).json({error:"Could not create payment order"}); }
});

app.post("/api/payment/verify", (req,res)=>{
  const {razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body;
  const expected=crypto.createHmac("sha256",process.env.RAZORPAY_KEY_SECRET||"").update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  if(!razorpay_signature || expected!==razorpay_signature) return res.status(400).json({verified:false});
  res.json({verified:true});
});

app.listen(process.env.PORT||5000,()=>console.log(`Sumukha API running on ${process.env.PORT||5000}`));
