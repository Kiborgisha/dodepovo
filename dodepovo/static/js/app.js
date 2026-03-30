let balance = 1000;
let inventory = [];
let selectedCase = null;
let isSpinning = false;
let currentQty = 1;

const casesShowcase = document.getElementById('casesShowcase');
const openingArea = document.getElementById('openingArea');
const selectedCaseTitle = document.getElementById('selectedCaseTitle');
const slotMachine = document.getElementById('slotMachine');
const openBtn = document.getElementById('openBtn');
const balanceSpan = document.getElementById('balance');
const inventoryItems = document.getElementById('inventoryItems');
const addMoneyBtn = document.getElementById('addMoneyBtn');
const invBadge = document.getElementById('invBadge');
const navBtns = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');

// === CSRF TOKEN ===
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// === ЗАГРУЗКА ДАННЫХ ===
async function loadUserData() {
    try {
        const response = await fetch('/api/load-inventory/', {
            headers: {'X-CSRFToken': getCookie('csrftoken')}
        });
        if (response.ok) {
            const data = await response.json();
            balance = data.balance;
            inventory = data.inventory;
            updateBalance();
            updateInventory();
        }
    } catch (e) { console.log('Нет сохранённых данных'); }
}

// === СОХРАНЕНИЕ ДАННЫХ ===
async function saveUserData() {
    try {
        await fetch('/api/save-inventory/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: JSON.stringify({ balance, inventory })
        });
    } catch (e) { console.error('Ошибка сохранения:', e); }
}

function updateBalance() {
    balanceSpan.textContent = balance + ' ₽';
}

function addMoney() {
    balance += 1000;
    updateBalance();
    saveUserData();  // ← Сохраняем!
    balanceSpan.style.transform = 'scale(1.3)';
    balanceSpan.style.color = '#00c853';
    setTimeout(() => {
        balanceSpan.style.transform = 'scale(1)';
        balanceSpan.style.color = '#ffd700';
    }, 300);
}

function updateInventory() {
    invBadge.textContent = inventory.length;
    if (inventory.length === 0) {
        inventoryItems.innerHTML = '<p style="color:#666;text-align:center;grid-column:1/-1;">Инвентарь пуст 🎁</p>';
        return;
    }
    inventoryItems.innerHTML = inventory.map(item => 
        `<div class="inventory-item">
            <img src="${item.image}" alt="${item.name}">
            <p>${item.name}</p>
        </div>`
    ).join('');
}

function getRandomItem(caseItems) {
    const rand = Math.random() * 100;
    let sum = 0;
    for (let item of caseItems) {
        sum += item.chance;
        if (rand <= sum) return item.item;
    }
    return caseItems[0].item;
}

function getItemRarity(item, caseItems) {
    for (let ci of caseItems) {
        if (ci.item.name === item.name) return ci.rarity;
    }
    return 'trash';
}

