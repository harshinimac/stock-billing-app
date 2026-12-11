// ===== DATA =====
let products = [
    { code: "P001", name: "Pen", price: 10, cost: 6, stock: 50 },
    { code: "P002", name: "Notebook", price: 40, cost: 28, stock: 25 },
    { code: "P003", name: "Pencil", price: 10, cost: 5, stock: 30 },
    { code: "P004", name: "Eraser", price: 5, cost: 2, stock: 2 }
  ];
  
  let cart = [];
  let sales = [];
let nextBillNo = 1;
  // ===== SAVE AND LOAD =====
function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("sales", JSON.stringify(sales));
    localStorage.setItem("nextBillNo", String(nextBillNo));
  }
  
  function loadData() {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts !== null) {
      products = JSON.parse(savedProducts);
    }
  
    const savedSales = localStorage.getItem("sales");
    if (savedSales !== null) {
      sales = JSON.parse(savedSales);
    }
  
    const savedBillNo = localStorage.getItem("nextBillNo");
    if (savedBillNo !== null) {
      nextBillNo = Number(savedBillNo);
    }
  }
  
  loadData();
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
      return "Unknown code: " + code;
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
      return "Not enough stock for " + product.name;
    }
  
    if (item === null) {
      cart.push({ code: product.code, name: product.name, price: product.price, quantity: 1 });
    } else {
      item.quantity = item.quantity + 1;
    }
  
    return "";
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
      lines.push({ code: c.code, name: c.name, price: c.price, cost: product.cost, quantity: c.quantity, returned: 0 });
      console.log(`${c.name}: ${c.quantity} x ${c.price} = ${c.quantity * c.price}`);
    }
  
    const total = cartTotal();
    sales.push({ billNo: billNo, date: new Date().toLocaleString(), lines: lines, total: total });
    console.log("Bill no:", billNo, "Total:", total);
    cart = [];
  }
  function returnItem(billNo, code, quantity) {
    if (quantity <= 0) {
      return "Return quantity must be at least 1";
    }
  
    const sale = sales.find((s) => s.billNo === billNo);
    if (sale === undefined) {
      return "Bill not found: " + billNo;
    }
  
    const line = sale.lines.find((l) => l.code === code);
    if (line === undefined) {
      return "That item was not on bill " + billNo;
    }
  
    const canReturn = line.quantity - line.returned;
    if (quantity > canReturn) {
      return `Only ${canReturn} can be returned`;
    }
  
    const product = findProduct(code);
    product.stock = product.stock + quantity;
    line.returned = line.returned + quantity;
    return `Returned ${quantity} x ${line.name}. Refund: ${quantity * line.price}`;
  }
  function lowStockProducts(limit) {
    return products.filter((p) => p.stock <= limit);
  }
  
  function productNames() {
    return products.map((p) => p.name);
  }
  
  function totalStockValue() {
    return products.reduce((sum, p) => sum + p.cost * p.stock, 0);
  }
  
  function cartItemCount() {
    return cart.reduce((sum, c) => sum + c.quantity, 0);
  }
  
  // ===== TRY IT =====
//   addToCart("P001");
//   addToCart("P001");
//   addToCart("P002");
//   console.log("Items in cart:", cartItemCount());   // check before the bill empties the cart
//   confirmBill();                 // creates bill 1
  
//   returnItem(1, "P001", 1);      // OK
//   returnItem(1, "P001", 2);      // too many
//   returnItem(1, "P002", 1);      // OK
//   returnItem(1, "P003", 1);      // not on this bill
//   returnItem(9, "P001", 1);      // no such bill
//   console.log("Pen stock:", findProduct("P001").stock);
  
//   console.log(lowStockProducts(30));
//   console.log(productNames());
//   console.log("Stock value:", totalStockValue());

  // ===== DAY 16: DOM =====
  function showSummary() {
    const summary = document.getElementById("summary");
    summary.textContent = `Products: ${products.length} | Stock value: ${totalStockValue()}`;
  }
  
  showSummary();

  function showProducts() {
    const body = document.getElementById("productRows");
    body.innerHTML = "";
  
    for (const p of products) {
      let rowClass = "";
      if (p.stock <= 5) {
        rowClass = "low";
      }
      body.innerHTML += `<tr class="${rowClass}"><td>${p.name}</td><td>${p.price}</td><td>${p.stock}</td></tr>`;
    }
  }
  
  showProducts();

  // ===== DAY 18: ADD PRODUCT =====
