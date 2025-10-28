export class BankAccount {
    // Поля класса
    #balance; // условно-приватное поле
    #accountNumber;
    #isActive;
    generateAccountNumber() {
        return 'ACC' + Date.now() + Math.floor(Math.random() * 1000);
    }
    
    // Статическое поле для отслеживания счетов
    static #accounts = new Map();
    
    constructor(balance = 0, accountNumber = this.generateAccountNumber(), isActive = true) {
        this.#balance = balance;
        this.#accountNumber = accountNumber;
        this.#isActive = isActive;
        BankAccount.#accounts.set(accountNumber, this);
    }
    
    // Геттеры
    get balance() {
        return this.#balance;
    }
    
    get accountNumber() {
        return this.#accountNumber;
    }
    
    get isActive() {
        return this.#isActive;
    }
    
    // Сеттеры
    set balance(value) {
        if (typeof value === 'number' && value >= 0) {
            this.#balance = value;
        } else {
            console.error('Баланс должен быть неотрицательным числом');
        }
    }
    
    set accountNumber(value) {
        if (typeof value === 'string' && value.length > 0) {
            this.#accountNumber = value;
        } else {
            console.error('Номер счета должен быть непустой строкой');
        }
    }
    
    set isActive(value) {
        if (typeof value === 'boolean') {
            this.#isActive = value;
        } else {
            console.error('Статус активности должен быть boolean');
        }
    }
    
    // Публичные методы
    show() {
        console.log('=== Информация о банковском счете ===');
        console.log(`Номер счета: ${this.#accountNumber}`);
        console.log(`Баланс: ${this.#balance}`);
        console.log(`Активен: ${this.#isActive}`);
        console.log('=====================================');
    }
    
    delete() {
        BankAccount.#accounts.delete(this.#accountNumber);
        // Делаем объект недоступным
        Object.keys(this).forEach(key => {
            if (this[key] && typeof this[key].delete === 'function') {
                this[key].delete();
            }
        });
        console.log(`Счет ${this.#accountNumber} удален`);
    }
    
    copy() {
        return this;
    }
    
    // Условно-приватный метод
    #calculateInterest() {
        if (this.#isActive && this.#balance > 0) {
            const interest = this.#balance * 0.05; // 5% годовых
            console.log(`Начисленные проценты: ${interest}`);
            return interest;
        }
        return 0;
    }
    
    // Публичный метод, использующий приватный
    applyInterest() {
        const interest = this.#calculateInterest();
        this.#balance += interest;
        return interest;
    }
    
    // Статический метод
    static clone(originalAccount) {
        if (!(originalAccount instanceof BankAccount)) {
            throw new Error('Можно клонировать только объекты BankAccount');
        }
        return new BankAccount(
            originalAccount.balance,
            BankAccount.generateAccountNumber(),
            originalAccount.isActive
        );
    }
    
    // Приватный метод для генерации номера счета
  
}