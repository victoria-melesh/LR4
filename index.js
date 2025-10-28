import { SavingsAccount } from './SavingsAccount.js';

// Создаем массив из 2 экземпляров класса с разными значениями
const accounts = [
    new SavingsAccount(1000, 'SAV001', true, 0.04),
    new SavingsAccount(5000, 'SAV002', true, 0.05)
];

// Вызываем в обоих метод show
console.log('Демонстрация работы сберегательных счетов:');
accounts.forEach((account, index) => {
    console.log(`\nСчет #${index + 1}:`);
    account.show();
});

// Демонстрация дополнительных возможностей
console.log('\nДополнительные операции:');

// Расчет годовых процентов
accounts.forEach(account => {
    const yearlyInterest = account.calculateYearlyInterest();
    console.log(`Годовые проценты по счету ${account.accountNumber}: ${yearlyInterest.toFixed(2)}`);
});

// Демонстрация работы геттеров и сеттеров
console.log('\nРабота с геттерами и сеттерами:');
const firstAccount = accounts[0];
console.log(`Текущий баланс: ${firstAccount.balance}`);
firstAccount.balance = 1500; // Используем сеттер
console.log(`Новый баланс: ${firstAccount.balance}`);

console.log(`Текущая процентная ставка: ${(firstAccount.interestRate * 100).toFixed(1)}%`);
firstAccount.interestRate = 0.045; // Используем сеттер
console.log(`Новая процентная ставка: ${(firstAccount.interestRate * 100).toFixed(1)}%`);

// Демонстрация копирования
console.log('\nДемонстрация копирования:');
const copiedAccount = firstAccount.copy();
copiedAccount.show();

// Проверка, что это разные объекты
console.log('Оригинал и копия - один объект?', firstAccount === copiedAccount);