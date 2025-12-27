// Expense Tracker with Sarcastic Comments
class ExpenseTracker {
    constructor() {
        this.expenses = this.loadExpenses();
        this.monthlyBudget = this.loadBudget();
        this.init();
    }

    init() {
        this.renderExpenses();
        this.updateSummary();
        this.setupEventListeners();
        
        if (this.monthlyBudget > 0) {
            document.getElementById('monthlyBudget').value = this.monthlyBudget;
        }
    }

    setupEventListeners() {
        document.getElementById('expenseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addExpense();
        });

        document.getElementById('setBudgetBtn').addEventListener('click', () => {
            this.setBudget();
        });
    }

    getSarcasticComment(expense) {
        const comments = {
            food: [
                "Another coffee? You're rich now?",
                "Eating out again? Your wallet is crying.",
                "That's a lot of money for something you'll digest in 2 hours.",
                "Food expenses: The reason you can't afford that vacation.",
                "At least you're feeding yourself. Priorities, I guess?",
                "That avocado toast cost more than your retirement plan.",
                "Eating out: Because cooking is too much work AND too cheap.",
                "Another meal you could've made at home for $2.",
                "Food delivery: Paying extra to be lazy. Worth it?",
                "Your stomach is happy, but your bank account is in therapy.",
                "That's a lot of money for something that becomes poop.",
                "Restaurant food: Because your kitchen is just for decoration.",
                "Another expense that literally goes down the drain.",
                "Food: The only expense that disappears twice (wallet + toilet).",
                "You spent HOW much on food? Your ancestors are disappointed.",
                "Eating out again? Your savings account just unfriended you.",
                "That meal cost more than your hourly wage. Math is hard.",
                "Food expenses: Making 'broke' a lifestyle choice since forever."
            ],
            rent: [
                "Rent paid. Congrats on survival.",
                "Another month, another chunk of your soul.",
                "Rent: The subscription to existing.",
                "At least you have a roof. That's something, right?",
                "Rent paid. Your landlord thanks you for their vacation fund.",
                "Rent: Paying someone else's mortgage while you can't afford your own.",
                "Another month of paying for a box you can barely afford.",
                "Rent paid. Your landlord's yacht fund appreciates your contribution.",
                "Rent: The reason you're 30 and still can't afford a house.",
                "Congratulations! You've successfully paid to exist for another month.",
                "Rent: Making homelessness look expensive since forever.",
                "Your rent is more than some people's salaries. Fun times!",
                "Rent paid. Your landlord's children thank you for their college fund.",
                "Another month of your paycheck going straight to someone else.",
                "Rent: The subscription service you can't cancel.",
                "Paying rent is like paying for a gym membership you never use. Wait, that's different.",
                "Rent: Where 50% of your income goes to die.",
                "Your rent costs more than a car payment. But at least you have... a roof?"
            ],
            shopping: [
                "Impulse buy? Never heard of it.",
                "Do you really need that? (Spoiler: No.)",
                "Shopping therapy is real, but so is being broke.",
                "Another thing you'll use once and forget about.",
                "Your future self is going to hate present you.",
                "That thing you 'needed' will be in a drawer by next week.",
                "Shopping: The art of convincing yourself you need things you don't.",
                "Another purchase that seemed like a good idea at the time.",
                "Your credit card is judging you harder than your ex.",
                "Shopping therapy: Because actual therapy costs more.",
                "That purchase will bring you joy for approximately 2.3 days.",
                "Another item to add to your collection of 'things you don't use'.",
                "Shopping: Making 'I'll use it someday' a valid excuse.",
                "Your bank account called. It wants a divorce.",
                "That thing you bought? It's already on sale somewhere else.",
                "Shopping: The only addiction where people encourage you.",
                "Another expense that future you will question your life choices over.",
                "You spent money on WHAT? Your savings account is filing a complaint.",
                "Shopping: Because happiness is just one purchase away (it's not).",
                "That item will be in your 'maybe I'll use this' pile by Friday."
            ],
            entertainment: [
                "Entertainment: Because bills are too boring.",
                "You paid for fun? How novel.",
                "At least you're having fun while going broke.",
                "Entertainment expenses: The reason you're eating ramen.",
                "Money well spent on temporary happiness!",
                "Entertainment: Paying to forget you're broke for a few hours.",
                "That subscription you'll forget to cancel? Classic move.",
                "Entertainment: The only expense that makes being poor fun.",
                "You paid for entertainment? Your bills are entertained by your priorities.",
                "Another expense that brings joy but not financial stability.",
                "Entertainment: Making memories (and debt) since forever.",
                "That fun cost more than your emergency fund. Priorities!",
                "Entertainment expenses: The reason your future is uncertain.",
                "You spent money on fun? Your retirement fund is laughing.",
                "Entertainment: Because being responsible is overrated.",
                "Another expense that makes you happy now but broke later.",
                "Entertainment: The category for 'I deserve this' purchases.",
                "That entertainment cost more than therapy. At least it's cheaper?",
                "Entertainment: Making 'YOLO' a financial strategy."
            ],
            transport: [
                "Transportation: Paying to move your broke self around.",
                "Gas prices: Making walking look attractive since forever.",
                "Another Uber? Your bank account is judging you.",
                "Transport costs: The tax on not being able to teleport.",
                "At least you're getting somewhere. Literally.",
                "Transportation: Paying money to spend money somewhere else.",
                "Gas prices: Making your car a luxury item.",
                "Another Uber ride? Your wallet is walking home.",
                "Transport: The reason you can't afford to go anywhere.",
                "You paid HOW much to get somewhere? Walking is free, just saying.",
                "Transportation costs: Making staying home look smart.",
                "Another expense to move your body from point A to point B.",
                "Transport: Paying for the privilege of existing in different locations.",
                "Gas prices: Making your car a money-eating machine.",
                "Transportation: The expense that makes everything else more expensive.",
                "You spent money to go somewhere to spend more money. Genius.",
                "Transport costs: Making teleportation look like a good investment.",
                "Another ride that cost more than the thing you went to buy.",
                "Transportation: Because your legs are apparently broken (they're not)."
            ],
            other: [
                "Miscellaneous expenses: The category for 'I don't know where my money went'.",
                "Other? How mysterious. And expensive.",
                "Another random expense. Your budget never saw it coming.",
                "Miscellaneous: Where money goes to disappear.",
                "Other expenses: The black hole of budgeting.",
                "Miscellaneous: The category for expenses you're too embarrassed to name.",
                "Other expenses: Where money goes to die anonymously.",
                "Miscellaneous: The 'I have no idea what this is' category.",
                "Another expense that defies categorization. And logic.",
                "Other: The category for 'I'll remember what this was for' (you won't).",
                "Miscellaneous expenses: Making budgeting a guessing game.",
                "Other? That's not a category, that's a cry for help.",
                "Miscellaneous: Where your money goes to hide from you.",
                "Another expense that makes your budget question reality.",
                "Other expenses: The reason your bank statement looks like a mystery novel.",
                "Miscellaneous: The category for 'I'll figure it out later' (you won't).",
                "Other? Your budget is filing a missing money report.",
                "Miscellaneous expenses: Making 'where did my money go?' a lifestyle."
            ]
        };

        const categoryComments = comments[expense.category] || comments.other;
        const randomComment = categoryComments[Math.floor(Math.random() * categoryComments.length)];
        
        // Special comments for high amounts
        if (expense.amount > 100) {
            const highAmountComments = [
                "Wow, that's a big one. Your wallet felt that.",
                "Spending big today, are we?",
                "That's a lot of zeros. Hope it was worth it!",
                "Big spender alert! 🚨",
                "Your budget just called. It's not happy.",
                "That's a LOT of money. Your savings account is having an existential crisis.",
                "Big purchase alert! Your future self is already crying.",
                "That expense cost more than your entire food budget. Priorities!",
                "Spending big? Your bank account is filing for bankruptcy protection.",
                "That's a significant chunk of change. Your retirement fund is concerned.",
                "Big spender! Your emergency fund just went into hiding.",
                "That purchase is bigger than your last three paychecks combined. Math!",
                "Spending that much? Your financial advisor (if you had one) is disappointed.",
                "That's a lot of money for one thing. Your wallet is filing a complaint.",
                "Big expense alert! Your credit score is watching and judging.",
                "That cost more than your car. Wait, you don't have a car because of expenses like this.",
                "Spending big today? Your future vacation fund just left the building.",
                "That's a massive expense. Your bank account is sending thoughts and prayers."
            ];
            return highAmountComments[Math.floor(Math.random() * highAmountComments.length)];
        }

        // Special comments for very small amounts (under $5)
        if (expense.amount < 5) {
            const smallAmountComments = [
                "That's a small expense. Your wallet barely noticed.",
                "Tiny purchase, but it all adds up! (Spoiler: It really does.)",
                "Small expense, big shame. Every dollar counts!",
                "That's pocket change! But your pockets are getting lighter.",
                "Small purchase, but your budget is still judging you.",
                "Tiny expense, but your savings account is still disappointed.",
                "That's small, but so is your bank account. Coincidence?",
                "Little expense, but it's the little things that add up to being broke."
            ];
            // Mix small amount comments with regular ones occasionally
            if (Math.random() < 0.3) {
                return smallAmountComments[Math.floor(Math.random() * smallAmountComments.length)];
            }
        }

        return randomComment;
    }

    addExpense() {
        const name = document.getElementById('expenseName').value.trim();
        const amount = parseFloat(document.getElementById('expenseAmount').value);
        const category = document.getElementById('expenseCategory').value;

        if (!name || amount <= 0) {
            alert('Please enter a valid expense name and amount!');
            return;
        }

        const expense = {
            id: Date.now(),
            name: name,
            amount: amount,
            category: category,
            date: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }),
            comment: this.getSarcasticComment({ category, amount })
        };

        this.expenses.push(expense);
        this.saveExpenses();
        this.renderExpenses();
        this.updateSummary();
        
        // Reset form
        document.getElementById('expenseForm').reset();
    }

    deleteExpense(id) {
        this.expenses = this.expenses.filter(expense => expense.id !== id);
        this.saveExpenses();
        this.renderExpenses();
        this.updateSummary();
    }

    setBudget() {
        const budget = parseFloat(document.getElementById('monthlyBudget').value);
        if (budget >= 0) {
            this.monthlyBudget = budget;
            localStorage.setItem('monthlyBudget', budget.toString());
            this.updateSummary();
            alert('Budget updated!');
        } else {
            alert('Please enter a valid budget amount!');
        }
    }

    updateSummary() {
        const totalSpent = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const remaining = this.monthlyBudget - totalSpent;

        document.getElementById('totalSpent').textContent = `$${totalSpent.toFixed(2)}`;
        
        const remainingEl = document.getElementById('remaining');
        remainingEl.textContent = `$${remaining.toFixed(2)}`;
        
        if (remaining < 0) {
            remainingEl.style.color = '#e74c3c';
        } else if (remaining < this.monthlyBudget * 0.2) {
            remainingEl.style.color = '#f39c12';
        } else {
            remainingEl.style.color = '#27ae60';
        }
    }

    renderExpenses() {
        const expensesList = document.getElementById('expensesList');
        
        if (this.expenses.length === 0) {
            expensesList.innerHTML = '<p class="empty-state">No expenses yet. Add one to get started (and shamed)!</p>';
            return;
        }

        expensesList.innerHTML = this.expenses
            .slice()
            .reverse()
            .map(expense => `
                <div class="expense-item">
                    <div class="expense-info">
                        <div class="expense-name">${this.escapeHtml(expense.name)}</div>
                        <span class="expense-category">${expense.category}</span>
                        <div class="expense-date">${expense.date}</div>
                    </div>
                    <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
                    <div class="expense-comment">${this.escapeHtml(expense.comment)}</div>
                    <button class="delete-btn" onclick="tracker.deleteExpense(${expense.id})">Delete</button>
                </div>
            `)
            .join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveExpenses() {
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
    }

    loadExpenses() {
        const saved = localStorage.getItem('expenses');
        return saved ? JSON.parse(saved) : [];
    }

    loadBudget() {
        const saved = localStorage.getItem('monthlyBudget');
        return saved ? parseFloat(saved) : 0;
    }
}

// Initialize the tracker
const tracker = new ExpenseTracker();
