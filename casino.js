document.addEventListener('DOMContentLoaded', () => {
    const UIElements = { // Объявляем элементы интерфейса казино
        casinoPlayerBalance: document.getElementById('casino-player-balance'),
        reels: [document.getElementById('reel1'), document.getElementById('reel2'), document.getElementById('reel3')],
        casinoWinDisplay: document.getElementById('casino-win-display'),
        casinoBetInput: document.getElementById('casino-bet-input'),
        casinoSpinBtn: document.getElementById('casino-spin-btn'),
        casinoWithdrawBtn: document.getElementById('casino-withdraw-btn'),
        casinoHomeBtn: document.getElementById('casino-home-btn'),
    };

    let currentGameState = {}; // Переменная для хранения актуального состояния игры

    // Функция для сохранения состояния игры в localStorage
    function saveGameState() {
        if (!currentGameState) return;
        localStorage.setItem('mandarinTycoonSave', JSON.stringify(currentGameState));
    }

    // Функция для загрузки состояния игры из localStorage
    function loadGameState() {
        const savedState = localStorage.getItem('mandarinTycoonSave');
        currentGameState = savedState ? JSON.parse(savedState) : { money: 0, casinoBalance: 0 };
    }

    // Обновленная функция сохранения, которая сначала читает, а потом пишет
    function updateAndSave(updateFunction) {
        loadGameState(); // Загружаем самое свежее состояние
        updateFunction(currentGameState);
        saveGameState(); // Сохраняем обновленное состояние
    }

    function formatNumber(num) {
        const number = Math.floor(num || 0);
        if (number >= 1000000000) {
            return (number / 1000000000).toFixed(2).replace(/\.00$/, '').replace(/\.([1-9])0$/, '.$1') + 'ккк';
        }
        if (number >= 1000000) {
            return (number / 1000000).toFixed(2).replace(/\.00$/, '').replace(/\.([1-9])0$/, '.$1') + 'кк';
        }
        if (number >= 1000) {
            return (number / 1000).toFixed(1).replace(/\.0$/, '') + 'к';
        }
        return number.toLocaleString('ru-RU');
    }

    function updateCasinoUI() {
        loadGameState(); // Всегда загружаем свежие данные перед обновлением
        // Баланс = основные деньги
        UIElements.casinoPlayerBalance.textContent = `${formatNumber(currentGameState.money)} ₽`;
        // Отдельно показываем накопленный в казино выигрыш
        UIElements.casinoWinDisplay.textContent = `Накоплено: ${formatNumber(currentGameState.casinoBalance || 0)} ₽`;
    }

    function spinReels() {
        const betAmount = parseInt(UIElements.casinoBetInput.value);

        if (isNaN(betAmount) || betAmount <= 0) {
            alert("Введите корректную ставку.");
            return;
        }
        
        loadGameState();
        if (currentGameState.money < betAmount) {
            alert("Недостаточно средств для такой ставки!");
            return;
        }

        // Списываем деньги и сразу сохраняем
        updateAndSave(currentState => {
            currentState.money -= betAmount;
        });

        updateCasinoUI();
        const symbols = ['🍒', '🍋', '🍊', '💎', '7️⃣'];
        const reelsResult = [];

        UIElements.casinoSpinBtn.disabled = true;
        UIElements.casinoWithdrawBtn.disabled = true;
        UIElements.casinoWinDisplay.textContent = '';

        // --- УЛУЧШЕННАЯ ЛОГИКА ШАНСОВ ---
        // 1. Определяем результат заранее
        const r1 = symbols[Math.floor(Math.random() * symbols.length)];
        let r2, r3;

        // Шанс 30% на совпадение второго барабана с первым
        if (Math.random() < 0.3) {
            r2 = r1;
            // Если второй совпал, даем 20% шанс на совпадение третьего (джекпот)
            if (Math.random() < 0.2) {
                r3 = r1;
            } else {
                r3 = symbols[Math.floor(Math.random() * symbols.length)];
            }
        } else {
            r2 = symbols[Math.floor(Math.random() * symbols.length)];
            r3 = symbols[Math.floor(Math.random() * symbols.length)];
        }
        reelsResult.push(r1, r2, r3);

        // --- НОВАЯ ПЛАВНАЯ АНИМАЦИЯ С ПООЧЕРЕДНОЙ ОСТАНОВКОЙ ---
        UIElements.reels.forEach((reel, i) => {
            const strip = document.createElement('div');
            strip.className = 'reel-strip';
            const stripLength = 20; // Количество символов в ленте

            // Заполняем ленту случайными символами
            for (let j = 0; j < stripLength; j++) {
                const symbolEl = document.createElement('div');
                symbolEl.className = 'reel-symbol';
                symbolEl.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                strip.appendChild(symbolEl);
            }

            // Последний символ в ленте - это наш результат
            strip.lastChild.textContent = reelsResult[i];

            reel.innerHTML = '';
            reel.appendChild(strip);

            // Запускаем анимацию прокрутки
            reel.style.transition = 'none';
            reel.style.transform = 'translateY(0)';
            
            // Небольшой трюк, чтобы браузер применил сброс стилей перед анимацией
            setTimeout(() => {
                const duration = 1.5 + i * 0.7; // Каждый следующий барабан крутится дольше
                reel.style.transition = `transform ${duration}s cubic-bezier(0.25, 0.1, 0.25, 1)`;
                const targetY = -(stripLength - 1) * 80; // 80px - высота одного символа. Это позиция последнего символа.
                reel.style.transform = `translateY(${targetY}px)`;
            }, 50);
        });

        // Рассчитываем выигрыш после завершения самой длинной анимации
        setTimeout(() => {
            calculateWinnings(reelsResult, betAmount);
        }, 3200); // Общее время анимации + запас
    }

    function calculateWinnings(reels, bet) {
        UIElements.casinoSpinBtn.disabled = false;
        UIElements.casinoWithdrawBtn.disabled = false;
        
        let win = 0;
        const [r1, r2, r3] = reels;
        let winMessage = 'Попробуйте еще раз!';

        if (r1 === r2 && r2 === r3) {
            switch (r1) {
                case '🍒': win = bet * 5; break;
                case '🍋': win = bet * 10; break;
                case '🍊': win = bet * 20; break;
                case '💎': win = bet * 50; break;
                case '7️⃣':
                    win = bet * 100;
                    winMessage = `ДЖЕКПОТ: ${formatNumber(win)} ₽!`;
                    break;
            }
        } else if (r1 === r2) {
            switch (r1) {
                case '🍒': win = bet * 2; break;
                case '🍋': win = bet * 3; break;
            }
        }

        if (win > 0) {
            updateAndSave(currentState => {
                if (!currentState.casinoBalance) {
                    currentState.casinoBalance = 0;
                }
                currentState.casinoBalance += win; // Начисляем выигрыш на баланс казино
            });
            if (!winMessage.includes('ДЖЕКПОТ')) {
                winMessage = `Выигрыш: ${formatNumber(win)} ₽!`;
            }
        }
        UIElements.casinoWinDisplay.textContent = winMessage;
        updateCasinoUI();
    }

    function withdrawFromCasino() {
        updateAndSave(currentState => {
            if (currentState.casinoBalance > 0) {
                currentState.money += currentState.casinoBalance;
                currentState.casinoBalance = 0;
            }
        });
        updateCasinoUI();
        alert("Выигрыш зачислен!");
    }

    if (UIElements.casinoSpinBtn) UIElements.casinoSpinBtn.addEventListener('click', spinReels);
    if (UIElements.casinoWithdrawBtn) UIElements.casinoWithdrawBtn.addEventListener('click', withdrawFromCasino);
    if (UIElements.casinoHomeBtn) UIElements.casinoHomeBtn.addEventListener('click', () => {
            window.close();
        });

    // При загрузке и при получении фокуса окном обновляем UI
    window.addEventListener('focus', updateCasinoUI);

    // ИЗМЕНЕНО: Устанавливаем начальные символы при загрузке
    const initialSymbols = ['🍒', '🍋', '🍊', '💎', '7️⃣'];
    UIElements.reels.forEach(reel => {
        const symbolEl = document.createElement('div');
        symbolEl.className = 'reel-symbol';
        symbolEl.textContent = initialSymbols[Math.floor(Math.random() * initialSymbols.length)];
        reel.appendChild(symbolEl);
    });

    updateCasinoUI();
});
