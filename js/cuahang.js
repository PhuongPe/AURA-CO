
  document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById('sidebar');
    const filterToggle = document.getElementById('filterToggle');
    const overlay = document.getElementById('overlay');
    const productArea = document.getElementById('productArea');
    
    // Bộ lọc Sidebar
    const searchBox = document.getElementById('searchBox');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const categoryCheckboxes = document.querySelectorAll('.category-filter');
    const allCategoryCheckbox = document.getElementById('cat-all');
    
    // Menu Sản Phẩm 
    const productMenu = document.getElementById('productMenu');
    const productMenuButtons = productMenu ? productMenu.querySelectorAll('.product-menu-btn') : [];
    
    // Sản phẩm
    const productGrid = document.getElementById('productGrid');
    const allProductCards = productGrid ? productGrid.querySelectorAll('.product-card') : [];
    
    // Toast
    const cartToastEl = document.getElementById('cartToast');
    const cartToast = cartToastEl ? new bootstrap.Toast(cartToastEl) : null;

    // Sidebar Filter  ---
    let isOpen = false;
    function openSidebar(){
      if(sidebar) sidebar.classList.add('show');
      if(overlay) overlay.classList.add('show');
      if(productArea) productArea.classList.add('shift');
      isOpen = true;
    }
    function closeSidebar(){
      if(sidebar) sidebar.classList.remove('show');
      if(overlay) overlay.classList.remove('show');
      if(productArea) productArea.classList.remove('shift');
      isOpen = false;
    }
    
    if (filterToggle) {
      filterToggle.addEventListener('click', () => {
        if(isOpen) closeSidebar(); else openSidebar();
      });
    }
    if (overlay) {
      overlay.addEventListener('click', () => closeSidebar());
    }

    //  Tên, Giá, Danh mục ---
    function filterProducts() {
      if (!searchBox || !priceRange || !allProductCards) return;

      const searchText = searchBox.value.toLowerCase();
      const maxPrice = parseInt(priceRange.value, 10); 
      
      const selectedCategories = [];
      categoryCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
          selectedCategories.push(checkbox.value);
        }
      });

      allProductCards.forEach(card => {
        const cardName = card.dataset.name.toLowerCase();
        const cardPrice = parseInt(card.dataset.price, 10); 
        const cardCategory = card.dataset.category;

        const nameMatch = cardName.includes(searchText);
        const priceMatch = cardPrice <= maxPrice;
        const categoryMatch = selectedCategories.includes('all') || selectedCategories.includes(cardCategory);

        if (nameMatch && priceMatch && categoryMatch) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }

    //  Menu và Checkbox ---
    function syncFilters(selectedFilter) {

      if (productMenuButtons.length > 0) {
        productMenuButtons.forEach(btn => {
          if (btn.dataset.filter === selectedFilter) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
      }

      //  Checkbox (Sidebar)
      if (categoryCheckboxes.length > 0) {
        categoryCheckboxes.forEach(cb => {
          if (cb.value === selectedFilter) {
            cb.checked = true;
          } else {
            cb.checked = false;
          }
        });
      }
      
      // hàm lọc
      filterProducts();
    }

    // sự kiện cho Menu
    if (productMenuButtons.length > 0) {
      productMenuButtons.forEach(button => {
        button.addEventListener('click', () => {
          const filterValue = button.dataset.filter;
          syncFilters(filterValue);
        });
      });
    }

    // sự kiện cho Sidebar
    if (categoryCheckboxes.length > 0) {
      categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
          let selectedValue = 'all'; 
          
          if (checkbox.id === 'cat-all' && checkbox.checked) {
            selectedValue = 'all';
            // Bỏ check các mục khác
            categoryCheckboxes.forEach(cb => {
              if (cb.id !== 'cat-all') cb.checked = false;
            });
          } else {
            // Nếu check mục khác, bỏ check 'all'
            if(allCategoryCheckbox) allCategoryCheckbox.checked = false;
            
            // Tìm mục đầu tiên được check
            const firstChecked = Array.from(categoryCheckboxes).find(cb => cb.id !== 'cat-all' && cb.checked);
            if (firstChecked) {
              selectedValue = firstChecked.value;
            } else {
              // Nếu không có mục nào được check, tự động check 'all'
              if(allCategoryCheckbox) allCategoryCheckbox.checked = true;
              selectedValue = 'all';
            }
          }
          
          syncFilters(selectedValue);
        });
      });
    }

    // Gắn sự kiện cho Tìm kiếm và Giá
    if(searchBox) {
      searchBox.addEventListener('input', filterProducts);
    }
    if(priceRange) {
      priceRange.addEventListener('input', () => {
        if(priceValue) priceValue.textContent = priceRange.value;
        filterProducts();
      });
    }

    // Thêm vào giỏ
    if(productGrid) {
      productGrid.addEventListener('click', function (e) {
        const cartButton = e.target.closest('.cart-btn');
        const favButton = e.target.closest('.fav-btn');


        if (cartButton && !cartButton.disabled) {
          
          // Lấy thông tin sản phẩm
          const card = e.target.closest('.product-card');
          const productName = card.dataset.name;
          const productPrice = parseInt(card.dataset.price) * 1000; 
          const productImg = card.querySelector('img').src;

          // Lấy giỏ hàng từ localStorage
          let cart = JSON.parse(localStorage.getItem('cart')) || [];
          
          // 3. Kiểm tra xem sản phẩm đã tồn tại chưa
          const existingItem = cart.find(item => item.name === productName);
          
          if (existingItem) {
            existingItem.qty += 1; 
          } else {

            cart.push({
              name: productName,
              price: productPrice,
              img: productImg,
              qty: 1 
            });
          }
          
          //  Lưu lại vào localStorage
          localStorage.setItem('cart', JSON.stringify(cart));
          
          // Hiện Toast và vô hiệu hóa nút
          if(cartToast) cartToast.show(); 
          
          cartButton.innerHTML = '<i class="bi bi-check-lg"></i>';
          cartButton.disabled = true;
          cartButton.style.backgroundColor = "#28a745";
          cartButton.style.color = "white";
        }

        // Xử lý nút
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
    // Đặt nút 'Tất cả' (all) là active khi tải trang
    if (productMenuButtons.length > 0) {
      const allButton = productMenu.querySelector('.product-menu-btn[data-filter="all"]');
      if (allButton) {
          allButton.classList.add('active');
      }
    }
    filterProducts();
  });