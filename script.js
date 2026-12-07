// ===== DATA =====
const products = [
    { code: "P001", name: "Pen", price: 10, cost: 6, stock: 50 },
    { code: "P002", name: "Notebook", price: 40, cost: 28, stock: 25 },
    { code: "P003", name: "Pencil", price: 10, cost: 5, stock: 30 }
  ];
  
  let cart = [];
  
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
  
  function cartTotal() {
    let total = 0;
    for (const c of cart) {
      total = total + c.price * c.quantity;
    }
    return total;
  }
  
  function confirmBill() {
    for (const c of cart) {
      const product = findProduct(c.code);
      product.stock = product.stock - c.quantity;
    }
    console.log("Bill total:", cartTotal());
    cart = [];
  }
  
  // ===== TRY IT (like scanning items) =====
  addToCart("P001");
  addToCart("P001");
  addToCart("P002");
  addToCart("P009");
  console.log(cart);
  console.log("Cart total:", cartTotal());
  confirmBill();
  console.log("Pen stock left:", findProduct("P001").stock);