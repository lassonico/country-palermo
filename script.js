console.log("app online!");

const menuData = [
    { category: 'Hamburguesas', icon: '🍔', catDesc: 'Todas nuestras hamburguesas son preparadas con carne 100% artesanal.', items: [
        { id: 'h1', name: 'Country', desc: '150 gramos de carne 100% artesanal, pan artesanal, doble queso tipo mozzarella, doble tocineta, carne desmechada, maíz tierno, salsa de la casa, vegetales frescos, cebolla grillé, papas a la francesa.', price: 19900 },
        { id: 'h2', name: 'Neoyorquina', desc: '150 gramos de carne 100% artesanal, pan artesanal, queso tipo mozzarella, doble tocineta, platano maduro, huevo frito, hogao criollo, salsa de la casa, papas a la francesa.', price: 19900 },
        { id: 'h3', name: 'Tennessee', desc: '150 gramos de carne 100% artesanal, pan artesanal, queso tipo mozzarella, tocineta, chorizo, aritos de cebolla apanados, huevo frito, salsa vikingo, papas a la francesa.', price: 19900 },
        { id: 'h4', name: 'Texana', desc: '150 gramos de carne 100% artesanal, pan artesanal, queso tipo mozzarella, carne molida, pico e gallo, jalapeños, nachos, tocineta, salsa de queso cheddar, papas a la francesa.', price: 19900 },
        { id: 'h5', name: 'Minnesota', desc: '300 gramos de carne 100% artesanal, pan artesanal, platano maduro, pepinillos, doble queso tipo mozzarella, doble tocineta, huevo frito, salsa americana, vegetales frescos, cebolla grillé, papas a la francesa.', price: 23900 },
        { id: 'h6', name: 'Oklahoma', desc: '150 gramos de carne 100% artesanal, pan artesanal, queso tipo mozzarella, pechuga apanada, salsa de la casa, vegetales frescos, cebolla grillé, papas a la francesa.', price: 19900 },
        { id: 'h7', name: 'Florida', desc: '150 gramos de carne 100% artesanal, patacona, queso tipo mozzarella, tocineta, hogao criollo con chorizo, huevo frito, salsa de la casa, papas a la francesa.', price: 19900 },
        { id: 'h8', name: 'Montana', desc: '150 gramos de carne 100% artesanal, pan artesanal, queso tipo mozzarella, vegetales frescos, cebolla grillé, salsa de la casa, papas a la francesa.', price: 15900 },
        { id: 'h9', name: 'Hawái', desc: '150 gramos de carne 100% artesanal, doble queso tipo mozzarella, piña melada, salsa de la casa, vegetales frescos, papas a la francesa.', price: 18900 },   
        { id: 'h10', name: 'Supercheese', desc: '150 gramos de carne 100% artesanal, pan artesanal, queso tipo mosarella, cubierta de queso gratinado, trocitos de tocineta, salsa de la casa, papas a la francesa.', price: 20900 },
        { id: 'h11', name: 'Salchipapa', desc: '200 gramos de papas a la francesa, salchicha americana, queso tipo mozzarella, platano maduro, chorizo santarosano, doble tocineta, salsa de queso y salsa cheddar.', price: 20900 },
        { id: 'h12', name: 'Patacon', desc: '300 gramos de carnes (cerdo, res y pollo), chorizo, tocineta, queso tipo sheddar gratinado, todo sobre un delicioso patacón, papas a la francesa, vegetales frescos.', price: 21900 }
    ]},
    { category: 'Kids', icon: '🧒', catDesc: 'Ideal para los más pequeños.', items: [
        { id: 'k1', name: 'Salchikids', desc: '100 gramos de papa a la francesa, salchicha americana, queso tipo mosarella, salsas, jugo de cajita.', price: 13000 },
        { id: 'k2', name: 'Nuggets', desc: '6 unidades de Nuggets de pollo, 120 gramos de papas a la francesa, salsa de la casa, jugo de cajita.', price: 13000 }
    ]},
    { category: 'Otros', icon: '🥤', catDesc: 'Bebidas y adiciones para acompañar tu pedido.', items: [
        { id: 'o1', name: 'Gaseosa Personal 400ml', desc: 'Coca-cola, Manzana o Uva.', price: 4000 },
        { id: 'o2', name: 'Jugos Hit Familiar 1 Litro', desc: 'Sabor Tropical, Naranja Piña o Mora.', price: 6000 },
        { id: 'o3', name: 'Gaseosa Familiar 1.5L', desc: 'Coca-cola, Manzana o Uva.', price: 8500 },
        { id: 'o4', name: 'Porción de Tocineta', desc: 'Adición especial.', price: 4000 },
        { id: 'o5', name: 'Porción de Aritos de Cebolla', desc: 'Adición especial.', price: 5000 },
        { id: 'o6', name: 'Porción de Papas a la Francesa', desc: 'Adición especial.', price: 5000 }
    ]}
];

let cart = JSON.parse(localStorage.getItem('country_burger_cart')) || [];
let currentProduct = null;
let currentQty = 1;
let currentCategoryName = '';
let currentCategoryDesc = '';

