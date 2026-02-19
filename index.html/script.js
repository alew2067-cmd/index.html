const items = [
{ name:"برجر لحم وطني", price:10 },
{ name:"برجر لحم وطني دبل", price:17 },
{ name:"تشيز برجر", price:15 },
{ name:"برجر دجاج", price:8 },
{ name:"طابونه دجاج", price:10 },
{ name:"شيشق طاووق", price:10 },
{ name:"تاكوس دجاج", price:15 },
{ name:"تاكوس لحم", price:18 },
{ name:"كساديا لحم", price:18 },
{ name:"كساديا دجاج", price:15 },
{ name:"مشروب بيبسي", price:3 },
{ name:"مشروب ماريندا برتقال", price:3 },
{ name:"مشروب ماريندا تفاح", price:3 },
{ name:"مشروب سفن اب", price:3 },
{ name:"ماء", price:0.5 }
];
let cart = {}; // تخزين الأصناف بنظام: { اسم_الصنف: {السعر, الكمية} }

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.add-btn');

    buttons.forEach(button => {
        button.onclick = function() {
            const card = this.closest('.card');
            const name = card.querySelector('h3').innerText;
            const price = parseFloat(card.querySelector('.price').innerText.replace(/[^\d.]/g, ''));

            // إذا كان الصنف موجوداً، زد الكمية، وإلا أضفه جديداً
            if (cart[name]) {
                cart[name].qty += 1;
            } else {
                cart[name] = { price: price, qty: 1 };
            }

            updateCartCount();
            
            // تنبيه بسيط للمستخدم
            this.innerText = "تمت الإضافة ✓";
            setTimeout(() => { this.innerText = "إضافة"; }, 700);
        };
    });
});

// تحديث رقم العداد الأحمر فوق أيقونة السلة
function updateCartCount() {
    let totalQty = 0;
    for (let id in cart) { totalQty += cart[id].qty; }
    document.getElementById('count').innerText = totalQty;
}

// عرض محتويات الفاتورة مع أزرار التحكم
function displayCart() {
    const list = document.getElementById('cart-items-list');
    const totalDisplay = document.getElementById('total-price');
    let grandTotal = 0;

    list.innerHTML = "";

    if (Object.keys(cart).length === 0) {
        list.innerHTML = "<p style='text-align:center; padding:20px;'>السلة فارغة حالياً</p>";
        totalDisplay.innerText = "0";
        return;
    }

    for (let name in cart) {
        const item = cart[name];
        const itemTotal = item.price * item.qty;
        grandTotal += itemTotal;

        list.innerHTML += `
            <div class="cart-item-row">
                <div style="flex: 1;">
                    <strong style="font-size: 1.1rem;">${name}</strong><br>
                    <small style="color: #666;">${item.price} د.ل للقطعة</small>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn minus" onclick="updateQty('${name}', -1)">-</button>
                    <span style="font-weight: bold; min-width: 20px; text-align: center;">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty('${name}', 1)">+</button>
                    <span class="remove-btn" onclick="deleteItem('${name}')">🗑️</span>
                </div>
            </div>
        `;
    }
    totalDisplay.innerText = grandTotal.toFixed(2);
}

// وظيفة الزيادة والنقصان
function updateQty(name, change) {
    if (cart[name].qty + change > 0) {
        cart[name].qty += change;
    } else {
        delete cart[name]; // حذف الصنف إذا وصل للصفر
    }
    updateCartCount();
    displayCart();
}

// حذف الصنف نهائياً
function deleteItem(name) {
    delete cart[name];
    updateCartCount();
    displayCart();
}

// فتح وإغلاق السلة
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const isOpen = modal.style.display === "block";
    modal.style.display = isOpen ? "none" : "block";
    if (!isOpen) displayCart();
}

// إرسال الطلب النهائي
function sendOrder() {
    if (Object.keys(cart).length === 0) return alert("السلة فارغة!");
    
    let message = "طلب جديد من مطعم كل يوم 🍔:%0A-----------------------%0A";
    let total = 0;
    for (let name in cart) {
        let itemSum = cart[name].price * cart[name].qty;
        message += `• ${name} [${cart[name].qty}] = ${itemSum} د.ل%0A`;
        total += itemSum;
    }
    message += `-----------------------%0A*الإجمالي: ${total} د.ل*`;
    
    const myNumber = "2189XXXXXXXX"; // استبدله برقمك
    window.open(`https://wa.me/${myNumber}?text=${message}`, '_blank');
}
document.addEventListener("click", function(e) {
  if (e.target && e.target.id === "closeInvoiceBtn") {
    document.getElementById("invoiceModal").style.display = "none";
  }
});

function generateInvoice() {

  if (Object.keys(cart).length === 0) {
    alert("السلة فارغة");
    return;
  }

  let name = prompt("ادخل اسمك:");
  if (!name) return;

  document.getElementById("customerName").innerText = name;

  let orderNumber = Math.floor(10000 + Math.random() * 90000);
  document.getElementById("orderNumber").innerText = orderNumber;

  let now = new Date();
  document.getElementById("orderDate").innerText =
    now.toLocaleDateString('ar-EG') + " - " +
    now.toLocaleTimeString('ar-EG');

  let itemsContainer = document.getElementById("invoiceItems");
  itemsContainer.innerHTML = "";

  let total = 0;

  Object.keys(cart).forEach(itemName => {

    let item = cart[itemName];
    let itemTotal = item.price * item.qty;
    total += itemTotal;

    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${itemName}</td>
      <td>${item.qty}</td>
      <td>${itemTotal} د.ل</td>
    `;

    itemsContainer.appendChild(row);
  });

  document.getElementById("invoiceTotal").innerText = total;

  document.getElementById("invoiceModal").style.display = "flex";
}
document.addEventListener("DOMContentLoaded", function() {

  const enterBtn = document.getElementById("enterBtn");
  const welcomeScreen = document.getElementById("welcomeScreen");
  const mainApp = document.getElementById("mainApp");

  enterBtn.addEventListener("click", function() {
    welcomeScreen.style.display = "none";
    mainApp.style.display = "block";
  });

});
