const productsWrapper = document.querySelector('#cards');

let boughtProducts = [];
let totalPrice = 0;

// Natijani chiqarish uchun konteyner yaratamiz
let resultDiv = document.createElement('div');
resultDiv.id = 'result';
resultDiv.style.textAlign = 'center';
resultDiv.style.marginTop = '30px';
productsWrapper.after(resultDiv);

const getProducts = async () => {
    const response = await fetch('https://fakestoreapi.com/products?limit=10')
    const data = await response.json()
    console.log(data);
    
    productsWrapper.innerHTML = '';

    data.forEach((product) => {
        productsWrapper.innerHTML += `
        <div class="card">
            <img src="${product.image}" alt="${product.title}"> 
            <h2>${product.title}</h2>
            <p>${product.description}</p>
            <div style="display: flex; align-items: center; gap: 10px;">
                <button class="buy-btn">Sotib olish</button>
                <span class="price" data-price="${product.price}">$${product.price}</span>
                <span class="title" style="display:none;">${product.title}</span>
            </div>
        </div>
        `
    }) 

    document.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.card');
            const title = card.querySelector('.title').textContent;
            const price = parseFloat(card.querySelector('.price').getAttribute('data-price'));

            boughtProducts.push(title);
            totalPrice += price;

            // Faqat biror mahsulot sotib olingan bo‘lsa natija chiqadi
            if (boughtProducts.length > 0) {
                let boughtList = boughtProducts.map(name => `<li>${name} mahsulotini sotib oldingiz</li>`).join('');
                resultDiv.innerHTML = `
                    <ul style="list-style:none; padding:0;">${boughtList}</ul>
                    <h3>Umumiy narx: $${totalPrice.toFixed(2)}</h3>
                `;
            }
        })
    })
}
getProducts();


