document.addEventListener('DOMContentLoaded', () => {
    // === КОНФИГУРАЦИЯ ИГРЫ ===
    const config = {
        symbols: [
            // ИЗМЕНЕНО: Создаем "ленту" с разной частотой выпадения символов
            'mandarinslot.png', 'mandarinslot.png', 'mandarinslot.png', 'mandarinslot.png',
            'napitokslot.png', 'napitokslot.png', 'napitokslot.png',
            'korobslot.png', 'korobslot.png', 'korobslot.png',
            'keyslot.png', 'keyslot.png',
            'kolco.png', 'keyslot.png',
            'chasslot.png',
            'pachkaslot.png',
            'goldslot.png',
            'koronaslot.png', 'koronaslot.png',
            'x2slot.png', 'x2slot.png', 'x5slot.png', 'x10slot.png' // x2 встречается чаще
        ],
        winRequirement: 8, // Нужно 8+ одинаковых символов для выигрыша
        // ИЗМЕНЕНО: Новая система выплат. Теперь это объект с множителями для разного количества символов.
        // ИЗМЕНЕНО: Добавлены выплаты за 4 символа для более частых выигрышей.
        payouts: {
            // [4 символа, 5, 6, 7, 8, 9, 10+]
            'mandarinslot.png': [0.2, 0.5, 1, 1.5, 2, 3, 5],
            'napitokslot.png':  [0.3, 0.7, 1.2, 1.8, 3, 4, 6],
            'korobslot.png':    [0.4, 1, 1.5, 2, 4, 5, 8],
            'keyslot.png':      [0.5, 1.2, 1.8, 2.5, 5, 7, 10],
            'kolco.png':        [0.6, 1.5, 2, 3, 6, 9, 15],
            'chasslot.png':     [0.8, 2, 3, 4, 8, 12, 20],
            'pachkaslot.png':   [1.0, 2.5, 4, 6, 10, 15, 30],
            'goldslot.png':     [1.5, 3, 5, 8, 15, 25, 50],
        },
        minWinRequirement: 4, // ИЗМЕНЕНО: Минимальное количество символов для выигрыша теперь 4
        scatterSymbol: 'koronaslot.png',
        scatterRequirement: 3, // 3+ скаттера для фриспинов
        freespinsAward: 10, // Дается 10 фриспинов
        multipliers: ['x2slot.png', 'x5slot.png', 'x10slot.png'],
        freespinBetAmount: 10000, // ИЗМЕНЕНО: Ставка для бесплатных вращений
        freespinsBuyPrice: 10000,
        gridSize: 16 // 4x4
    };

    // === ЭЛЕМЕНТЫ ИНТЕРФЕЙСА ===
    const UIElements = {
        slotGrid: document.getElementById('slot-grid'),
        slotBalance: document.getElementById('slot-balance'),
        totalMoney: document.getElementById('total-money'),
        freespinsCount: document.getElementById('freespins-count'),
        betInput: document.getElementById('bet-input'),
        spinButton: document.getElementById('spin-button'),
        depositBtn: document.getElementById('deposit-btn'),
        withdrawBtn: document.getElementById('withdraw-btn'),
        transferAmountInput: document.getElementById('transfer-amount'),
        winPopup: document.getElementById('win-popup'),
        winAmount: document.getElementById('win-amount'),
        lastWinAmount: document.getElementById('last-win-amount'), // Добавлен новый элемент
        slotExitBtn: document.getElementById('slot-exit-btn'), // Кнопка выхода
    };

    // === СОСТОЯНИЕ ИГРЫ ===
    let gameState = {
        money: 0,
        casinoBalance: 0, // Это баланс именно слота
        freespins: 0,
        lastWin: 0, // Добавлено поле для последнего выигрыша
    };
    let mainGameState = {}; // Состояние основной игры из localStorage
    let isSpinning = false;

    // === ФУНКЦИИ ===

    /**
     * Форматирование чисел для удобного отображения
     */
    function formatNumber(num) {
        return Math.floor(num).toLocaleString('ru-RU') + ' ₽';
    }

    /**
     * Загрузка состояния из localStorage
     */
    function loadState() {
        const savedState = localStorage.getItem('mandarinTycoonSave');
        if (savedState) {
            mainGameState = JSON.parse(savedState);
            // Инициализируем баланс слота из сохраненных данных, если есть
            gameState.casinoBalance = mainGameState.slotBalance || 0;
            gameState.freespins = mainGameState.slotFreespins || 0;
            gameState.lastWin = mainGameState.slotLastWin || 0;
        }
        updateUI();
    }

    /**
     * Сохранение состояния в localStorage
     */
    function saveState() {
        mainGameState.slotBalance = gameState.casinoBalance;
        mainGameState.slotFreespins = gameState.freespins;
        mainGameState.slotLastWin = gameState.lastWin;
        localStorage.setItem('mandarinTycoonSave', JSON.stringify(mainGameState));
    }

    /**
     * Обновление всех элементов интерфейса
     */
    function updateUI() {
        UIElements.slotBalance.textContent = formatNumber(gameState.casinoBalance);
        UIElements.totalMoney.textContent = formatNumber(mainGameState.money || 0);
        UIElements.freespinsCount.textContent = gameState.freespins;
        UIElements.lastWinAmount.textContent = formatNumber(gameState.lastWin);
    }

    /**
     * Пополнение баланса слота из основного баланса
     */
    function deposit() {
        const amount = parseInt(UIElements.transferAmountInput.value);
        if (isNaN(amount) || amount <= 0) {
            alert('Введите корректную сумму.');
            return;
        }
        if ((mainGameState.money || 0) < amount) {
            alert('Недостаточно средств на основном балансе.');
            return;
        }
        mainGameState.money -= amount;
        gameState.casinoBalance += amount;
        UIElements.transferAmountInput.value = '';
        saveState();
        updateUI();
    }

    /**
     * Вывод средств с баланса слота на основной
     */
    function withdraw() {
        const amount = parseInt(UIElements.transferAmountInput.value);
        if (isNaN(amount) || amount <= 0) {
            alert('Введите корректную сумму.');
            return;
        }
        if (gameState.casinoBalance < amount) {
            alert('Недостаточно средств на балансе слота.');
            return;
        }
        gameState.casinoBalance -= amount;
        mainGameState.money += amount;
        UIElements.transferAmountInput.value = '';
        saveState();
        updateUI();
    }

    /**
     * Основная функция вращения барабанов
     */
    function spin() {
        if (isSpinning) return;

        let betAmount;

        // Проверяем, фриспин ли это
        if (gameState.freespins > 0) {
            gameState.freespins--;
            betAmount = config.freespinBetAmount; // Используем фиксированную ставку для фриспина
        } else {
            betAmount = parseInt(UIElements.betInput.value);
            if (isNaN(betAmount) || betAmount <= 0) {
                alert('Некорректная ставка!');
                return;
            }
            if (gameState.casinoBalance < betAmount) {
                alert('Недостаточно средств для ставки!');
                return;
            }
            gameState.casinoBalance -= betAmount;
        }

        isSpinning = true;
        UIElements.spinButton.disabled = true;
        UIElements.slotGrid.classList.remove('dimmed');
        gameState.lastWin = 0; // Сбрасываем последний выигрыш перед новым спином
        updateUI();

        // --- НОВАЯ ПЛАВНАЯ АНИМАЦИЯ ВРАЩЕНИЯ ---
        UIElements.slotGrid.innerHTML = '';
        const finalItems = []; // Массив для хранения финальных элементов для расчета

        for (let i = 0; i < 4; i++) { // 4 колонки
            const column = document.createElement('div');
            column.className = 'slot-column';

            const strip = document.createElement('div');
            strip.className = 'symbol-strip';

            const stripLength = 20; // Длина ленты символов

            // Заполняем ленту символами
            for (let j = 0; j < stripLength; j++) {
                const item = document.createElement('div');
                item.className = 'slot-item';
                const img = document.createElement('img');
                const randomSymbol = config.symbols[Math.floor(Math.random() * config.symbols.length)];
                img.src = `gameimages/${randomSymbol}`;
                if (!config.multipliers.includes(randomSymbol)) {
                    img.classList.add('enlarged-icon');
                }
                item.appendChild(img);
                strip.appendChild(item);

                // Последние 4 символа в ленте - это наш результат
                if (j >= stripLength - 4) {
                    finalItems.push(item);
                }
            }
            column.appendChild(strip);
            UIElements.slotGrid.appendChild(column);

            // Запускаем анимацию
            setTimeout(() => {
                const duration = 1.5 + i * 0.4; // Каждая колонка крутится чуть дольше
                strip.style.transition = `transform ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1)`;
                strip.style.transform = `translateY(calc(-100% + ${strip.firstChild.offsetHeight * 4}px + 30px))`;
            }, 50);
        }

        // Расчет выигрыша после завершения самой длинной анимации
        setTimeout(() => {
            calculateWinnings(finalItems, betAmount);
            isSpinning = false;
            UIElements.spinButton.disabled = false;
            saveState();
        }, 3000); // Общее время анимации + запас
    }

    /**
     * Расчет выигрыша после спина
     */
    function calculateWinnings(items, bet) {
        const finalSymbols = items.map(item => item.querySelector('img').src.split('/').pop());
        const symbolCounts = {};
        let totalWin = 0;
        let totalMultiplier = 1;

        // Считаем количество каждого символа
        finalSymbols.forEach(symbol => {
            symbolCounts[symbol] = (symbolCounts[symbol] || 0) + 1;
        });

        // Проверяем на выигрышные комбинации
        for (const symbol in symbolCounts) {
            const count = symbolCounts[symbol];
            if (config.payouts[symbol] && count >= config.minWinRequirement) {
                // ИЗМЕНЕНО: Получаем правильный множитель в зависимости от количества
                const payoutLevels = config.payouts[symbol];
                // Индекс для множителя (count - minWinRequirement), но не больше, чем длина массива выплат
                const payoutIndex = Math.min(count - config.minWinRequirement, payoutLevels.length - 1);
                totalWin += bet * payoutLevels[payoutIndex];
                // Подсвечиваем выигрышные символы
                items.forEach((item, index) => {
                    if (finalSymbols[index] === symbol) {
                        item.classList.add('win');
                    }
                });
            }
        }

        // Если есть базовый выигрыш, ищем и применяем множители
        // ИЗМЕНЕНО: Новая логика активации множителей
        if (totalWin > 0) {
            config.multipliers.forEach(multiplierSymbol => {
                const multiplierCount = symbolCounts[multiplierSymbol] || 0;
                if (multiplierCount >= 3) { // Требуется 3+ одинаковых множителя
                    const multiplierValue = parseInt(multiplierSymbol.replace('x', '').replace('slot.png', ''));
                    totalMultiplier *= multiplierValue;

                    // Подсвечиваем эти множители
                    items.forEach((item, index) => {
                        if (finalSymbols[index] === multiplierSymbol) {
                            item.classList.add('win');
                        }
                    });
                }
            });
        }

        // Применяем множитель
        totalWin *= totalMultiplier;

        // Проверяем на скаттеры (фриспины)
        const scatterCount = symbolCounts[config.scatterSymbol] || 0;
        if (scatterCount >= config.scatterRequirement) {
            // Добавляем шанс на выпадение, чтобы фриспины не были гарантированными
            if (Math.random() < 0.5) { // 50% шанс на фриспины при 3+ скаттерах
                gameState.freespins += config.freespinsAward;
                // Подсвечиваем скаттеры
                items.forEach((item, index) => {
                    if (finalSymbols[index] === config.scatterSymbol) item.classList.add('win');
                });
            }
        }

        // Если есть денежный выигрыш или выпали скаттеры, обрабатываем результат
        if (totalWin > 0 || (symbolCounts[config.scatterSymbol] >= config.scatterRequirement)) {
            UIElements.slotGrid.classList.add('dimmed');
        }

        if (totalWin > 0) { // Если есть именно денежный выигрыш
            gameState.casinoBalance += totalWin;
            gameState.lastWin = totalWin; // Сохраняем сумму выигрыша
            updateUI(); // ИЗМЕНЕНО: Немедленно обновляем UI, чтобы показать выигрыш
            showWinPopup(totalWin);
        }

        // updateUI(); // Этот вызов здесь больше не нужен, так как он есть выше
    }

    /**
     * Показывает всплывающее окно с суммой выигрыша
     */
    function showWinPopup(amount) {
        UIElements.winAmount.textContent = `+${formatNumber(amount)}`;
        UIElements.winPopup.classList.remove('hidden');
        setTimeout(() => {
            UIElements.winPopup.classList.add('hidden');
        }, 2000); // Окно исчезает через 2 секунды
    }

    /**
     * Инициализация игры
     */
    function init() {
        // ИЗМЕНЕНО: Заполняем сетку колонками, как в основной анимации
        UIElements.slotGrid.innerHTML = '';
        for (let i = 0; i < 4; i++) { // 4 колонки
            const column = document.createElement('div');
            column.className = 'slot-column';
            // В каждую колонку добавляем 4 видимых элемента
            for (let j = 0; j < 4; j++) {
                const item = document.createElement('div');
                item.className = 'slot-item';
                const img = document.createElement('img');
                const randomSymbol = config.symbols[Math.floor(Math.random() * config.symbols.length)];
                img.src = `gameimages/${randomSymbol}`;
                if (!config.multipliers.includes(randomSymbol)) {
                    img.classList.add('enlarged-icon');
                }
                item.appendChild(img);
                column.appendChild(item);
            }
            UIElements.slotGrid.appendChild(column);
        }

        loadState();

        // Навешиваем обработчики
        UIElements.spinButton.addEventListener('click', spin);
        UIElements.depositBtn.addEventListener('click', deposit);
        UIElements.withdrawBtn.addEventListener('click', withdraw);
        UIElements.slotExitBtn.addEventListener('click', () => window.close());

        // Обновляем UI при фокусе на окне (для синхронизации с основной игрой)
        window.addEventListener('focus', loadState);
    }

    // Запускаем игру
    init();
});