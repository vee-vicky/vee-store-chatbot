import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// 🛍️ PRODUCTS
const products = [
  { name: "iphone 13", price: 800 },
  { name: "samsung galaxy s22", price: 750 },
  { name: "nike air force 1", price: 120 },
  { name: "adidas hoodie", price: 60 }
];

// 🛒 CART (simple memory per session)
let cart = [];

// 🧠 HELPER FUNCTIONS
function findProduct(userInput) {
  return products.find(p =>
    userInput.toLowerCase().includes(p.name)
  );
}

function showProducts() {
  return `🛍️ Available Products:

📱 iPhone 13 - $800
📱 Samsung Galaxy S22 - $750
👟 Nike Air Force 1 - $120
👕 Adidas Hoodie - $60

👉 Say "add iPhone 13" or "I want Nike Air Force 1"`;
}

function showCart() {
  if (cart.length === 0) {
    return "🛒 Your cart is empty.";
  }

  let total = 0;
  let items = cart.map(item => {
    total += item.price;
    return `- ${item.name} ($${item.price})`;
  }).join("\n");

  return `🛒 Your Cart:\n${items}\n\nTotal: $${total}\n\nType 'checkout' to continue.`;
}

// 💬 MAIN CHAT ROUTE
app.post("/chat", async (req, res) => {
  try {
    let message = req.body.message.toLowerCase();

    console.log("User:", message);

    // ⏳ Fake thinking delay
    await new Promise(r => setTimeout(r, 700));

    // 👋 GREETING
    if (message.includes("hello") || message.includes("hi")) {
      return res.json({
        reply: "👋 Welcome to Vee Store! How can I help you today?"
      });
    }

    // 🙏 THANKS
    if (message.includes("thank")) {
      return res.json({
        reply: "😊 You're welcome! Let me know if you need anything else."
      });
    }

    // 🛍️ SHOW PRODUCTS
    if (message.includes("product") || message.includes("show")) {
      return res.json({ reply: showProducts() });
    }

    // 🛒 VIEW CART
    if (message.includes("cart")) {
      return res.json({ reply: showCart() });
    }

    // ➕ ADD TO CART
    if (message.includes("add") || message.includes("buy")) {
      let product = findProduct(message);

      if (product) {
        cart.push(product);

        return res.json({
          reply: `✅ ${product.name} added to cart.\n\nType "view cart" to see your items.`
        });
      } else {
        return res.json({
          reply: "❌ I couldn't find that product. Try 'show products'."
        });
      }
    }

    // 💳 CHECKOUT
    if (message.includes("checkout")) {
      if (cart.length === 0) {
        return res.json({
          reply: "🛒 Your cart is empty. Add items before checkout."
        });
      }

      return res.json({
        reply: "💳 Checkout started.\nPlease fill in your details below."
      });
    }

    // 💰 PAYMENT STEP
    if (message.includes("pay") || message.includes("payment")) {
      return res.json({
        reply: `💰 Choose Payment Method:

1️⃣ M-Pesa
2️⃣ Card

(Type 'mpesa' or 'card')`
      });
    }

    if (message.includes("mpesa")) {
      return res.json({
        reply: "📱 M-Pesa selected.\nEnter your phone number to receive prompt."
      });
    }

    if (message.includes("card")) {
      return res.json({
        reply: "💳 Card selected.\nEnter your card details (demo)."
      });
    }

    // ✅ ORDER CONFIRMATION
    if (message.includes("confirm")) {
      if (cart.length === 0) {
        return res.json({ reply: "No items to confirm." });
      }

      let total = cart.reduce((sum, item) => sum + item.price, 0);

      let items = cart.map(i => `- ${i.name}`).join("\n");

      cart = []; // clear cart after order

      return res.json({
        reply: `✅ ORDER CONFIRMED

Items:
${items}

Total Paid: $${total}

🎉 Payment successful!
Thank you for shopping with us!`
      });
    }

    // 🤖 FALLBACK (SMART RESPONSE)
    return res.json({
      reply: "🤖 I'm here to help! Try 'show products', 'add iPhone 13', or 'checkout'."
    });

  } catch (error) {
    console.error("Error:", error);

    res.json({
      reply: "⚠️ Something went wrong. Please try again."
    });
  }
});

// 🚀 START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});