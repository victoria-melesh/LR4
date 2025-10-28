import { BankAccount } from './BankAccount.js';

export class SavingsAccount extends BankAccount {
    #interestRate; // новое поле
    
    constructor(balance = 0, accountNumber, isActive = true, interestRate = 0.03) {
        super(balance, accountNumber, isActive);
        this.#interestRate = interestRate;
    }
    
    // Геттер для нового поля
    get interestRate() {
        return this.#interestRate;
    }
    
    // Сеттер для нового поля
    set interestRate(value) {
        if (typeof value === 'number' && value >= 0 && value <= 1) {
            this.#interestRate = value;
        } else {
            console.error('Процентная ставка должна быть числом от 0 до 1');
        }
    }
    
    // Переопределяем метод show
    show() {
        console.log('=== Информация о сберегательном счете ===');
        console.log(`Номер счета: ${this.accountNumber}`);
        console.log(`Баланс: ${this.balance}`);
        console.log(`Активен: ${this.isActive}`);
        console.log(`Процентная ставка: ${(this.#interestRate * 100).toFixed(1)}%`);
        console.log('=========================================');
    }
    
    // Переопределяем метод delete
    delete() {
        console.log(`Сберегательный счет ${this.accountNumber} закрыт`);
        super.delete();
    }
    
    // Переопределяем метод copy
    copy() {
        const copyAccount = new SavingsAccount(
            this.balance,
            this.accountNumber + '_COPY',
            this.isActive,
            this.#interestRate
        );
        return copyAccount;
    }
    
    // Переопределяем статический метод clone
    static clone(originalAccount) {
        if (!(originalAccount instanceof SavingsAccount)) {
            throw new Error('Можно клонировать только объекты SavingsAccount');
        }
        return new SavingsAccount(
            originalAccount.balance,
            BankAccount.generateAccountNumber && BankAccount.generateAccountNumber(),
            originalAccount.isActive,
            originalAccount.interestRate
        );
    }
    
    // Новый метод для сберегательного счета
    calculateYearlyInterest() {
        return this.balance * this.#interestRate;
    }
}