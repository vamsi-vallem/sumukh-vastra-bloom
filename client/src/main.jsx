import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Search, Heart, ShoppingBag, Menu, X, ChevronRight, ArrowRight, Star, Truck, ShieldCheck, RefreshCw, MessageCircle, Plus, Minus, Package, LayoutDashboard, CheckCircle2 } from "lucide-react";
import "./styles.css";

const WA_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "919999999999";
const products = [
  {id:1,name:"Kanchipuram Bridal Silk",category:"Silk Sarees",price:8499,old:9999,tag:"Bestseller",fabric:"Pure silk",color:"Wine",img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900"},
  {id:2,name:"Banarasi Heritage Weave",category:"Banarasi Sarees",price:6299,old:7499,tag:"New arrival",fabric:"Silk blend",color:"Gold",img:"https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=900"},
  {id:3,name:"Soft Cotton Elegance",category:"Cotton Sarees",price:1899,old:2299,tag:"Everyday favourite",fabric:"Cotton",color:"Green",img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900"},
  {id:4,name:"Temple Border Classic",category:"Silk Sarees",price:7199,old:8299,tag:"Handpicked",fabric:"Art silk",color:"Maroon",img:"https://images.unsplash.com/photo-1610189012906-4c3c4b6a9f5b?w=900"},
  {id:5,name:"Floral Organza Dream",category:"Designer Sarees",price:3499,old:4199,tag:"Trending",fabric:"Organza",color:"Pink",img:"https://images.unsplash.com/photo-1610030469668-8e9f641aaf4f?w=900"},
  {id:6,name:"Mysore Crepe Grace",category:"Designer Sarees",price:2799,old:3299,tag:"Elegant pick",fabric:"Crepe",color:"Blue",img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900"}
];
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };

function App(){
  const [category,setCategory] = useState("All Sarees");
  const [search,setSearch] = useState("");
  const [wishlist,setWishlist] = useState(()=>read("sc-wishlist",[]));
  const [cart,setCart] = useState(()=>read("sc-cart",[]));
  const [page,setPage] = useState("shop");
  const [drawer,setDrawer] = useState("");
  const [selected,setSelected] = useState(null);
  const [notice,setNotice] = useState("");
  const [order,setOrder] = useState(null);
  const [trackId,setTrackId] = useState("");
  const [trackResult,setTrackResult] = useState(null);
  const [orders,setOrders] = useState(()=>read("sc-orders",[]));
  const [mobileMenu,setMobileMenu] = useState(false);
  const [checkout,setCheckout] = useState({name:"",phone:"",email:"",address:"",city:"",pincode:"",payment:"COD"});
  const [adminTab,setAdminTab] = useState("orders");

  const save = (key,value,setter) => { setter(value); localStorage.setItem(key,JSON.stringify(value)); };
  const filtered = useMemo(()=>products.filter(p=>(category==="All Sarees"||p.category===category) && (p.name+" "+p.category+" "+p.fabric).toLowerCase().includes(search.toLowerCase())),[category,search]);
  const count = cart.reduce((a,b)=>a+b.qty,0);
  const subtotal = cart.reduce((a,b)=>a+b.price*b.qty,0);
  const toast = msg => { setNotice(msg); setTimeout(()=>setNotice(""),2300); };
  const toggleWish = id => { const next=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id]; save("sc-wishlist",next,setWishlist); toast(next.includes(id)?"Added to wishlist":"Removed from wishlist"); };
  const addCart = p => { const next=cart.some(x=>x.id===p.id)?cart.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...cart,{...p,qty:1}]; save("sc-cart",next,setCart); toast("Added to your bag"); };
  const changeQty = (id,d) => save("sc-cart",cart.map(x=>x.id===id?{...x,qty:Math.max(1,x.qty+d)}:x),setCart);
  const removeCart = id => save("sc-cart",cart.filter(x=>x.id!==id),setCart);
  const placeOrder = e => {
    e.preventDefault();
    if(!cart.length) return;
    const id="SC"+Date.now().toString().slice(-8);
    const item={id,customer:checkout.name,phone:checkout.phone,address:`${checkout.address}, ${checkout.city} - ${checkout.pincode}`,items:cart,total:subtotal,status:"Order received",payment:checkout.payment,date:new Date().toLocaleDateString("en-IN")};
    const next=[item,...orders]; save("sc-orders",next,setOrders); save("sc-cart",[],setCart); setOrder(item); setDrawer(""); setPage("confirmation");
  };
  const nav = p => {setPage(p);setDrawer("");setMobileMenu(false);window.scrollTo({top:0,behavior:"smooth"});};
  const whatsapp = msg => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  return <div className="app">
    <div className="announcement">A little tradition, delivered with love · Free shipping on orders above ₹2,999</div>
    <header className="header">
      <button className="icon-btn mobile-only" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button>
      <a className="brand" onClick={()=>nav("shop")}><img className="brand-logo" src="/sumukha-logo.png" alt="Sumukha Collections logo"/><span><b>SUMUKHA</b><small>COLLECTIONS</small></span></a>
      <nav className={mobileMenu?"nav open":"nav"}>
        <button onClick={()=>{setCategory("All Sarees");nav("shop")}}>Home</button>
        {["Silk Sarees","Banarasi Sarees","Cotton Sarees","Designer Sarees"].map(c=><button key={c} onClick={()=>{setCategory(c);nav("shop")}}>{c}</button>)}
        <button onClick={()=>nav("track")}>Track Order</button>
      </nav>
      <div className="header-actions">
        <label className="searchbox"><Search size={17}/><input value={search} onChange={e=>{setSearch(e.target.value);nav("shop")}} placeholder="Search sarees"/></label>
        <button className="icon-btn" aria-label="Wishlist" onClick={()=>setDrawer("wishlist")}><Heart/><span className="count">{wishlist.length}</span></button>
        <button className="icon-btn" aria-label="Cart" onClick={()=>setDrawer("cart")}><ShoppingBag/><span className="count">{count}</span></button>
      </div>
    </header>

    {page==="shop" && <>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">THE ART OF INDIAN DRAPING</span><h1>Grace in every<br/><i>weave.</i></h1><p>Discover sarees that celebrate your story, your traditions and every beautiful occasion.</p><button className="primary" onClick={()=>document.getElementById("collections").scrollIntoView({behavior:"smooth"})}>Explore collection <ArrowRight size={17}/></button><div className="hero-note"><span>✦</span> Curated with care, made to be treasured</div></div>
        <div className="hero-image"><img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1400" alt="Traditional Indian saree"/></div>
        <div className="hero-stamp">TIMELESS<br/>BY DESIGN</div>
      </section>
      <section className="promise">
        <div><Truck/><span><b>Pan-India delivery</b><small>To your doorstep</small></span></div><div><ShieldCheck/><span><b>Secure shopping</b><small>Safe checkout</small></span></div><div><RefreshCw/><span><b>Easy assistance</b><small>We're here to help</small></span></div>
      </section>
      <section className="section" id="collections">
        <div className="section-heading"><div><span className="eyebrow">A WORLD OF WEAVES</span><h2>Find your <i>forever saree</i></h2></div><p>Thoughtfully selected pieces for the moments that matter.</p></div>
        <div className="category-pills">{["All Sarees","Silk Sarees","Banarasi Sarees","Cotton Sarees","Designer Sarees"].map(c=><button className={category===c?"active":""} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div>
        <div className="product-grid">{filtered.map(p=><article className="product" key={p.id}>
          <div className="product-image" onClick={()=>setSelected(p)}><img src={p.img} alt={p.name}/><span className="tag">{p.tag}</span><button className={"wish "+(wishlist.includes(p.id)?"chosen":"")} onClick={e=>{e.stopPropagation();toggleWish(p.id)}}><Heart size={18} fill={wishlist.includes(p.id)?"currentColor":"none"}/></button><button className="quick-add" onClick={e=>{e.stopPropagation();addCart(p)}}>Add to bag <Plus size={15}/></button></div>
          <div className="product-info"><div><h3 onClick={()=>setSelected(p)}>{p.name}</h3><small>{p.fabric} · {p.color}</small></div><div className="price">{money(p.price)} <del>{money(p.old)}</del></div></div>
        </article>)}</div>
        {!filtered.length&&<div className="empty">No sarees found. Try another search.</div>}
      </section>
      <section className="editorial"><div className="editorial-img"><img src="https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=1000" alt="Traditional textile"/></div><div><span className="eyebrow">ROOTED IN HERITAGE</span><h2>Not just a saree.<br/><i>A keepsake.</i></h2><p>From festive gatherings to the everyday beautiful, find a drape that feels unmistakably yours.</p><button className="text-link" onClick={()=>{setCategory("Silk Sarees");nav("shop")}}>Discover silk sarees <ArrowRight size={16}/></button></div></section>
    </>}

    {page==="track"&&<main className="subpage"><span className="eyebrow">YOUR ORDER, YOUR WAY</span><h1>Track your <i>order</i></h1><p>Enter the order number shared after checkout.</p><div className="track-form"><input value={trackId} onChange={e=>setTrackId(e.target.value)} placeholder="Example: SC12345678"/><button className="primary" onClick={()=>setTrackResult(orders.find(o=>o.id.toLowerCase()===trackId.trim().toLowerCase())||null)}>Track order</button></div>{trackResult?<div className="track-card"><CheckCircle2/><div><b>{trackResult.status}</b><p>Order {trackResult.id} · {trackResult.date}</p><p>{trackResult.customer} · {money(trackResult.total)}</p></div></div>:trackResult===null&&trackId&&<p className="muted">Enter the order number and select Track order. Orders placed on this browser are available in this demo.</p>}</main>}
    {page==="confirmation"&&<main className="subpage confirmation"><CheckCircle2 size={54}/><span className="eyebrow">THANK YOU FOR SHOPPING WITH US</span><h1>Your order is <i>received.</i></h1><p>Thank you, {order?.customer}. We have recorded your order.</p><div className="order-number">Order number <b>{order?.id}</b></div><p>Payment method: {order?.payment==="COD"?"Cash on Delivery":"Online payment (demo)"}</p><button className="primary" onClick={()=>{setTrackId(order?.id||"");setTrackResult(order);nav("track")}}>Track your order</button></main>}
    {page==="admin"&&<main className="admin-page"><div className="admin-title"><div><span className="eyebrow">STORE MANAGEMENT</span><h1>Admin <i>dashboard</i></h1></div><button className="outline" onClick={()=>nav("shop")}>View store</button></div><div className="stats"><div><small>Total orders</small><b>{orders.length}</b></div><div><small>Order value</small><b>{money(orders.reduce((a,o)=>a+o.total,0))}</b></div><div><small>Products</small><b>{products.length}</b></div></div><div className="admin-tabs"><button className={adminTab==="orders"?"active":""} onClick={()=>setAdminTab("orders")}>Orders</button><button className={adminTab==="products"?"active":""} onClick={()=>setAdminTab("products")}>Products</button></div>{adminTab==="orders"?<div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Payment</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{o.date}</td><td>{o.payment}</td><td>{money(o.total)}</td><td><span className="status">{o.status}</span></td></tr>)}</tbody></table>{!orders.length&&<p className="empty">Orders placed on this browser will appear here. Connect a database for live store management.</p>}</div>:<div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock management</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td><td>Connect backend to manage stock</td></tr>)}</tbody></table></div>}</main>}

    <footer><div className="footer-main"><div className="brand footer-brand"><img className="brand-logo" src="/sumukha-logo.png" alt="Sumukha Collections logo"/><span><b>SUMUKHA</b><small>COLLECTIONS</small></span></div><p>Tradition woven in every thread.</p><div><b>Explore</b><button onClick={()=>nav("shop")}>Shop all sarees</button><button onClick={()=>nav("track")}>Track your order</button><button onClick={()=>nav("admin")}>Store admin</button></div><div><b>Need help?</b><a href={whatsapp("Hello Sumukha Collections, I need help with your sarees.")} target="_blank" rel="noreferrer">Chat with us on WhatsApp</a><small>India-wide delivery</small></div></div><div className="copyright">© 2026 Sumukha Collections. All rights reserved. <span>Made with care in India</span></div></footer>

    {drawer&&<div className="overlay" onClick={()=>setDrawer("")}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>{drawer==="cart"?"Your shopping bag":"Your wishlist"}</h2><button className="icon-btn" onClick={()=>setDrawer("")}><X/></button></div>
      {drawer==="cart"?<>{cart.length?cart.map(p=><div className="cart-item" key={p.id}><img src={p.img}/><div className="cart-detail"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty"><button onClick={()=>changeQty(p.id,-1)}><Minus size={13}/></button>{p.qty}<button onClick={()=>changeQty(p.id,1)}><Plus size={13}/></button><button className="remove" onClick={()=>removeCart(p.id)}>Remove</button></div></div></div>):<p className="empty">Your bag is waiting for something beautiful.</p>}<div className="drawer-bottom"><div className="subtotal"><span>Subtotal</span><b>{money(subtotal)}</b></div><small>Shipping calculated at checkout.</small><button className="primary full" disabled={!cart.length} onClick={()=>setDrawer("checkout")}>Proceed to checkout <ArrowRight size={16}/></button></div></>:drawer==="wishlist"?<>{products.filter(p=>wishlist.includes(p.id)).map(p=><div className="cart-item" key={p.id}><img src={p.img}/><div className="cart-detail"><b>{p.name}</b><span>{money(p.price)}</span><button className="text-link" onClick={()=>addCart(p)}>Add to bag</button><button className="remove" onClick={()=>toggleWish(p.id)}>Remove</button></div></div>)}{!wishlist.length&&<p className="empty">Save the sarees you love and find them here.</p>}</>:<form className="checkout" onSubmit={placeOrder}><p className="muted">Delivery details</p>{["name","phone","email","address","city","pincode"].map(k=><input key={k} required={k!=="email"} type={k==="email"?"email":k==="phone"||k==="pincode"?"tel":"text"} placeholder={{name:"Full name",phone:"Mobile number",email:"Email (optional)",address:"Full delivery address",city:"City / State",pincode:"PIN code"}[k]} value={checkout[k]} onChange={e=>setCheckout({...checkout,[k]:e.target.value})}/>)}
      <p className="muted">Payment method</p><label className="payment-choice"><input type="radio" checked={checkout.payment==="COD"} onChange={()=>setCheckout({...checkout,payment:"COD"})}/> Cash on Delivery</label><label className="payment-choice"><input type="radio" checked={checkout.payment==="ONLINE"} onChange={()=>setCheckout({...checkout,payment:"ONLINE"})}/> Online payment (Razorpay setup required)</label><div className="subtotal"><span>Total</span><b>{money(subtotal)}</b></div><button className="primary full">Place order</button><small className="muted">Demo checkout: online payment is not charged until a payment gateway is configured.</small></form>}</aside></div>}
    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="icon-btn close-modal" onClick={()=>setSelected(null)}><X/></button><img src={selected.img}/><div><span className="eyebrow">{selected.category}</span><h2>{selected.name}</h2><p>{selected.fabric} · {selected.color}</p><h3>{money(selected.price)} <del>{money(selected.old)}</del></h3><p className="muted">A thoughtfully selected drape for your special moments. Product details and availability can be confirmed with our team.</p><button className="primary full" onClick={()=>{addCart(selected);setSelected(null);setDrawer("cart")}}>Add to bag</button><button className="outline full" onClick={()=>window.open(whatsapp(`Hello, I am interested in ${selected.name}. Please share more details.`),"_blank")}>Ask on WhatsApp</button></div></div></div>}
    {notice&&<div className="toast">{notice}</div>}
    <a className="whatsapp-float" href={whatsapp("Hello Sumukha Collections, I have a question.")} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/></a>
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);
