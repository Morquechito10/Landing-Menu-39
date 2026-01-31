const menuItems = [
    { name: "Hamburguesa Sencilla", desc: "Carne, jamón, quesos, piña", price: 55, category: "hamburguesas" },
    { name: "Hamburguesa Tradicional", desc: "Carne, jamón, quesos, piña, salchicha, tocino", price: 75, category: "hamburguesas" },
    { name: "Hamburguesa Especial", desc: "Carne, jamón, quesos, piña, salchicha, tocino, chorizo", price: 90, category: "hamburguesas" },
    { name: "Hamburguesa Doble Power", desc: "Doble carne, jamones, quesos, salchichas, chorizos, tocinos", price: 160, category: "hamburguesas" },
    { name: "Hamburguesa de Camarón", desc: "Estilo especial del mar", price: 85, category: "hamburguesas" },
    { name: "Hamburguesa de Pollo", desc: "Crujiente y deliciosa", price: 80, category: "hamburguesas" },

    { name: "Torta de Jamón", desc: "Clásica con queso", price: 30, category: "tortas" },
    { name: "Torta de Pierna / Salchicha", desc: "Elige tu favorita", price: 35, category: "tortas" },
    { name: "Torta Hawaiana", desc: "Jamón, queso y piña", price: 47, category: "tortas" },
    { name: "Torta Cubana / Especial", desc: "Un poco de todo (Milanesa, pierna, quesos...)", price: 85, category: "tortas" },
    { name: "Torta de Milanesa", desc: "Empanizada crujiente", price: 35, category: "tortas" },

    { name: "Bonelles con Arroz", desc: "Bañados en tu salsa favorita", price: 70, category: "snacks" },
    { name: "Alitas con Arroz", desc: "Crujientes y sabrosas", price: 55, category: "snacks" },
    { name: "K-Tiras BBQ", desc: "Pollo, jamón, queso, piña, salchicha", price: 85, category: "snacks" },
    { name: "Costillas BBQ", desc: "Acompañadas con arroz", price: 120, category: "snacks" },
    { name: "Nuggets", desc: "Clásicos de pollo", price: 55, category: "snacks" },
    { name: "Papas Gajo / Onduladas", desc: "El complemento perfecto", price: 40, category: "snacks" },

    { name: "Enchiladas Sencillas", desc: "Con o sin huevo", price: 55, category: "comidas" },
    { name: "Enchiladas con Pollo", desc: "Rellenas y cubiertas", price: 75, category: "comidas" },
    { name: "Chilaquiles", desc: "Verdes o rojos, al gusto", price: 55, category: "comidas" },
    { name: "Carne en su Jugo", desc: "Especialidad (Miércoles)", price: "Var", category: "comidas" },

 
    { name: "Tiramisú Café", desc: "Dulce toque de café", price: 45, category: "postres" },
    { name: "Carlota de Limón", desc: "Fresca y casera", price: 30, category: "postres" },
    { name: "Cheesecake", desc: "Cremoso pay de queso", price: 35, category: "postres" },
    { name: "Rol de Canela", desc: "Recién horneado", price: 25, category: "postres" }
];

document.addEventListener('DOMContentLoaded', () => {
    const menuGrid = document.getElementById('menu-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');


    function renderMenu(category) {
        menuGrid.innerHTML = ''; 

        const filteredItems = category === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === category);

        filteredItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group animate-fade-in';
            
            card.innerHTML = `
                <div class="absolute top-0 right-0 bg-brand-yellow text-xs font-bold px-2 py-1 rounded-bl-lg text-brand-dark">
                    ${item.category.toUpperCase()}
                </div>
                <div class="flex justify-between items-start mb-2">
                    <h4 class="font-bold text-lg text-gray-800">${item.name}</h4>
                    <span class="font-bold text-brand-red text-xl">$${item.price}</span>
                </div>
                <p class="text-gray-500 text-sm mb-4">${item.desc}</p>
                <div class="w-full border-t border-dashed border-gray-200 mt-2 pt-2 text-right">
                    <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider">Lonchería El 39</span>
                </div>
            `;
            menuGrid.appendChild(card);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.category);
        });
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    renderMenu('all');
});