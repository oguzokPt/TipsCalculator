let billAmount = document.querySelector('#billAmount');
let peopleAmount = document.querySelector('#peopleAmount'); 
let tipSelect = document.querySelector('#tipSelect');

let calculateButton = document.querySelector('#calculateButton');
let tipAmountResult = document.querySelector('#tipAmountResult');
let totalAmountResult = document.querySelector('#totalAmountResult');

let perPersonResult = document.querySelector('#perPersonResult'); 
let errorText = document.querySelector('#errorText');

// Нижеописанный скрипт начнет выполняться только тогда, когда пользователь нажмет кнопку
calculateButton.addEventListener('click', function() {
    
    // Берем строковые(!) данные которые ввел пользователь
    let textBill = billAmount.value;
    let textPeople = peopleAmount.value;
    let textTip = tipSelect.value;

    // Конвертируем строковые (текстовые) данные в числовые
    let numberBill = Number(textBill);
    let numberPeople = Number(textPeople);
    let percentTip = Number(textTip);

    
    // Проверка данных на ошибки
    // Пустые ли поля (null), меньше ли нуля сумма, или введены некорректные символы (NaN)
    if (textBill === '' || textPeople === '' || numberBill < 0 || numberPeople <= 0 || isNaN(numberBill) || isNaN(numberPeople)) {
        
        // Если ошибка есть - показываем блок с ошибкой 
        errorText.style.display = 'block';
        // и прерываем выполнение функции
        return; 
    }
    
    // Если ошибок нет, обязательно прячем текст ошибки
    errorText.style.display = 'none';
    

    // Вычисляем сумму чаевых. Для этого делим проценты на 100 (и получаем проценты в форме дроби)
    let fraction = percentTip / 100;
    
    // Умножаем сумму чека на полученную дробь
    let calculatedTip = numberBill * fraction;

    // Считаем итоговую сумму к оплате (чек + чаевые)
    let finalTotal = numberBill + calculatedTip;

    // Считаем сумму с каждого участника
    let perPerson = finalTotal / numberPeople;

    // Записываем рассчитанные числа обратно на страницу
    // toFixed(2) оставляет ровно 2 знака после запятой
    tipAmountResult.textContent = calculatedTip.toFixed(2);
    totalAmountResult.textContent = finalTotal.toFixed(2);
    perPersonResult.textContent = perPerson.toFixed(2);

});