function addProduct() {
    const name = document.getElementById("name").value;
    const price = Number(document.getElementById("price").value);
    const cost = Number(document.getElementById("cost").value);
    const stock = Number(document.getElementById("stock").value);
  
    if (name === "" || price <= 0 || cost <= 0 || stock < 0)  {
      alert("Please enter a name, selling price and cost price");
      return;
    }
  
    const code = "P" + String(products.length + 1).padStart(3, "0");
    products.push({ code: code, name: name, price: price, cost: cost, stock: stock });
    
  saveData();
    showProducts();
  showSummary();
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    document.getElementById("cost").value = "";
    document.getElementById("stock").value = "";
  }
  
  document.getElementById("addBtn").addEventListener("click", addProduct);
  // ===== DAY 19: SCAN AND CART =====
function showCart() {
    const body = document.getElementById("cartRows");
    body.innerHTML = "";
  
    for (const c of cart) {
        body.innerHTML += `<tr><td>${c.name}</td><td>${c.price}</td><td>${c.quantity}</td><td>${c.price * c.quantity}</td><td><button class="small-btn" onclick="removeLine('${c.code}')">Remove 1</button></td></tr>`;
    }
  
    document.getElementById("cartTotalText").textContent = "Total: " + cartTotal();
  }
  
  function handleScan() {
    const box = document.getElementById("scanCode");
    const code = box.value.trim().toUpperCase();
  
    if (code === "") {
      return;
    }
  
    const message = addToCart(code);
    document.getElementById("scanMessage").textContent = message;
  
    showCart();
    box.value = "";
    box.focus();
  }
  
  document.getElementById("scanCode").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      handleScan();
    }
  });
  
  showCart();
  // ===== DAY 20: CONFIRM BILL AND RECEIPT =====
function showReceipt(bill) {
    let lines = "";
    for (const l of bill.lines) {
      lines += `<p>${l.name}: ${l.quantity} x ${l.price} = ${l.quantity * l.price}</p>`;
    }
  
    document.getElementById("receipt").innerHTML =
      `<h3>Receipt: Bill no ${bill.billNo}</h3>` +
      `<p>${new Date().toLocaleString()}</p>` +
      lines +
      `<p><strong>Total: ${bill.total}</strong></p>`;
  }
  
  function handleConfirm() {
    if (cart.length === 0) {
      document.getElementById("scanMessage").textContent = "Cart is empty";
      return;
    }
  
    confirmBill();
    saveData();
    const bill = sales[sales.length - 1];
  
    showReceipt(bill);
    showProducts();
    showSummary();
    showSales();
    showCart();
    document.getElementById("scanMessage").textContent = "";
  }
  
  document.getElementById("confirmBtn").addEventListener("click", handleConfirm);
  // ===== DAY 22: REMOVE FROM CART =====
function removeLine(code) {
    removeFromCart(code);
    showCart();
  }

  // ===== DAY 23: RETURNS =====
function handleReturn() {
    const billNo = Number(document.getElementById("retBill").value);
    const code = document.getElementById("retCode").value.trim().toUpperCase();
    const quantity = Number(document.getElementById("retQty").value);
  
    const message = returnItem(billNo, code, quantity);
    document.getElementById("returnMessage").textContent = message;
  
    saveData();
    showProducts();
    showSummary();
    showSales();
  }
  
  document.getElementById("returnBtn").addEventListener("click", handleReturn);
  // ===== DAY 24: BARCODE STICKERS =====
function makeStickers() {
    const sheet = document.getElementById("stickerSheet");
    sheet.innerHTML = "";
  
    for (const p of products) {
      const box = document.createElement("div");
      box.className = "sticker";
      box.innerHTML = `<div>${p.name} - Rs ${p.price}</div><svg id="bc-${p.code}"></svg>`;
      sheet.appendChild(box);
  
      JsBarcode("#bc-" + p.code, p.code, {
        format: "CODE128",
        width: 2,
        height: 50,
        displayValue: true
      });
    }
  }
  
  document.getElementById("stickerBtn").addEventListener("click", makeStickers);
  document.getElementById("printBtn").addEventListener("click", function () {
    window.print();
  });

  // ===== DAY 25: SALES HISTORY AND PROFIT =====
function showSales() {
    const body = document.getElementById("salesRows");
    body.innerHTML = "";
  
    let revenue = 0;
    let profit = 0;
  
    for (let i = sales.length - 1; i >= 0; i--) {
      const s = sales[i];
      let refunded = 0;
  
      for (const l of s.lines) {
        const kept = l.quantity - l.returned;
        let cost = l.cost;
        if (cost === undefined) {
          cost = findProduct(l.code).cost;
        }
  
        refunded = refunded + l.returned * l.price;
        revenue = revenue + kept * l.price;
        profit = profit + kept * (l.price - cost);
      }
  
      let date = s.date;
      if (date === undefined) {
        date = "-";
      }
  
      body.innerHTML += `<tr><td>${s.billNo}</td><td>${date}</td><td>${s.total}</td><td>${refunded}</td></tr>`;
    }
  
    document.getElementById("salesSummary").textContent =
      `Bills: ${sales.length} | Sales: ${revenue} | Profit: ${profit}`;
  }
  
  showSales();