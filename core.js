/* Bluebird Café — fictional, browser-local demo. */
(function (root) {
  "use strict";
  const MENU = [
    {id:"espresso",name:"Double Espresso",category:"Coffee",price:90,stock:20,icon:"☕"},
    {id:"latte",name:"Honey Oat Latte",category:"Coffee",price:155,stock:16,icon:"☕"},
    {id:"matcha",name:"Iced Matcha",category:"Tea",price:165,stock:12,icon:"🍵"},
    {id:"cocoa",name:"Dark Cocoa",category:"Milk drinks",price:140,stock:14,icon:"🥛"},
    {id:"waffle",name:"Butter Waffle",category:"Snacks",price:125,stock:10,icon:"🧇"},
    {id:"toast",name:"Three-Cheese Toast",category:"Snacks",price:150,stock:8,icon:"🥪"}
  ];
  const PAYMENTS = ["Cash","Card","E-wallet"];
  function fresh() {
    return {version:1,stock:Object.fromEntries(MENU.map(x=>[x.id,x.stock])),orders:[],shifts:[],currentShift:null,stockLog:[]};
  }
  function copy(s){return JSON.parse(JSON.stringify(s));}
  function fail(message){throw new Error(message);}
  function byId(id){const item=MENU.find(x=>x.id===id);if(!item)fail("Unknown item.");return item;}
  function cartTotals(cart,member){
    let subtotal=0;
    const items=Object.entries(cart).filter(([,qty])=>qty!==0).map(([id,qty])=>{
      const item=byId(id);
      if(!Number.isInteger(qty)||qty<1)fail("Choose a valid quantity.");
      subtotal+=item.price*qty;
      return {id,name:item.name,price:item.price,qty};
    });
    const total=member?Math.ceil(subtotal*85/100):subtotal;
    return {items,subtotal,discount:subtotal-total,total};
  }
  function openShift(s,label,now=new Date().toISOString()){
    if(s.currentShift)fail("A shift is already open.");
    if(!["Opening","Closing"].includes(label))fail("Select a shift.");
    const next=copy(s);next.currentShift={id:"S"+(next.shifts.length+1),label,openedAt:now};
    return next;
  }
  function closeShift(s,now=new Date().toISOString()){
    if(!s.currentShift)fail("No shift is open.");
    const next=copy(s);
    next.shifts.push({...next.currentShift,closedAt:now});
    next.currentShift=null;return next;
  }
  function checkout(s,cart,member,payment,now=new Date().toISOString()){
    if(!s.currentShift)fail("Open a shift before recording orders.");
    if(!PAYMENTS.includes(payment))fail("Select a payment method.");
    const t=cartTotals(cart,member);
    if(!t.items.length)fail("Add an item first.");
    for(const line of t.items)if(line.qty>s.stock[line.id])fail("Not enough stock for "+line.name+".");
    const next=copy(s);
    const id="ORD-"+String(next.orders.length+1).padStart(4,"0");
    for(const line of t.items){
      next.stock[line.id]-=line.qty;
      next.stockLog.push({item:line.id,delta:-line.qty,reason:id,at:now});
    }
    next.orders.push({id,shiftId:s.currentShift.id,at:now,payment,member:!!member,...t});
    return next;
  }
  function stockIn(s,id,qty,now=new Date().toISOString()){
    byId(id);
    if(!Number.isInteger(qty)||qty<1||qty>1000)fail("Enter 1–1000 whole servings.");
    const next=copy(s);next.stock[id]+=qty;
    next.stockLog.push({item:id,delta:qty,reason:"Demo restock",at:now});return next;
  }
  function report(s,shiftId){
    const orders=shiftId?s.orders.filter(x=>x.shiftId===shiftId):s.orders;
    return {count:orders.length,sales:orders.reduce((sum,o)=>sum+o.total,0),
      discounts:orders.reduce((sum,o)=>sum+o.discount,0),
      payments:Object.fromEntries(PAYMENTS.map(p=>[p,orders.filter(o=>o.payment===p).reduce((n,o)=>n+o.total,0)]))};
  }
  const api={MENU,PAYMENTS,fresh,cartTotals,openShift,closeShift,checkout,stockIn,report};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  else root.CafeCore=api;
})(typeof globalThis!=="undefined"?globalThis:this);
