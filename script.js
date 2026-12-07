// ===== DATA =====
const products = [
    { code: "P001", name: "Pen", price: 10, cost: 6, stock: 50 },
    { code: "P002", name: "Notebook", price: 40, cost: 28, stock: 25 },
    { code: "P003", name: "Pencil", price: 10, cost: 5, stock: 30 },
    { code: "P004", name: "Eraser", price: 5, cost: 2, stock: 2 }
  ];
  
  let cart = [];
  let sales = [];
let nextBillNo = 1;
  
  // ===== FUNCTIONS =====
  function findProduct(code) {
    for (const p of products) {
      if (p.code === code) {
        return p;
      }
    }
    return null;
  }
  
  function addToCart(code) {
    const product = findProduct(code);
    if (product === null) {
      console.log("Unknown code: " + code);
      return;
    }
  
    let item = null;
    for (const c of cart) {
      if (c.code === code) {
        item = c;
      }
    }
  
    let inCart = 0;
    if (item !== null) {
      inCart = item.quantity;
    }
  
    if (inCart + 1 > product.stock) {
      console.log("Not enough stock for " + product.name);
      return;
    }
  
    if (item === null) {
      cart.push({ code: product.code, name: product.name, price: product.price, quantity: 1 });
    } else {
      item.quantity = item.quantity + 1;
    }
  }
  function removeFromCart(code) {
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].code === code) {
        cart[i].quantity = cart[i].quantity - 1;
        if (cart[i].quantity === 0) {
          cart.splice(i, 1);
        }
        return;
      }
    }
    console.log("Not in cart: " + code);
  }
  
  function cartTotal() {
    let total = 0;
    for (const c of cart) {
      total = total + c.price * c.quantity;
    }
    return total;
  }
  
  function confirmBill() {
    if (cart.length === 0) {
      console.log("Cart is empty");
      return;
    }
  
    const billNo = nextBillNo;
    nextBillNo = nextBillNo + 1;
    const lines = [];
  
    for (const c of cart) {
      const product = findProduct(c.code);
      product.stock = product.stock - c.quantity;
      lines.push({ code: c.code, name: c.name, price: c.price, quantity: c.quantity, returned: 0 });
      console.log(`${c.name}: ${c.quantity} x ${c.price} = ${c.quantity * c.price}`);
    }
  
    const total = cartTotal();
    sales.push({ billNo: billNo, lines: lines, total: total });
    console.log("Bill no:", billNo, "Total:", total);
    cart = [];
  }
  function returnItem(billNo, code, quantity) {
    if (quantity <= 0) {
      console.log("Return quantity must be at least 1");
      return;
    }
  
    const sale = sales.find((s) => s.billNo === billNo);
    if (sale === undefined) {
      console.log("Bill not found: " + billNo);
      return;
    }
  
    const line = sale.lines.find((l) => l.code === code);
    if (line === undefined) {
      console.log("That item was not on bill " + billNo);
      return;
    }
  
    const canReturn = line.quantity - line.returned;
    if (quantity > canReturn) {
      console.log(`Only ${canReturn} can be returned`);
      return;
    }
  
    const product = findProduct(code);
    product.stock = product.stock + quantity;
    line.returned = line.returned + quantity;
    console.log(`Returned ${quantity} x ${line.name}. Refund: ${quantity * line.price}`);
  }
  
  // ===== TRY IT (like scanning items) =====
  // ===== TRY IT =====

 // ===== TRY IT =====
addToCart("P001");
addToCart("P001");
addToCart("P002");
confirmBill();                 // creates bill 1

returnItem(1, "P001", 1);      // OK
returnItem(1, "P001", 2);      // too many
returnItem(1, "P002", 1);      // OK
returnItem(1, "P003", 1);      // not on this bill
returnItem(9, "P001", 1);      // no such bill
console.log("Pen stock:", findProduct("P001").stock);