function renderMenu() {
    const menuContainer = document.getElementById('menu-list');
    const navContainer = document.getElementById('categories-nav');
    
    menuContainer.innerHTML = '';
    navContainer.innerHTML = '';

    menuData.forEach((cat, index) => {
        const catId = `cat-${index}`;
        
        const navBtn = document.createElement('button');
        navBtn.className = 'nav-item';
        if(index === 0) navBtn.classList.add('active'); 
        navBtn.innerHTML = `<span>${cat.icon}</span> ${cat.category}`;
        navBtn.setAttribute('data-target', catId);
        
        navBtn.onclick = () => {
            document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
            navBtn.classList.add('active');
            navBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

            document.querySelectorAll('.menu-section').forEach(sec => {
                sec.classList.remove('active');
            });

            const targetSec = document.getElementById(catId);
            targetSec.classList.add('active');
            
            targetSec.style.animation = 'none';
            targetSec.offsetHeight; 
            targetSec.style.animation = null;
        };
        
        navContainer.appendChild(navBtn);

        let sectionHtml = `
        <section class="menu-section ${index === 0 ? 'active' : ''}" id="${catId}">
            <div class="category-header">
                <h2 class="category-title">${cat.icon} ${cat.category}</h2>
                <div class="category-line"></div>
            </div>`;
        
        if (cat.catDesc) {
            sectionHtml += `<p class="category-desc">${cat.catDesc}</p>`;
        }
        
        cat.items.forEach(item => {
            const imgFileName = item.name.toUpperCase().replace(/\s+/g, ''); 
            
            sectionHtml += `
                <div class="product-card" onclick='openProductModal(${JSON.stringify(item)}, "${cat.category}", "${cat.catDesc}")'>
                    <img src="img/${imgFileName}.jpg" alt="${item.name}" loading="lazy" class="product-img" onerror="this.style.display='none'">
                    <div class="product-info">
                        <h3 class="product-name">${item.name}</h3>
                        <p class="product-desc">${item.desc}</p>
                        <div class="product-price">$${item.price.toLocaleString('es-CO')}</div>
                    </div>
                    <div class="product-arrow">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                    </div>
                </div>
            `;
        });
        
        sectionHtml += `</section>`;
        menuContainer.innerHTML += sectionHtml;
    });
    
    updateCartBtn();
}

function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('closing');
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('closing');
    setTimeout(() => {
        modal.classList.remove('active', 'closing');
        if (!document.querySelector('.modal-overlay.active')) {
            document.body.classList.remove('modal-open');
        }
    }, 330);
}

function openProductModal(item, catName, catDesc) {
    currentProduct = item;
    currentQty = 1;
    currentCategoryName = catName;
    currentCategoryDesc = catDesc;

    document.getElementById('modal-product-cat').innerText = catName;
    document.getElementById('modal-product-name').innerText = item.name;
    document.getElementById('modal-product-desc').innerText = item.desc;
    
    // Limpiar el campo de comentario al abrir un producto nuevo
    document.getElementById('modal-product-comment').value = '';

    const descBox = document.getElementById('modal-cat-desc-box');
    if (catDesc) {
        descBox.innerText = catDesc;
        descBox.style.display = 'block';
    } else {
        descBox.style.display = 'none';
    }

    updateModalPriceButton();
    document.getElementById('modal-qty').innerText = currentQty;
    
    openModal('product-modal');
}

function changeQty(delta) {
    currentQty += delta;
    if(currentQty < 1) currentQty = 1;
    document.getElementById('modal-qty').innerText = currentQty;
    updateModalPriceButton();
}

function updateModalPriceButton() {
    const total = currentProduct.price * currentQty;
    document.getElementById('btn-add-cart').innerHTML = `Agregar · $${total.toLocaleString('es-CO')}`;
}

function addToCart() {
    const comment = document.getElementById('modal-product-comment').value.trim();
    
    // Agrupa solo si es el mismo producto Y tiene exactamente el mismo comentario
    const existing = cart.find(i => i.id === currentProduct.id && i.comment === comment);
    if(existing) {
        existing.qty += currentQty;
    } else {
        cart.push({ ...currentProduct, qty: currentQty, comment: comment });
    }
    saveCart();
    closeModal('product-modal');
    updateCartBtn();
}

function saveCart() {
    localStorage.setItem('country_burger_cart', JSON.stringify(cart));
}

function updateCartBtn() {
    const btn = document.getElementById('cart-btn');
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').innerText = totalItems;
    btn.style.display = totalItems > 0 ? 'block' : 'none';
}