function openCase() {
    if (!selectedCase || isSpinning) return;
    if (balance < selectedCase.price * currentQty) {
        alert('❌ Недостаточно средств!');
        return;
    }
    
    isSpinning = true;
    openBtn.disabled = true;
    openBtn.textContent = '⏳ Крутим...';
    
    balance -= selectedCase.price * currentQty;
    updateBalance();
    
    // Генерируем предметы для рулетки (50 штук)
    const itemWidth = 140; // ширина предмета + отступ
    const visibleItems = 50;
    const winnerIndex = 40 + Math.floor(Math.random() * 5); // победитель где-то в конце
    
    let rouletteHTML = '';
    const rouletteItems = [];
    
    for (let i = 0; i < visibleItems; i++) {
        const randomItem = getRandomItem(selectedCase.items);
        const rarity = getItemRarity(randomItem, selectedCase.items);
        rouletteItems.push({ item: randomItem, rarity });
        
        rouletteHTML += `
            <div class="roulette-item ${rarity}" style="min-width: 130px;">
                <img src="${randomItem.image}" alt="${randomItem.name}">
                <p>${randomItem.name}</p>
            </div>
        `;
    }
    
    const winner = rouletteItems[winnerIndex];
    
    // Показываем рулетку
    slotMachine.innerHTML = `
        <div class="roulette-wrapper">
            <div class="roulette-track" style="display: flex; transition: transform 4s cubic-bezier(0.15, 0, 0.10, 1);">
                ${rouletteHTML}
            </div>
            <div class="roulette-center"></div>
        </div>
    `;
    
    const track = slotMachine.querySelector('.roulette-track');
    const wrapper = slotMachine.querySelector('.roulette-wrapper');
    
    // Небольшая задержка перед стартом
    setTimeout(() => {
        // Добавляем размытие при движении
        track.classList.add('spinning');
        
        // Рассчитываем позицию остановки
        const randomOffset = Math.floor(Math.random() * 100) - 50;
        const stopPosition = -(winnerIndex * itemWidth) + (wrapper.offsetWidth / 2) - (itemWidth / 2) + randomOffset;
        
        // Запускаем прокрутку
        track.style.transform = `translateX(${stopPosition}px)`;
        
        // После остановки
        setTimeout(() => {
            track.classList.remove('spinning');
            
            // Подсвечиваем победителя
            const winnerEl = track.children[winnerIndex];
            if (winnerEl) {
                winnerEl.classList.add('winner');
                winnerEl.style.transform = 'scale(1.15)';
            }
            
            // Добавляем в инвентарь
            for (let i = 0; i < currentQty; i++) {
                inventory.push(winner.item);
            }
            
            // Показываем результат через паузу
            setTimeout(() => {
                slotMachine.innerHTML = `
                    <div class="drop-item final">
                        <img src="${winner.item.image}" alt="${winner.item.name}">
                        <h3>${winner.item.name}</h3>
                        <span class="rarity ${winner.rarity}">${winner.rarity}</span>
                    </div>
                `;
                
                updateInventory();
                saveUserData();  // ← Сохраняем!
                isSpinning = false;
                openBtn.disabled = false;
                openBtn.textContent = `🔓 Открыть кейс (${selectedCase.price} ₽)`;
            }, 800);
            
        }, 4000); // 4 секунды прокрутки
        
    }, 300);
}

function selectCase(caseItem) {
    selectedCase = caseItem;
    currentQty = 1;
    
    pages.forEach(p => p.classList.remove('active'));
    openingArea.style.display = 'block';
    
    selectedCaseTitle.textContent = caseItem.name;
    openBtn.textContent = `🔓 Открыть кейс (${caseItem.price} ₽)`;
    
    const rarities = {};
    caseItem.items.forEach(item => {
        rarities[item.rarity] = (rarities[item.rarity] || 0) + item.chance;
    });
    
    slotMachine.innerHTML = `
        <div class="rarity-legend">
            ${Object.entries(rarities).map(([rarity, chance]) => {
                const emoji = rarity === 'trash' ? '👽' : rarity === 'normal' ? '📦' : '✨';
                const name = rarity === 'trash' ? 'Не очень' : rarity === 'normal' ? 'Обычное' : 'Крутое';
                const color = rarity === 'trash' ? '#4a5568' : rarity === 'normal' ? '#4299e1' : '#9f7aea';
                return `<span style="color:${color};margin:0 8px">${emoji} ${name}: ${chance.toFixed(3)}%</span>`;
            }).join('')}
        </div>`;
}

function backToCases() {
    selectedCase = null;
    openingArea.style.display = 'none';
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('casesPage').classList.add('active');
    navBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector('[data-page="cases"]').classList.add('active');
}

function renderCases() {
    casesShowcase.innerHTML = cases.map(c => {
        const caseClass = c.id === 1 ? 'basic' : c.id === 2 ? 'standard' : 'pro';
        const caseStr = JSON.stringify(c).replace(/"/g, '&quot;');
        return `
            <div class="case-item ${caseClass}" onclick="selectCase(${caseStr})">
                <img src="${c.image}" alt="${c.name}" class="case-icon">
                <h3 class="case-name">${c.name}</h3>
                <div class="case-price">${c.price} ₽</div>
                <div class="case-description">${c.description}</div>
            </div>`;
    }).join('');
}

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        navBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        pages.forEach(p => p.classList.remove('active'));
        document.getElementById(page + 'Page').classList.add('active');
        openingArea.style.display = 'none';
    });
});

document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.qty-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentQty = parseInt(btn.dataset.qty);
        if (selectedCase) {
            openBtn.textContent = `🔓 Открыть кейс x${currentQty} (${selectedCase.price * currentQty} ₽)`;
        }
    });
});


// В конце файла:
renderCases();
loadUserData();  // ← Загружаем из базы!
updateBalance();

openBtn.addEventListener('click', openCase);
addMoneyBtn.addEventListener('click', addMoney);

window.selectCase = selectCase;
window.backToCases = backToCases;