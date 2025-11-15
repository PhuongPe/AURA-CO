
    document.addEventListener('DOMContentLoaded', function() {

      const cartListContainer = document.getElementById('cartListContainer');
      const cartEmptyContainer = document.getElementById('cartEmptyContainer');
      const cartContentRow = document.getElementById('cartContentRow'); 
      
      const subtotalPriceEl = document.getElementById('subtotalPrice');
      const shippingFeeEl = document.getElementById('shippingFee');
      const totalPriceEl = document.getElementById('totalPrice');
      const subtotalLabelEl = document.getElementById('subtotalLabel');
      const btnCheckout = document.getElementById('btnCheckout');
      
      // Khởi tạo Toast
      const paymentToastEl = document.getElementById('paymentToast');
      const paymentToast = new bootstrap.Toast(paymentToastEl);

      // Định dạng tiền
      const formatter = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

      // Hàm Hiển thị Giỏ hàng  ---
      function displayCart() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartListContainer.innerHTML = ''; 

        if (cart.length === 0) {
          // KHI GIỎ HÀNG TRỐNG
          cartContentRow.style.display = 'none'; 
          cartEmptyContainer.style.display = 'block';
        } else {
          // KHI CÓ SẢN PHẨM
          cartContentRow.style.display = 'flex';
          cartEmptyContainer.style.display = 'none'; 
          
          cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            const itemHTML = `
            <div class="cart-item" data-index="${index}"> 
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h5>${item.name}</h5>
                    <div class="price-small">${formatter.format(item.price)}</div>
                    <div class="quantity-selector">
                        <div class="input-group">
                            <button class="btn btn-qty btn-minus" type="button" data-index="${index}">-</button>
                            <input type="text" class="form-control quantity-input" value="${item.qty}" readonly>
                            <button class="btn btn-qty btn-plus" type="button" data-index="${index}">+</button>
                        </div>
                    </div>
                    <a href="#" class="btn-remove" data-index="${index}">Xóa</a>
                </div>
                <div class="cart-item-total">${formatter.format(itemTotal)}</div>
            </div>`;
            cartListContainer.innerHTML += itemHTML;
          });
        }
        updateTotals();
        addCartEventListeners(); 
      }

      // Hàm Cập nhật Tổng tiền  ---
      function updateTotals() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let subtotal = 0;
        let totalItems = 0;
        cart.forEach(item => {
          subtotal += item.price * item.qty;
          totalItems += item.qty;
        });
        
        const shippingFee = (subtotal > 300000 || subtotal === 0) ? 0 : 25000;
        const total = subtotal + shippingFee;

        if(subtotalLabelEl) subtotalLabelEl.textContent = `Tạm tính (${totalItems} sản phẩm)`;
        if(subtotalPriceEl) subtotalPriceEl.textContent = formatter.format(subtotal);
        if(shippingFeeEl) shippingFeeEl.textContent = formatter.format(shippingFee);
        if(totalPriceEl) totalPriceEl.textContent = formatter.format(total);
      }

      // Gắn sự kiệ) ---
      function addCartEventListeners() {
        // Chỉ gắn sự kiện nếu cartListContainer tồn tại
        if (!cartListContainer) return; 
        
        // Xóa listener cũ
        cartListContainer.replaceWith(cartListContainer.cloneNode(true));
        document.getElementById('cartListContainer').addEventListener('click', function(e) {
          
          const index = e.target.dataset.index;
          if (index === undefined) return;

          // Nút Xóa
          if (e.target.classList.contains('btn-remove')) {
            e.preventDefault();
            if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
              removeItem(parseInt(index));
            }
          }

          // Nút Giảm
          if (e.target.classList.contains('btn-minus')) {
            updateQuantity(parseInt(index), -1);
          }
          
          // Nút Tăng
          if (e.target.classList.contains('btn-plus')) {
            updateQuantity(parseInt(index), 1);
          }
        });
      }

      // --- Hàm Cập nhật Số lượng  ---
      function updateQuantity(index, change) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart[index]) {
          cart[index].qty += change;
          if (cart[index].qty <= 0) {
       
            cart.splice(index, 1);
          }
          localStorage.setItem('cart', JSON.stringify(cart));
          displayCart(); 
        }
      }
      function removeItem(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
      }
      

      if (btnCheckout) {
        btnCheckout.addEventListener('click', () => {
          const name = document.getElementById('checkoutName').value;
          const phone = document.getElementById('checkoutPhone').value;
          const address = document.getElementById('checkoutAddress').value;

          if (name === '' || phone === '' || address === '') {
            alert('Vui lòng điền đầy đủ thông tin người nhận!');
            return; 
          }
          
          const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked');
          if (!paymentMethod) {
             alert('Vui lòng chọn phương thức thanh toán!');
             return;
          }

          paymentToast.show();
          
          localStorage.removeItem('cart'); 
          setTimeout(() => {
            displayCart();
            document.getElementById('checkoutForm').reset(); 
          }, 3000); 
        });
      }
      
      document.querySelectorAll('.accordion-button').forEach(button => {
        button.addEventListener('click', function() {
          const radio = this.querySelector('input[type="radio"]');
          if (radio) {
            radio.checked = true;
          }
        });
      });
      displayCart();
    });