function openCart() {
    const container = document.getElementById('cart-items-container');
    container.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        total += itemTotal;
        const commentHtml = item.comment ? `<div style="font-size:0.75rem; color:#F59E0B; margin-top: 2px;"><i>Nota: ${item.comment}</i></div>` : '';

        container.innerHTML += `
            <div class="cart-item">
                <div style="flex: 1;">
                    <strong style="color: #a8a29a; font-size: .90rem; font-weight: 100; font-family: 'Poppins', sans-serif;">${item.qty}x ${item.name}</strong>
                    ${commentHtml}
                    <div style="font-size:0.85rem; color:var(--text-gray); margin-top: 4px;">$${item.price.toLocaleString('es-CO')} c/u</div>
                </div>
                <div style="font-weight: 500; color: var(--text-yellow); font-family: 'Bebas Neue', sans-serif; font-size: 1.2rem; margin-right: 15px;">$${itemTotal.toLocaleString('es-CO')}</div>
                <button type="button" onclick="removeItem(${index})" style="background:#2C261A; border:none; color:#EF4444; cursor:pointer; width:36px; height:36px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"></path><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"></path></svg>
                </button>
            </div>
        `;
    });

    document.getElementById('cart-total-amount').innerText = '$' + total.toLocaleString('es-CO');
    openModal('cart-modal');
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartBtn();
    if(cart.length === 0) {
        closeModal('cart-modal');
    } else {
        openCart();
    }
}

// Actualización de IDs y lógica para los métodos de pago
function handlePaymentChange() {
    const method = document.getElementById('form-payment').value;
    document.querySelectorAll('.payment-info').forEach(el => el.classList.remove('active'));
    if(method === 'Nequi') document.getElementById('pay-nequi').classList.add('active');
    if(method === 'Daviplata') document.getElementById('pay-daviplata').classList.add('active');
    if(method === 'Efectivo') document.getElementById('pay-efectivo').classList.add('active');
}

function copyText(id) {
    const text = document.getElementById(id).innerText;
    navigator.clipboard.writeText(text);
    alert('Número copiado al portapapeles');
}

const alphanumericRegex = /^[a-zA-Z0-9\sñÑáéíóúÁÉÍÓÚ]+$/;
const phoneRegex = /^[0-9]+$/;

function validateForm() {
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const address = document.getElementById('form-address').value.trim();
    const payment = document.getElementById('form-payment').value;
    const change = document.getElementById('form-change').value.trim();

    let isValid = true;

    if(!alphanumericRegex.test(name) && name !== '') { document.getElementById('err-name').style.display = 'block'; isValid = false; } else { document.getElementById('err-name').style.display = 'none'; }
    if(!phoneRegex.test(phone) && phone !== '') { document.getElementById('err-phone').style.display = 'block'; isValid = false; } else { document.getElementById('err-phone').style.display = 'none'; }
    
    const cleanAddress = address.replace(/#/g, '').replace(/-/g, '').trim();
    if(!alphanumericRegex.test(cleanAddress) && address !== '') { document.getElementById('err-address').style.display = 'block'; isValid = false; } else { document.getElementById('err-address').style.display = 'none'; }

    if(name === '' || phone === '' || address === '' || payment === '') isValid = false;
    if(payment === 'Efectivo' && change === '') isValid = false;

    document.getElementById('btn-confirm').disabled = !isValid;
}

function submitOrder() {
    const name = document.getElementById('form-name').value;
    const phone = document.getElementById('form-phone').value;
    const address = document.getElementById('form-address').value;
    const payment = document.getElementById('form-payment').value;
    const change = document.getElementById('form-change').value;

    const totalFinal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    let orderText = `🍔 *NUEVO PEDIDO - COUNTRY BURGER* 🍟%0A%0A`;
    orderText += `👤 *Cliente:* ${name}%0A`;
    orderText += `📞 *Tel:* ${phone}%0A`;
    orderText += `🏠 *Dir:* ${address}%0A`;
    orderText += `💳 *Pago:* ${payment} ${payment === 'Efectivo' ? '(Cambio para: $' + change + ')' : ''}%0A%0A`;
    
    orderText += `📝 *DETALLE DEL PEDIDO:*%0A`;
    cart.forEach(item => {
        // Enviar también el comentario por WhatsApp
        const commentText = item.comment ? ` *(Nota: ${item.comment})*` : '';
        orderText += `• ${item.qty}x *${item.name}*${commentText} - $${(item.price * item.qty).toLocaleString('es-CO')}%0A`;
    });
    
    orderText += `%0A💰 *TOTAL A PAGAR: $${totalFinal.toLocaleString('es-CO')}*%0A%0A`;
    orderText += `¡Gracias por elegirnos! Tu pedido llegará pronto. ✨`;

    const waLink = `https://wa.me/573114662581?text=${orderText}`;
    window.open(waLink, '_blank');

    localStorage.removeItem('country_burger_cart');
    cart = [];
    updateCartBtn();

    closeModal('cart-modal');
    setTimeout(() => {
        openModal('success-modal');
    }, 600);
}

function resetApp() {
    closeModal('success-modal');
    
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.getElementById('checkout-form').reset();
        document.querySelectorAll('.payment-info').forEach(el => el.classList.remove('active'));
        document.getElementById('btn-confirm').disabled = true;
    }, 400);
}

// Nuevo Lógica: Carrusel Automático de 3 imágenes
let currentSlide = 0;
function startCarousel() {
    const track = document.getElementById('carousel-track');
    const slides = document.querySelectorAll('.banner-slide');
    if(!track || slides.length === 0) return;
    
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }, 4000);
}

window.onload = function() {
    renderMenu();
    startCarousel();
};

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch((err) => console.warn('SW no registrado:', err));
}