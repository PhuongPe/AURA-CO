
    document.addEventListener("DOMContentLoaded", function () {
      
      const cartToastEl = document.getElementById('cartToast');
      const cartToast = new bootstrap.Toast(cartToastEl);

      const btnMinus = document.getElementById('btn-minus');
      const btnPlus = document.getElementById('btn-plus');
      const quantityInput = document.getElementById('quantityInput');
      const btnAddToCart = document.querySelector('.btn-add-to-cart');
      const btnBuyNow = document.querySelector('.btn-buy-now');
      const reviewForm = document.getElementById('reviewForm');

      if(btnMinus) {
        btnMinus.addEventListener('click', function() {
          let currentValue = parseInt(quantityInput.value);
          if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
          }
        });
      }
      if(btnPlus) {
        btnPlus.addEventListener('click', function() {
          let currentValue = parseInt(quantityInput.value);
          if (currentValue < 99) { 
            quantityInput.value = currentValue + 1;
          }
        });
      }
      

if(btnAddToCart) {
  btnAddToCart.addEventListener('click', function() {
    const quantity = parseInt(quantityInput.value);
    const productName = document.querySelector('.product-info h2').textContent;
    const productPriceText = document.querySelector('.product-info .price-large').textContent;
    const productPrice = parseInt(productPriceText.replace(/[\. đ]/g, '')); 
    const productImg = document.querySelector('.product-image-main').src;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
      existingItem.qty += quantity; 
    } else {
      cart.push({
        name: productName,
        price: productPrice,
        img: productImg,
        qty: quantity
      });
    }
    

    localStorage.setItem('cart', JSON.stringify(cart));
    cartToast.show();
  });
}

      if(btnBuyNow) {
        btnBuyNow.addEventListener('click', function() {
            
            window.location.href = 'giohang.html'; 
        });
      }
      if(reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
          e.preventDefault(); 
          const reviewName = document.getElementById('reviewName').value;
          alert('Cảm ơn ' + reviewName + ' đã đánh giá!');
          reviewForm.innerHTML = `<p class="text-success">Cảm ơn bạn đã gửi đánh giá!</p>`;
        });
      }

      const relatedGrid = document.getElementById('relatedProductGrid');
      if (relatedGrid) {
        relatedGrid.addEventListener('click', function (e) {
          const cartButton = e.target.closest('.cart-btn');
          const favButton = e.target.closest('.fav-btn');
          if (cartButton && !cartButton.disabled) {
            cartToast.show(); 
         
          }

          if (favButton) {
              favButton.classList.toggle('active');
              if (favButton.classList.contains('active')) {
                  favButton.style.background = '#e83e8c'; 
                  favButton.style.color = '#fff';
              } else {
                  favButton.style.background = 'rgba(255,255,255,0.95)';
                  favButton.style.color = '#333';
              }
          }
        });
      }
    });