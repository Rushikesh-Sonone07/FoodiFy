
    var swiper = new Swiper(".mySwiper", {
      loop:true,
      navigation: {
        nextEl: "#next",
        prevEl: "#prev",
      },
    });

   const cartIcon  = document.querySelector('.cart-icon');
   const cartTab  = document.querySelector('.cart-tab'); 
   const cartBtn  = document.querySelector('.close-btn');  
   const cardList  = document.querySelector('.card-list'); 
   const cartList  = document.querySelector('.cart-list'); 

   cartIcon.addEventListener('click' , ()=> cartTab.classList.add('cart-tab-active'));

   cartBtn.addEventListener('click' , ()=> cartTab.classList.remove('cart-tab-active'));

let productList = [];
let cartproduct = [];

const showCards = () =>{
    productList.forEach(product =>{

      const orderCard = document.createElement('div');
      orderCard.classList.add('order-card');

      orderCard.innerHTML= `
      <div class="card-image">
       <img src="${product.image}">
     </div>
      <h4>${product.name}</h4>
      <h4 class="price">${product.price}</h4>
      <a href="#" class="btn card-btn">Add to cart</a>
      `;

      cardList.appendChild(orderCard);

      const cardBtn = orderCard.querySelector('.card-btn');

      cardBtn.addEventListener('click', (e)=>{
        e.preventDefault();
        addToCart(product);

      });



    });
};

const addToCart = (product) => {
  const existingProduct = cartproduct.find(item => item.id === product.id);
  if (existingProduct) {
    alert('Item already in your cart!');
    return;
  }

  cartproduct.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace('$', '')); 
  const cartItem = document.createElement('div');
  cartItem.classList.add('item');

  cartItem.innerHTML = `
    <div class="item-image">
      <img src="${product.image}">
    </div>
    <div class="detail">
      <h4>${product.name}</h4>
      <h4 class="item-total">$${(price * quantity).toFixed(2)}</h4>
    </div>
    <div class="flex">
      <a href="#" class="quantity-btn minus">
        <i class="fa-solid fa-minus"></i>
      </a>
      <h4 class="quality-value">${quantity}</h4>
      <a href="#" class="quantity-btn plus">
        <i class="fa-solid fa-plus"></i>
      </a>                
    </div>
  `;

  cartList.appendChild(cartItem);
  updateCartTotal();


  const plusBtn = cartItem.querySelector('.plus');
  const minusBtn = cartItem.querySelector('.minus');
  const quantityValue = cartItem.querySelector('.quality-value');
  const itemTotal = cartItem.querySelector('.item-total');

  plusBtn.addEventListener('click', (e) => {
  e.preventDefault();
  quantity++;
  quantityValue.textContent = quantity;

  const price = parseFloat(product.price.replace('$', ''));
  cartItem.querySelector('.item-total').textContent = `$${(price * quantity).toFixed(2)}`;

  updateCartTotal();
});


  
   minusBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
      updateCartTotal();
    } else {
      
      cartItem.remove();
      cartproduct = cartproduct.filter(item => item.id !== product.id);
      updateCartTotal();
    }
  });

  updateCartTotal();
};

const updateCartTotal = () => {
  const totalElement = document.querySelector('.cart-total');
  let total = 0;

  cartList.querySelectorAll('.item').forEach(item => {
    const itemTotal = item.querySelector('.item-total').textContent.replace('$', '');
    total += parseFloat(itemTotal);
  });

  totalElement.textContent = `$${total.toFixed(2)}`;
};




const initApp = () =>{
  
  fetch('products.json').then
  (response => response.json()).then
  (data =>{

    productList = data;
    showCards();
  })
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("checkoutForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();

  
    alert(
      `Order Submitted!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}`
    );

    
    form.reset();
  });
});


initApp();















