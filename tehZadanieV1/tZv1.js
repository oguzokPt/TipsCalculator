let billAmount = document.querySelector('#billAmount');
let tipSelect = document.querySelector('#tipSelect');
let calculateButton = document.querySelector('#calculateButton');
let tipAmountResult = document.querySelector('#tipAmountResult');
let totalAmountResult = document.querySelector('#totalAmountResult');

// Нижеописанный скрипт начнет выполняться только тогда, когда пользователь нажмет кнопку
calculateButton.addEventListener('click', function() {
    
    // Берем строковые(!) данные которые ввел пользователь
    let textBill = billAmount.value;
    let textTip = tipSelect.value;

    // Конвертируем строковые (текстовые) данные в числовые
    let numberBill = Number(textBill);
    let percentTip = Number(textTip);

    // Вычисляем сумму чаевых. Для этого делим проценты на 100 (чтобы из 10% получить 0.10)
    let fraction = percentTip / 100;
    
    // теперь умножаем сумму чека на полученную дробь
    let calculatedTip = numberBill * fraction;

    // Считаем итоговую сумму к оплате (чек + чаевые)
    let finalTotal = numberBill + calculatedTip;

    // Записываем рассчитанные числа обратно на страницу, чтобы их увидел пользователь
    tipAmountResult.textContent = calculatedTip;
    totalAmountResult.textContent = finalTotal;

});