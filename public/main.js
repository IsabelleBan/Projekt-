// Lägger till en eventlyssnare för när knappen med id 'loadProductsBtn' klickas
document.getElementById('loadProductsBtn').addEventListener('click', () => {
  
  // Gör en fetch-förfrågan till servern för att hämta produkterna från API-rutten '/api/form-products'
  fetch('/api/form-products')
    // När svar kommer tillbaka (i JSON-format) konverteras svaret till en JavaScript-objekt
    .then(response => response.json())
    .then(products => {
      
      // Hämtar HTML-elementet med klassen 'prislista', som troligtvis är en div eller liknande
      const prislista = document.querySelector('.prislista');
      
      // Tömmer existerande rader i prislistan, förutom headern
      // Här skapas en ny header för produktinformation (Namn, SKU, Pris)
      prislista.innerHTML = `
        <div>Namn</div>
        <div>SKU</div>
        <div>Pris</div>
      `;

      // Loopar igenom varje produkt i den hämtade lista och lägger till produktdata i prislistan
      products.forEach(product => {
        
        // Skapar en ny div för produktens namn och sätter textinnehållet till produktens namn
        const div1 = document.createElement('div');
        div1.textContent = product.name;

        // Skapar en ny div för produktens SKU och sätter textinnehållet till produktens SKU
        const div2 = document.createElement('div');
        div2.textContent = product.sku;

        // Skapar en ny div för produktens pris och sätter textinnehållet till produktens pris
        const div3 = document.createElement('div');
        div3.textContent = product.price;

        // Lägger till de nyskapade div-elementen i 'prislista' på webbsidan
        prislista.appendChild(div1);
        prislista.appendChild(div2);
        prislista.appendChild(div3);
      });
    })
    // Om ett fel uppstår vid hämtning av produkterna, fångas felet och ett meddelande visas
    .catch(error => {
      console.error('Error loading products:', error); // Loggar felet i konsolen
      alert('Could not load products'); // Visar ett felmeddelande till användaren
    });
});

  