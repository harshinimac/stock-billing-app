// Day 8
{
    console.log("Hello from my shop app");
  
    const shopName = "My Shop";
    let itemsSold = 0;
  
    itemsSold = itemsSold + 5;
  
    console.log(shopName);
    console.log(itemsSold);
  }
  
  // Day 9: bill calculation
  {
    const productName = "Pen";
    const price = 10;
    let quantity = 3;
    const taxPercent = 5;
  
    const subtotal = price * quantity;
    const tax = subtotal * taxPercent / 100;
    const finalTotal = subtotal + tax;
  
    console.log(`${productName}: ${quantity} x ${price} = ${subtotal}`);
    console.log(`Tax (${taxPercent}%): ${tax}`);
    console.log(`Total: ${finalTotal}`);
  
    // values from form boxes arrive as text, so convert them first
    const priceFromForm = "10";
    console.log(Number(priceFromForm) * quantity);
  }