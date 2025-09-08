// product.js
const products = [
  {id:1, title:"carbon watch", price:400, img:"so1", desc:"كاربون التريند وصلت مع علبتها و مكنه تعديل مقاس الاستيك المستورده بلكامل"},
  {id:2, title:"Patek Philippe", price:500, img:"so14", desc:"باتك فليب كوبي نتيجه استيك ستانلس ظهر و قفل مختوم."},
  {id:3, title:"Tissot", price:250, img:"so12", desc:"تيسوت كوبي رجالي نتيجه  "},
  {id:4, title:"Breitling", price:199, img:"so11", desc:"بريتلنغ رجالي رابر    "},
  {id:5, title:"Rolex", price:350, img:"so5", desc:"رولكس كوبي رجالي استيك رابر طبي و نتيجه  ظهر و قفل مختوم"},
  {id:6, title:"Casio", price:199, img:"so15", desc:"كاسيو رجالي و حريمي رابر نتيجه ."},
  {id:7, title:"Chanel", price:199, img:"so16", desc:"شانيل  كوبي حريمي."},
  {id:8, title:"Kedman", price:150, img:"so17", desc:"كيدمان كوبي جلده ."},
  {id:9, title:"Ap", price:600, img:"so18", desc:"اوديمار كوبي  نتيجه استيك ستانلس   ظهر  مختوم."},
  {id:10, title:"Bvlgari", price:300, img:"so19", desc:"بولغاري كوبي حريمي."}
];

// helpers
function getIdFromURL(){ const params = new URLSearchParams(window.location.search); return parseInt(params.get('id')) || 1; }
function numberWithCommas(x){ return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

// DOM
const prodImage = document.getElementById('prod-image');
const prodTitle = document.getElementById('prod-title');
const prodDesc  = document.getElementById('prod-desc');
const prodPrice = document.getElementById('prod-price');
const qtyInput  = document.getElementById('qty-input');
const qtyMinus  = document.getElementById('qty-minus');
const qtyPlus   = document.getElementById('qty-plus');
const totalPrice= document.getElementById('total-price');
const suggestionsList = document.getElementById('suggestions-list');
const addCartBtn = document.getElementById('add-cart');
const orderNowBtn = document.getElementById('order-now');

let currentProduct = null;

function loadProduct(){
  const id = getIdFromURL();
  currentProduct = products.find(p=>p.id===id) || products[0];
  prodImage.src = currentProduct.img;
  prodTitle.textContent = currentProduct.title;
  prodDesc.textContent = currentProduct.desc;
  prodPrice.textContent = numberWithCommas(currentProduct.price);
  qtyInput.value = 1;
  updateTotal();
  loadSuggestions();
  document.title = currentProduct.title + " - Watch Store";
}

function updateTotal(){
  const qty = Math.max(1, parseInt(qtyInput.value) || 1);
  const total = currentProduct.price * qty;
  totalPrice.textContent = numberWithCommas(total);
}

qtyMinus.addEventListener('click', ()=>{ qtyInput.value = Math.max(1, parseInt(qtyInput.value)-1); updateTotal(); });
qtyPlus.addEventListener('click', ()=>{ qtyInput.value = Math.max(1, parseInt(qtyInput.value)+1); updateTotal(); });
qtyInput.addEventListener('input', ()=>{ if(qtyInput.value === '' || parseInt(qtyInput.value) < 1) qtyInput.value = 1; updateTotal(); });

// add to cart (localStorage simple)
addCartBtn.addEventListener('click', ()=>{
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const qty = Math.max(1, parseInt(qtyInput.value)||1);
  const item = { id: currentProduct.id, title: currentProduct.title, price: currentProduct.price, qty };
  cart.push(item);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('تمت إضافة المنتج للسلة');
});

// order now -> open WhatsApp with prefilled message
orderNowBtn.addEventListener('click', ()=>{
  const qty = Math.max(1, parseInt(qtyInput.value)||1);
  const total = currentProduct.price * qty;
  const phone = '201554775966'; // غيّره لرقم صاحب المتجر
  const msg = `أريد طلب: ${currentProduct.title}%0Aالكمية: ${qty}%0Aالمجموع: ${numberWithCommas(total)} جنيه`;
  window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
});

function loadSuggestions(){
  suggestionsList.innerHTML = '';
  const suggestions = products.filter(p=>p.id!==currentProduct.id).slice(0,4);
  suggestions.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'suggest-card';
    card.innerHTML = `<img src="${p.img}" alt="${p.title}"><h4>${p.title}</h4><p>${numberWithCommas(p.price)} جنيه</p>`;
    card.addEventListener('click', ()=> window.location.href = `product.html?id=${p.id}`);
    suggestionsList.appendChild(card);
  });
}

document.addEventListener('DOMContentLoaded', loadProduct);
