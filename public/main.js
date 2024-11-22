document.getElementById('loadProductsBtn').addEventListener('click', () => {
    // Simulerad produktlista (du hämtar från API egentligen)
    const defaultProducts = [
      { title: 'Svarta stövlar', link: '12RE5', showOnHomepage: '599' },
      { title: 'Vita boots', link: '1TUL6', showOnHomepage: '699' }
    ];
  
    // API-anrop (avkommentera för backend)
    // fetch('/api/products')
    //   .then(response => response.json())
    //   .then(data => {
    
    // Här använder vi defaultProducts istället för API-data för testning
    const prislista = document.querySelector('.prislista');
    prislista.innerHTML = `
      <div>Namn</div>
      <div>SKU</div>
      <div>Pris</div>
    `;
  
    defaultProducts.forEach(product => {
      const div1 = document.createElement('div');
      div1.textContent = product.title;
  
      const div2 = document.createElement('div');
      div2.textContent = product.link;
  
      const div3 = document.createElement('div');
      div3.textContent = product.showOnHomepage;
  
      prislista.appendChild(div1);
      prislista.appendChild(div2);
      prislista.appendChild(div3);
    });
  });
  