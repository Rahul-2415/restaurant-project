let menuData = [];
const menuContainer = document.getElementById("menu-container");

/* 1️⃣ getMenu */
async function getMenu() {
  try {
    const res = await fetch(
      "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb3807e9b0bc49958d39563eb1759406.json"
    );
    menuData = await res.json();

    if (menuContainer) {
      menuContainer.innerHTML = "";
      menuData.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${item.imgSrc}">
          <div class="card-footer">
            <div>
              <h4>${item.name}</h4>
              <p>$${item.price}</p>
            </div>
            <div class="plus">+</div>
          </div>
        `;
        menuContainer.appendChild(card);
      });
    }
  } catch (err) {
    console.log("Error:", err);
  }
}

/* 2️⃣ TakeOrder */
function TakeOrder() {
  return new Promise(resolve => {
    setTimeout(() => {
      const items = menuData
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      resolve({ items });
    }, 2500);
  });
}

/* 3️⃣ orderPrep */
function orderPrep() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

/* 4️⃣ payOrder */
function payOrder() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

/* 5️⃣ thankyouFnc */
function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

/* PROMISE FLOW */
const orderBtn = document.getElementById("orderBtn");

if (orderBtn) {
  orderBtn.addEventListener("click", async () => {
    try {
      await TakeOrder();
      await orderPrep();
      const payment = await payOrder();
      if (payment.paid) thankyouFnc();
    } catch (err) {
      console.log(err);
    }
  });
}

window.onload = getMenu;
