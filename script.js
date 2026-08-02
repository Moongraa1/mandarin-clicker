document.addEventListener('DOMContentLoaded', () => {

    // === КОНФИГУРАЦИЯ ИГРЫ ===
    // ИЗМЕНЕНО: Генерируем уровни до 100-го
    const levels = [
        { level: 1, xpRequired: 0 }, { level: 2, xpRequired: 5000 }, { level: 3, xpRequired: 25000 },
        { level: 4, xpRequired: 100000 }, { level: 5, xpRequired: 500000 }, { level: 6, xpRequired: 2000000 },
        { level: 7, xpRequired: 10000000 }, { level: 8, xpRequired: 50000000 }, { level: 9, xpRequired: 150000000 },
        { level: 10, xpRequired: 500000000 },
    ];

    let currentXp = 500000000;
    for (let i = 11; i <= 100; i++) {
        let multiplier = 2.5;
        if (i > 20) multiplier = 2.2;
        if (i > 40) multiplier = 2.0;
        if (i > 60) multiplier = 1.8;
        if (i > 80) multiplier = 1.5;
        currentXp = Math.floor(currentXp * multiplier);
        levels.push({ level: i, xpRequired: currentXp });
    }

    const config = {
        mandarinPrice: 1,
        levels: levels, // Используем сгенерированный массив
        characters: [
            { id: 'pers1', name: 'Начинающий предприниматель', levelRequired: 1, img: 'gameimages/pers1.png' },
            { id: 'pers2', name: 'Опытный бизнесмен', levelRequired: 5, img: 'gameimages/pers2.png' },
            { id: 'pers3', name: 'Магнат', levelRequired: 10, img: 'gameimages/pers3.png' },
        ],
        cars: [
            { id: 'car1', name: 'Копейка', levelRequired: 1, price: 500, img: 'gameimages/car1.png', mandarinMultiplier: 1.0 },
            { id: 'car2', name: 'Девятка', levelRequired: 1, price: 2500, img: 'gameimages/car2.png', mandarinMultiplier: 1.1 },
            { id: 'car3', name: 'Приора', levelRequired: 1, price: 8000, img: 'gameimages/car3.png', mandarinMultiplier: 1.2 },
            { id: 'car4', name: 'Volkswagen Tiguan', levelRequired: 3, price: 25000, img: 'gameimages/car4.png', mandarinMultiplier: 1.5 },
            { id: 'car5', name: 'Mercedes-Maybach S-Class', levelRequired: 3, price: 70000, img: 'gameimages/car5.png', mandarinMultiplier: 1.8 },
            { id: 'car6', name: 'Mercedes-Benz V-Class', levelRequired: 7, price: 500000, img: 'gameimages/car6.png', mandarinMultiplier: 2.5 },
            { id: 'car7', name: 'Porche 718 Cayman GT4 RS', levelRequired: 9, price: 2000000, img: 'gameimages/car7.png', mandarinMultiplier: 4.0 },
            { id: 'car8', name: 'Mercedes-AMG G 63', levelRequired: 9, price: 10000000, img: 'gameimages/car8.png', mandarinMultiplier: 7.0 },
            { id: 'car9', name: 'Ferrari SF90 Stradale', levelRequired: 9, price: 50000000, img: 'gameimages/car9.png', mandarinMultiplier: 12.0 },
        ],
        homes: [
            { id: 'home1', name: 'Сарай', levelRequired: 1, price: 1000, img: 'gameimages/home1.png', moneyMultiplier: 1.0, cps: 1 },
            { id: 'home2', name: 'Трёх этажный дом', levelRequired: 1, price: 10000, img: 'gameimages/home2.png', moneyMultiplier: 1.1, cps: 5 },
            { id: 'home3', name: 'Уютный коттедж', levelRequired: 4, price: 150000, img: 'gameimages/home3.png', moneyMultiplier: 1.25, cps: 30 },
            { id: 'home4', name: 'Модерн-вилла', levelRequired: 4, price: 800000, img: 'gameimages/home4.png', moneyMultiplier: 1.5, cps: 150 },
            { id: 'home5', name: 'Модерн-вилла с бассейном', levelRequired: 4, price: 3000000, img: 'gameimages/home5.png', moneyMultiplier: 1.8, cps: 500 },
            { id: 'home6', name: 'Хай-тек особняк', levelRequired: 8, price: 25000000, img: 'gameimages/home6.png', moneyMultiplier: 2.5, cps: 3000 },
            { id: 'home7', name: 'Тропическая вилла', levelRequired: 8, price: 100000000, img: 'gameimages/home7.png', moneyMultiplier: 4.0, cps: 12000 },
            { id: 'home8', name: 'Средиземноморский поместье-особняк', levelRequired: 8, price: 500000000, img: 'gameimages/home8.png', moneyMultiplier: 7.0, cps: 50000 },
        ],
        businesses: [
            { id: 'bisnes1', name: 'Фруктовая лавка', levelRequired: 2, price: 50000, cps: 10, img: 'gameimages/bisnes1.png' },
            { id: 'bisnes2', name: 'Тропический отель "Амра"', levelRequired: 5, price: 1000000, cps: 250, img: 'gameimages/bisnes2.png' },
            { id: 'bisnes3', name: 'Торговый комплекс "Диаскур"', levelRequired: 10, price: 100000000, cps: 10000, img: 'gameimages/bisnes3.png' },
        ]
    };

    // Новая структура для приложений в телефоне
    const phoneApps = {
        // 3 автосалона
        'auto-salon-1': { name: 'Авто-СССР', items: config.cars.slice(0, 3) },
        'auto-salon-2': { name: 'Иномарки', items: config.cars.slice(3, 6) },
        'auto-salon-3': { name: 'Элит-Авто', items: config.cars.slice(6, 9) },
        // 3 бизнеса
        'business-1': { name: 'Лавка', items: [config.businesses[0]] },
        'business-2': { name: 'Отель "Амра"', items: [config.businesses[1]] },
        'business-3': { name: 'ТК "Диаскур"', items: [config.businesses[2]] },
        // 2 агентства недвижимости
        'realty-1': { name: 'Уютный дом', items: config.homes.slice(0, 4) },
        'realty-2': { name: 'Элит-Строй', items: config.homes.slice(4, 8) },
        // Новое приложение "Музыка"
        'music': {
            name: 'Музыка',
            icon: 'gameimages/music.png',
            type: 'music', // Указываем специальный тип
            items: [ // ИСПРАВЛЕНО: Указаны правильные пути к файлам
                { title: 'Dao', src: 'Dao.mp3' }, { title: 'Freeman', src: 'Freeman.mp3' }, { title: 'Minor', src: 'Minor.mp3' },
                { title: 'Narrative', src: 'Narrative.mp3' }, { title: 'Tantra', src: 'Tantra.mp3' }, { title: 'Yamakasi', src: 'Yamakasi.mp3' },
                { title: 'Капюшон На Голову', src: 'Капюшон На Голову.mp3' }, { title: 'Колибри', src: 'Колибри.mp3' }, { title: 'Патрон', src: 'Патрон.mp3' },
                { title: 'Рапапам', src: 'Рапапам.mp3' }, { title: 'Там Ревели Горы', src: 'Там Ревели Горы.mp3' }, { title: 'Тамада', src: 'Тамада.mp3' }
            ],
        }
    };

    const mapLocations = { // Оставим на случай, если понадобится в будущем
        // ...
    };

    let gameState = {
        mandarins: 0, money: 0, totalMoneyEarned: 0, level: 1, clickPower: 10,
        clickPowerBoost: 0, boostTimeoutId: null, lastVisit: Date.now(),
        owned: { cars: ['car1'], homes: ['home1'], businesses: [] },
        selected: { car: 'car1', home: 'home1', character: 'pers1' },
        casinoBalance: 0,
    };

    // === СОСТОЯНИЕ МУЗЫКАЛЬНОГО ПЛЕЕРА ===
    let musicState = {
        playlist: phoneApps.music.items,
        currentTrackIndex: 0,
        isPlaying: false,
        audioElement: null,
    };

    const UIElements = {
        mandarinCount: document.getElementById('mandarin-count'),
        moneyCount: document.getElementById('money-count'),
        playerLevel: document.getElementById('player-level'),
        xpBar: document.getElementById('xp-bar'),
        gameScene: document.getElementById('game-scene'),
        sceneCharacter: document.getElementById('scene-character'),
        sceneCar: document.getElementById('scene-car'),
        sceneHome: document.getElementById('scene-home'),
        clickAnimationContainer: document.getElementById('click-animation-container'),
        casinoBtn: document.getElementById('casino-btn'),
        sellAllBtn: document.getElementById('sell-all-btn'),
        modals: document.querySelectorAll('.modal'),
        garageModal: document.getElementById('garage-modal'),
        garageTabs: {
            cars: document.getElementById('garage-cars'),
            homes: document.getElementById('garage-homes'),
            businesses: document.getElementById('garage-businesses'),
            characters: document.getElementById('garage-characters'),
        },
        tabLinks: document.querySelectorAll('.tab-link'),
        // Новые элементы для телефона
        phoneModal: document.getElementById('phone-modal'),
        phoneAppsGrid: document.getElementById('phone-apps-grid'),
        phoneTime: document.getElementById('phone-time'),
        phoneAppPanel: document.getElementById('phone-app-panel'),
        phoneAppPanelTitle: document.getElementById('phone-app-panel-title'),
        phoneAppItemsGrid: document.getElementById('phone-app-items-grid'),
        backToAppsBtn: document.getElementById('back-to-apps-btn'),
        // Элементы для других модальных окон
        sellSlider: document.getElementById('sell-slider'),
        gameSelectionModal: document.getElementById('game-selection-modal'),
        offlineModal: document.getElementById('offline-modal'),
        claimOfflineEarningsBtn: document.getElementById('claim-offline-earnings-btn'),
        offlineEarningsAmount: document.getElementById('offline-earnings-amount'),
        sellPromptModal: document.getElementById('sell-prompt-modal'),
        sliderValue: document.getElementById('slider-value'),
        sliderMax: document.getElementById('slider-max'),
        sellRevenue: document.getElementById('sell-revenue'),
        mandarinPrice: document.getElementById('mandarin-price'),
        confirmSellBtn: document.getElementById('confirm-sell-btn'),
        claimOfflineBtnUI: document.getElementById('claim-offline-btn-ui'),
        offlineClaimAmount: document.getElementById('offline-claim-amount'),
        // Добавляем новые элементы для окна уровней
        levelDisplayClickable: document.getElementById('level-display-clickable'),
        levelsInfoModal: document.getElementById('levels-info-modal'),
        levelsInfoGrid: document.getElementById('levels-info-grid'),
        // Элементы музыкального плеера
        globalAudioPlayer: document.getElementById('global-audio-player'),
        musicPlayerPanel: document.getElementById('phone-music-player-panel'),
        backToMusicListBtn: document.getElementById('back-to-music-list-btn'),
        musicTrackTitle: document.getElementById('music-track-title'),
        musicSeeker: document.getElementById('music-seeker'),
        musicPlayBtn: document.getElementById('music-play-btn'),
        musicPauseBtn: document.getElementById('music-pause-btn'),
    };

    function formatNumber(num) {
        const number = Math.floor(num);
        if (number >= 1000000000) {
            return (number / 1000000000).toFixed(2).replace(/\.00$/, '').replace(/\.([1-9])0$/, '.$1') + ' млрд';
        }
        if (number >= 1000000) {
            return (number / 1000000).toFixed(2).replace(/\.00$/, '').replace(/\.([1-9])0$/, '.$1') + 'кк';
        }
        if (number >= 1000) {
            return (number / 1000).toFixed(1).replace(/\.0$/, '') + 'к';
        }
        return number.toLocaleString('ru-RU');
    }

    function init() {
        loadGame();
        musicState.audioElement = UIElements.globalAudioPlayer; // Связываем аудио элемент
        updateAllUI();
        calculateOfflineEarnings();
        UIElements.gameScene.addEventListener('click', handleClick);
        setupEventListeners();
        renderAllModals();
        setInterval(gameLoop, 1000); // Запускаем основной игровой цикл
        // Слушаем изменения в localStorage от других вкладок (казино)
        window.addEventListener('storage', (event) => {
            if (event.key === 'mandarinTycoonSave') {
                loadGame(true); // Перезагружаем данные и обновляем UI
            }
        });
        setInterval(saveGame, 5000);
    }

    function setupEventListeners() {
        UIElements.sellAllBtn.addEventListener('click', sellAllMandarins);
        // Кнопка казино теперь вызывает функцию, которая создается в casino.js
        UIElements.casinoBtn.addEventListener('click', () => openModal('game-selection-modal'));
        UIElements.modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.classList.contains('close-modal-btn')) {
                    closeModal(modal.id);
                }
            });
        });
        document.querySelectorAll('.nav-button').forEach(button => {
            button.addEventListener('click', () => {
                openModal(button.dataset.modal)
            });
        });
        UIElements.tabLinks.forEach(link => {
            link.addEventListener('click', () => switchTab(link.dataset.tab));
        });
        UIElements.sellSlider.addEventListener('input', updateSellPrompt);
        UIElements.confirmSellBtn.addEventListener('click', confirmSell);
        // Добавляем обработчик клика на блок уровня
        if (UIElements.levelDisplayClickable) {
            UIElements.levelDisplayClickable.addEventListener('click', () => {
                populateLevelsModal();
                openModal('levels-info-modal');
            });
        }
        UIElements.claimOfflineBtnUI.addEventListener('click', () => {
            const earnings = parseFloat(UIElements.claimOfflineBtnUI.dataset.earnings || '0');
            addMoney(earnings);
            UIElements.claimOfflineBtnUI.classList.add('hidden');
        });
        UIElements.backToAppsBtn.addEventListener('click', showAppsGrid);
        // Обработчики для музыкального плеера
        UIElements.backToMusicListBtn.addEventListener('click', () => showAppItems('music')); // Возврат к списку песен
        UIElements.musicPlayBtn.addEventListener('click', playCurrentTrack);
        UIElements.musicPauseBtn.addEventListener('click', pauseCurrentTrack);
        UIElements.musicSeeker.addEventListener('click', (e) => seekMusicOnClick(e)); // Перемотка по клику
        UIElements.musicSeeker.addEventListener('input', (e) => seekMusic(e.target.value));
        musicState.audioElement.addEventListener('timeupdate', updateMusicSeeker);
        musicState.audioElement.addEventListener('ended', playNextTrack);

    }

    function gameLoop() {
        passiveIncome();
        updatePhoneTime();
    }

    function passiveIncome() {
        let totalCps = 0;
        gameState.owned.businesses.forEach(businessId => {
            const item = config.businesses.find(b => b.id === businessId);
            if (item) totalCps += item.cps;
        });
        gameState.owned.homes.forEach(homeId => {
            const item = config.homes.find(h => h.id === homeId);
            if (item?.cps) totalCps += item.cps;
        });
        if (totalCps > 0) addMoney(totalCps);
    }

    function calculateOfflineEarnings() {
        const timeOffline = (Date.now() - gameState.lastVisit) / 1000;
        if (timeOffline < 60) return;
        let totalCps = 0;
        gameState.owned.businesses.forEach(businessId => {
            const item = config.businesses.find(b => b.id === businessId);
            if (item) totalCps += item.cps;
        });
        gameState.owned.homes.forEach(homeId => {
            const item = config.homes.find(h => h.id === homeId);
            if (item?.cps) totalCps += item.cps;
        });
        if (totalCps > 0) {
            const earnings = Math.floor(totalCps * timeOffline);
            UIElements.claimOfflineBtnUI.dataset.earnings = earnings;
            UIElements.offlineClaimAmount.textContent = `+${formatNumber(earnings)}`;
            UIElements.claimOfflineBtnUI.classList.remove('hidden');
        }
    }

    function handleClick(e) {
        const target = e.target;
        const car = config.cars.find(c => c.id === gameState.selected.car);
        const carMultiplier = car?.mandarinMultiplier ?? 1;
        const baseClickPower = gameState.clickPower + gameState.clickPowerBoost;
        const totalClickPower = Math.ceil(baseClickPower * carMultiplier);
        gameState.mandarins += totalClickPower;
        if (target.id === 'scene-car' || target.id === 'scene-character') {
            target.classList.add('clicked');
            setTimeout(() => target.classList.remove('clicked'), 300);
        } else {
            UIElements.sceneCharacter.classList.add('clicked');
            setTimeout(() => UIElements.sceneCharacter.classList.remove('clicked'), 300);
        }
        createClickFeedback(e.clientX, e.clientY, totalClickPower);
        updateMandarinCount();
    }

    function createClickFeedback(x, y, power) {
        const feedback = document.createElement('div');
        feedback.className = 'click-feedback';
        feedback.innerHTML = `+${power} <img src="gameimages/mandarin.png">`;
        const rect = UIElements.clickAnimationContainer.getBoundingClientRect();
        feedback.style.left = `${x - rect.left}px`;
        feedback.style.top = `${y - rect.top}px`;
        UIElements.clickAnimationContainer.appendChild(feedback);
        setTimeout(() => feedback.remove(), 1500);
    }

    function sellAllMandarins() {
        if (gameState.mandarins > 0) {
            const earnings = gameState.mandarins * getCurrentMandarinPrice();
            addMoney(earnings);
            gameState.mandarins = 0;
            updateMandarinCount();
            saveGame();
        }
    }

    function getCurrentMandarinPrice() {
        const home = config.homes.find(h => h.id === gameState.selected.home);
        const homeMultiplier = home?.moneyMultiplier ?? 1;
        return parseFloat((config.mandarinPrice * homeMultiplier).toFixed(2));
    }

    function addMoney(amount) {
        gameState.money += amount;
        gameState.totalMoneyEarned += amount;
        updateMoneyCount();
        checkLevelUp();
    }

    function checkLevelUp() {
        const nextLevelInfo = config.levels[gameState.level];
        if (nextLevelInfo && gameState.totalMoneyEarned >= nextLevelInfo.xpRequired) {
            gameState.level++;
            applyClickBoost();
            checkLevelUp();
        }
        updateLevelUI();
        updateCharacter();
        renderAllModals();
    }

    function applyClickBoost() {
        if (gameState.boostTimeoutId) clearTimeout(gameState.boostTimeoutId);
        gameState.clickPowerBoost = gameState.clickPower;
        UIElements.mandarinCount.parentElement.classList.add('boosted');
        gameState.boostTimeoutId = setTimeout(() => {
            gameState.clickPowerBoost = 0;
            UIElements.mandarinCount.parentElement.classList.remove('boosted');
            gameState.boostTimeoutId = null;
        }, 30000);
    }

    function updateAllUI() {
        updateMandarinCount();
        updateMoneyCount();
        updateLevelUI();
        updateScene();
    }

    function updateMandarinCount() { UIElements.mandarinCount.textContent = formatNumber(gameState.mandarins); }
    function updateMoneyCount() { UIElements.moneyCount.textContent = formatNumber(gameState.money); }

    function updateLevelUI() {
        UIElements.playerLevel.textContent = gameState.level;
        const currentLevelXP = config.levels[gameState.level - 1]?.xpRequired ?? 0;
        const nextLevelXP = config.levels[gameState.level]?.xpRequired ?? currentLevelXP;
        if (gameState.level >= config.levels.length) {
            UIElements.xpBar.style.width = '100%';
        } else {
            const progress = (gameState.totalMoneyEarned - currentLevelXP) / (nextLevelXP - currentLevelXP);
            UIElements.xpBar.style.width = `${Math.min(progress * 100, 100)}%`;
        }
    }

    function updateScene() {
        const car = config.cars.find(c => c.id === gameState.selected.car);
        const home = config.homes.find(h => h.id === gameState.selected.home);
        const character = config.characters.find(c => c.id === gameState.selected.character);
        if (car) UIElements.sceneCar.src = car.img;
        if (home) UIElements.sceneHome.src = home.img;
        if (character) UIElements.sceneCharacter.src = character.img;
    }

    function updateCharacter() {
        const availableCharacters = config.characters.filter(c => gameState.level >= c.levelRequired);
        const bestCharacter = availableCharacters[availableCharacters.length - 1];
        if (bestCharacter && gameState.selected.character !== bestCharacter.id) {
            gameState.selected.character = bestCharacter.id;
            updateScene();
        }
    }

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.remove('hidden');
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
    }

    function renderAllModals() {
        renderGarage();
        renderPhone();
    }

    function renderPhone() {
        const grid = UIElements.phoneAppsGrid;
        grid.innerHTML = ''; // Очищаем перед отрисовкой

        for (const appId in phoneApps) {
            const app = phoneApps[appId];
            const appCard = document.createElement('div');
            appCard.className = 'app-card';
            appCard.dataset.appId = appId; // Добавляем ID для стилизации
            // ИЗМЕНЕНО: Проверяем, есть ли у приложения своя иконка (как у музыки), или нужно показать превью товара.
            const iconSrc = app.icon || app.items[0].img;
            appCard.innerHTML = `
                <div class="app-icon">
                    <img src="${iconSrc}" alt="${app.name}" class="${app.icon ? 'app-main-icon' : 'app-item-preview'}">
                </div>
                <span class="app-name">${app.name}</span>
            `;
            appCard.addEventListener('click', () => showAppItems(appId));
            grid.appendChild(appCard);
        }
    }

    function showAppItems(appId) {
        const app = phoneApps[appId];
        if (!app) return;

        UIElements.phoneAppsGrid.classList.add('hidden');
        UIElements.phoneAppPanel.classList.remove('hidden');

        UIElements.phoneAppPanelTitle.textContent = app.name;
        const itemsGrid = UIElements.phoneAppItemsGrid;
        itemsGrid.innerHTML = '';
        
        // Скрываем другие панели
        UIElements.musicPlayerPanel.classList.add('hidden');

        if (app.type === 'music') {
            app.items.forEach((song, index) => {
                const songItem = document.createElement('div');
                songItem.className = 'song-item';
                if (musicState.isPlaying && musicState.currentTrackIndex === index) {
                    songItem.classList.add('playing');
                }
                songItem.innerHTML = `<span class="song-icon">🎵</span><span class="song-title">${song.title}</span>`;
                songItem.addEventListener('click', () => {
                    playTrack(index);
                    showMusicPlayer();
                });
                itemsGrid.appendChild(songItem);
            });
        } else {
            // ИЗМЕНЕНО: Возвращаем логику отображения товаров для обычных приложений
            app.items.forEach(item => {
                const card = createItemCard(item, 'buy');
                itemsGrid.appendChild(card);
            });
        }
    }

    function showAppsGrid() {
        UIElements.phoneAppsGrid.classList.remove('hidden');
        UIElements.phoneAppPanel.classList.add('hidden');
    }

    function showMusicPlayer() {
        UIElements.phoneAppPanel.classList.add('hidden');
        UIElements.musicPlayerPanel.classList.remove('hidden');
        const currentTrack = musicState.playlist[musicState.currentTrackIndex];
        UIElements.musicTrackTitle.textContent = currentTrack.title;
    }

    function updatePhoneTime() {
        if (!UIElements.phoneTime) return;
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        UIElements.phoneTime.textContent = `${hours}:${minutes}`;
    }

    function renderGarage() {
        Object.values(UIElements.garageTabs).forEach(tab => tab.innerHTML = '');
        gameState.owned.cars.forEach(carId => {
            const item = config.cars.find(c => c.id === carId);
            if (item) UIElements.garageTabs.cars.appendChild(createItemCard(item, 'select'));
        });
        gameState.owned.homes.forEach(homeId => {
            const item = config.homes.find(h => h.id === homeId);
            if (item) UIElements.garageTabs.homes.appendChild(createItemCard(item, 'select'));
        });
        gameState.owned.businesses.forEach(businessId => {
            const item = config.businesses.find(b => b.id === businessId);
            if (item) UIElements.garageTabs.businesses.appendChild(createItemCard(item, 'info'));
        });
        config.characters.forEach(character => {
            if (gameState.level >= character.levelRequired) {
                UIElements.garageTabs.characters.appendChild(createItemCard(character, 'select'));
            }
        });
    }

    function createItemCard(item, type) {
        const card = document.createElement('div');
        card.className = 'item-card';
        const isUnlocked = gameState.level >= item.levelRequired;
        const isSelected = gameState.selected.car === item.id || gameState.selected.home === item.id || gameState.selected.character === item.id;
        const isOwned = gameState.owned.cars.includes(item.id) || gameState.owned.homes.includes(item.id) || gameState.owned.businesses.includes(item.id);
        let detailsHTML = '';
        if (type === 'buy' && item.price) {
            detailsHTML += `<div class="item-card-price">${formatNumber(item.price)} ₽</div>`;
        }
        if (item.cps) {
            detailsHTML += `<div class="item-card-cps">+${formatNumber(item.cps)} ₽/сек</div>`;
        }
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="item-card-image">
            <div class="item-card-content">
                <div class="item-card-name">${item.name}</div>
                ${detailsHTML}
            </div>`;
        if (type === 'buy') {
            if (isOwned) {
                card.classList.add('sold');
                card.innerHTML += `<div class="sold-overlay"><span>Продано</span></div>`;
            } else if (isUnlocked) {
                card.addEventListener('click', () => buyItem(item));
            } else {
                card.classList.add('locked');
                card.innerHTML += `<div class="lock-overlay"><img src="gameimages/zamok.png" alt="Замок"><span>Нужен ${item.levelRequired} уровень</span></div>`;
            }
        } else if (type === 'select') {
            if (isSelected) card.classList.add('selected');
            card.addEventListener('click', () => selectItem(item));
        }
        return card;
    }

    function buyItem(item) {
        if (gameState.money >= item.price) {
            gameState.money -= item.price;
            if (config.cars.some(c => c.id === item.id)) {
                gameState.owned.cars.push(item.id);
                gameState.selected.car = item.id;
            } else if (config.homes.some(h => h.id === item.id)) {
                gameState.owned.homes.push(item.id);
                gameState.selected.home = item.id;
            } else if (config.businesses.some(b => b.id === item.id)) {
                gameState.owned.businesses.push(item.id);
            }
            updateMoneyCount();
            updateScene();
            renderAllModals();
            // Если мы внутри телефона, нужно обновить текущий вид
            if (!UIElements.phoneModal.classList.contains('hidden') && !UIElements.phoneAppPanel.classList.contains('hidden')) {
                const currentAppId = UIElements.phoneAppPanelTitle.dataset.appId;
                if(currentAppId) showAppItems(currentAppId);
            }
            saveGame();
        } else {
            alert('Недостаточно средств!');
        }
    }

    function selectItem(item) {
        if (config.cars.some(c => c.id === item.id)) { gameState.selected.car = item.id; }
        else if (config.homes.some(h => h.id === item.id)) { gameState.selected.home = item.id; }
        else if (config.characters.some(c => c.id === item.id)) { gameState.selected.character = item.id; }
        updateScene();
        renderGarage();
        saveGame();
    }

    function switchTab(tabId) {
        UIElements.tabLinks.forEach(link => link.classList.remove('active'));
        document.querySelector(`.tab-link[data-tab="${tabId}"]`).classList.add('active');
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.getElementById(tabId).classList.add('active');
    }

    function openSellPrompt() {
        if (gameState.mandarins < 1) return;
        UIElements.sellSlider.max = gameState.mandarins;
        UIElements.sellSlider.value = 1;
        updateSellPrompt();
        openModal('sell-prompt-modal');
    }

    function updateSellPrompt() {
        const amount = parseInt(UIElements.sellSlider.value);
        const currentPrice = getCurrentMandarinPrice();
        const revenue = amount * currentPrice;
        UIElements.sliderValue.textContent = formatNumber(amount);
        UIElements.sliderMax.textContent = formatNumber(gameState.mandarins);
        UIElements.sellRevenue.textContent = formatNumber(revenue);
        UIElements.mandarinPrice.textContent = currentPrice;
    }

    function confirmSell() {
        const amount = parseInt(UIElements.sellSlider.value);
        if (gameState.mandarins >= amount) {
            const earnings = amount * getCurrentMandarinPrice();
            addMoney(earnings);
            gameState.mandarins -= amount;
            updateMandarinCount();
            closeModal('sell-prompt-modal');
            saveGame();
        }
    }

    // --- ФУНКЦИИ МУЗЫКАЛЬНОГО ПЛЕЕРА ---

    function playTrack(index) {
        musicState.currentTrackIndex = index;
        const track = musicState.playlist[index];
        musicState.audioElement.src = `song/${track.src}`; // ИСПРАВЛЕНО: Указан правильный путь к папке song
        
        // ИЗМЕНЕНО: Правильная обработка воспроизведения для современных браузеров
        const playPromise = musicState.audioElement.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // Воспроизведение успешно началось
                setPlayingState(true);
                updateSongListUI();
            }).catch(error => {
                console.error("Ошибка воспроизведения:", error);
            });
        }
    }

    function playCurrentTrack() {
        musicState.audioElement.play();
        setPlayingState(true);
    }

    function pauseCurrentTrack() {
        musicState.audioElement.pause();
        setPlayingState(false);
    }

    function setPlayingState(isPlaying) {
        musicState.isPlaying = isPlaying;
        UIElements.musicPlayBtn.classList.toggle('hidden', isPlaying);
        UIElements.musicPauseBtn.classList.toggle('hidden', !isPlaying);
        updateSongListUI();
    }

    function playNextTrack() {
        let nextIndex = musicState.currentTrackIndex + 1;
        if (nextIndex >= musicState.playlist.length) {
            nextIndex = 0; // Возвращаемся к началу плейлиста
        }
        playTrack(nextIndex);
        showMusicPlayer(); // Обновляем UI плеера
    }

    function updateMusicSeeker() {
        const progress = (musicState.audioElement.currentTime / musicState.audioElement.duration) * 100;
        UIElements.musicSeeker.value = progress || 0;
    }

    function seekMusic(value) {
        const seekTime = (value / 100) * musicState.audioElement.duration;
        musicState.audioElement.currentTime = seekTime;
    }

    function seekMusicOnClick(event) {
        const seeker = UIElements.musicSeeker;
        const clickPosition = (event.clientX - seeker.getBoundingClientRect().left) / seeker.offsetWidth;
        const seekTime = clickPosition * musicState.audioElement.duration;
        musicState.audioElement.currentTime = seekTime;
    }

    function updateSongListUI() {
        document.querySelectorAll('.song-item').forEach((item, index) => {
            item.classList.remove('playing');
            if (musicState.isPlaying && musicState.currentTrackIndex === index) {
                item.classList.add('playing');
            }
        });
    }

    // --- НОВЫЕ ФУНКЦИИ ДЛЯ ОКНА УРОВНЕЙ ---

    function formatLevelMoney(num) {
        if (num >= 1000000000) return (num / 1000000000).toFixed(1).replace('.0', '') + ' млрд';
        if (num >= 1000000) return (num / 1000000).toFixed(1).replace('.0', '') + ' млн';
        if (num >= 1000) return (num / 1000).toFixed(1).replace('.0', '') + ' тыс';
        return num;
    }

    function populateLevelsModal() {
        const grid = UIElements.levelsInfoGrid;
        grid.innerHTML = ''; // Очищаем

        config.levels.forEach((levelInfo) => {
            const level = levelInfo.level;
            const card = document.createElement('div');
            card.className = 'level-info-card';

            if (level === gameState.level) card.classList.add('current');

            if (level >= 21) {
                card.classList.add('clickable'); // Добавляем класс для стилизации
                card.innerHTML = `<h3>Уровень ${level}</h3><p class="level-req-hidden">Показать сумму</p>`;
                card.addEventListener('click', (e) => {
                    const p = card.querySelector('p');
                    if (p.classList.contains('level-req-hidden')) {
                        p.textContent = formatLevelMoney(levelInfo.xpRequired); // Показываем сумму без знака ₽
                        p.classList.remove('level-req-hidden');
                    } else {
                        p.textContent = 'Показать сумму';
                        p.classList.add('level-req-hidden');
                    }
                });
            } else {
                card.innerHTML = `<h3>Уровень ${level}</h3><p>${formatLevelMoney(levelInfo.xpRequired)} ₽</p>`;
            }
            grid.appendChild(card);
        });
    }

    function saveGame() {
        gameState.lastVisit = Date.now();
        localStorage.setItem('mandarinTycoonSave', JSON.stringify(gameState));
    }

    function loadGame(forceUpdate = false) {
        const savedGame = localStorage.getItem('mandarinTycoonSave');
        if (savedGame) {
            const loadedState = JSON.parse(savedGame);
            // Не перезаписываем всё состояние, если оно уже есть, а только обновляем
            gameState = { ...gameState, ...loadedState };
            if (loadedState.owned) gameState.owned = { ...gameState.owned, ...loadedState.owned };
            if (loadedState.selected) gameState.selected = { ...gameState.selected, ...loadedState.selected };
            if (!gameState.clickPower || gameState.clickPower < 10) gameState.clickPower = 10;
            const problematicHouseId = 'home2';
            const housePrice = 10000;
            if (gameState.owned.homes.includes(problematicHouseId) && !localStorage.getItem('houseRefunded')) {
                const houseIndex = gameState.owned.homes.indexOf(problematicHouseId);
                if (houseIndex > -1) {
                    gameState.owned.homes.splice(houseIndex, 1);
                    gameState.money += housePrice;
                    localStorage.setItem('houseRefunded', 'true');
                    alert(`Возвращено ${housePrice} ₽ за "Домик в деревне" для исправления ошибки. Пожалуйста, попробуйте купить его снова.`);
                }
            }
        }
        if (forceUpdate) {
            updateAllUI();
        }
    }

    init();
});
