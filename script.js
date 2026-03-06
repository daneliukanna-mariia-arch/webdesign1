// Завдання 1: Подільність
function checkDivisibility() {
    const val = document.getElementById('numInput').value;
    const res = document.getElementById('resDiv');
    
    // Контроль введення
    if (!val || val <= 0) {
        res.innerHTML = "<span style='color:red;'>Введіть натуральне число!</span>";
        return;
    }

    const n = parseInt(val);
    let out = `Число ${n}:\n`;
    
    const tests = [
        { d: 2, rule: "закінчується парною цифрою" },
        { d: 3, rule: "сума цифр ділиться на 3" },
        { d: 5, rule: "закінчується на 0 або 5" },
        { d: 9, rule: "сума цифр ділиться на 9" },
        { d: 10, rule: "закінчується на 0" }
    ];

    tests.forEach(t => {
        const isDiv = n % t.d === 0;
        out += `${isDiv ? 'так' : 'ні'} на ${t.d}: ${isDiv ? 'Ділиться' : 'Не ділиться'} (${t.rule})\n`;
    });

    res.innerText = out;
}

// Завдання 2: Гривні
function formatHryvnia() {
    const val = document.getElementById('moneyInput').value;
    const res = document.getElementById('resMoney');
    const n = parseInt(val);

    if (isNaN(n) || n < 0) {
        res.innerHTML = "<span style='color:red;'>Введіть невід’ємне число!</span>";
        return;
    }

    let word = "";
    const lastDigit = n % 10;
    const lastTwo = n % 100;

    if (lastTwo >= 11 && lastTwo <= 14) {
        word = "гривень";
    } else if (lastDigit === 1) {
        word = "гривня";
    } else if (lastDigit >= 2 && lastDigit <= 4) {
        word = "гривні";
    } else {
        word = "гривень";
    }

    res.innerText = `${n} ${word}`;
}

// Завдання 3: Символи
function countText() {
    const text = document.getElementById('textInput').value;
    document.getElementById('resText').innerText = `Кількість символів: ${text.length}`;
}
