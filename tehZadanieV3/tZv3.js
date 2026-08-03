let billAmount = document.querySelector('#billAmount');
let peopleAmount = document.querySelector('#peopleAmount');
let tipSelect = document.querySelector('#tipSelect');

let tipAmountResult = document.querySelector('#tipAmountResult');
let totalAmountResult = document.querySelector('#totalAmountResult');
let perPersonResult = document.querySelector('#perPersonResult');
let errorText = document.querySelector('#errorText'); 

// Создаем отдельную функцию, которая хранит всю нашу логику расчетов
let calculateTips = function() {
    
    let textBill = billAmount.value;
    let textPeople = peopleAmount.value;
    let textTip = tipSelect.value;

    let numberBill = Number(textBill);
    let numberPeople = Number(textPeople);
    let percentTip = Number(textTip);

    // Проверка данных на ошибки
    if (textBill === '' || textPeople === '' || numberBill < 0 || numberPeople <= 0 || isNaN(numberBill) || isNaN(numberPeople)) {
        
        errorText.style.display = 'block';
        
        // При ошибке обнуляем результаты, чтобы пользователь не видел старые цифры
        tipAmountResult.textContent = '0.00';
        totalAmountResult.textContent = '0.00';
        perPersonResult.textContent = '0.00';
        
        return; 
    }
    
    // Прячем текст с ошибкой если ошибок нету
    errorText.style.display = 'none';

    // Выполняем математику
    let fraction = percentTip / 100;
    let calculatedTip = numberBill * fraction;
    let finalTotal = numberBill + calculatedTip;
    let perPerson = finalTotal / numberPeople;

    // Выводим результат
    tipAmountResult.textContent = calculatedTip.toFixed(2);
    totalAmountResult.textContent = finalTotal.toFixed(2);
    perPersonResult.textContent = perPerson.toFixed(2);
};


// Так как это реактивная модель, то заместо постоянного нажатия на кнопку, мы заставляем поля "слушать" изменения. 
// 'input' срабатывает при каждом нажатии клавиши внутри поля.
// 'change' срабатывает при выборе нового пункта в выпадающем списке.

billAmount.addEventListener('input', calculateTips);
peopleAmount.addEventListener('input', calculateTips);
tipSelect.addEventListener('change', calculateTips);
