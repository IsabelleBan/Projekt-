
document.getElementById('loadProductsBtn').addEventListener('click', () => {
  
  fetch('/api/form-products')
    .then(response => response.json())
    .then(products => {  
      
      const prislista = document.querySelector('.prislista');
      
      prislista.innerHTML = `
        <div>Namn</div>
        <div>SKU</div>
        <div>Pris</div>
      `;

      
      products.forEach(product => {
        
        const div1 = document.createElement('div');
        div1.textContent = product.name;

        const div2 = document.createElement('div');
        div2.textContent = product.sku;

        const div3 = document.createElement('div');
        div3.textContent = product.price;

      
        prislista.appendChild(div1);
        prislista.appendChild(div2);
        prislista.appendChild(div3);
      });
    })
    
    .catch(error => {
      console.error('Error loading products:', error); 
      alert('Could not load products'); 
    });
});

  

