/* pages/components/navbar.js (Código Completo) */
const navbarHTML = `
<nav class="navbar navbar-expand-lg glass-nav mb-4 py-3">
    <div class="container">
        <a class="navbar-brand d-flex align-items-center" href="index.html">
            <span style="color: #007bff; font-weight: 900; font-size: 1.5rem; letter-spacing: -1px;">SIMULACION</span>
            <span style="color: #2d3436; font-weight: 300; font-size: 1.5rem;">PLATAFORMA</span>
        </a>
        <div class="d-flex align-items-center">
            <a href="login.html" class="btn btn-link text-muted text-decoration-none me-3 small">Admin</a>
            <div id="nav-cart-badge" onclick="window.location.href='carrito.html'" 
                style="background: #ff4757; color: white; border-radius: 12px; padding: 8px 15px; 
                display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer; transition: 0.3s;">
                🛒 <span id="cart-count" class="ms-2">0</span>
            </div>
        </div>
    </div>
</nav>
<link rel="stylesheet" href="assets/style.css">
`;

function injectNavbar() {
    document.body.insertAdjacentHTML('afterbegin', navbarHTML);
    updateCartBadge();
}

function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('carrito')) || [];
    const total = cart.reduce((acc, item) => acc + item.cantidad, 0);
    const countSpan = document.getElementById('cart-count');
    if(countSpan) countSpan.innerText = total;
}

document.addEventListener('DOMContentLoaded', injectNavbar);