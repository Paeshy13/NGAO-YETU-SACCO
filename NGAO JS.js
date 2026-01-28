document.addEventListener('DOMContentLoaded', () => {
    const loginPage = document.getElementById('login-page');
    const detailsPage = document.getElementById('details-page');
    const dashboard = document.getElementById('dashboard');
    const userDetailsDiv = document.getElementById('user-details');
    const qbalanceSpan = document.getElementById('balance');
    const loansTotalSpan = document.getElementById('loans-total');
    const depositHistoryUl = document.getElementById('deposit-history');

    // Hardcoded credentials for simplicity (in real app, use server-side auth)
    const correctUsername = 'user';
    const correctPassword = 'pass';

    // Check if user is logged in
    if (localStorage.getItem('loggedIn') === 'true') {
        showDashboard();
    }

    // Login form
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === correctUsername && password === correctPassword) {
            localStorage.setItem('loggedIn', 'true');
            if (localStorage.getItem('userDetails')) {
                showDashboard();
            } else {
                loginPage.style.display = 'none';
                detailsPage.style.display = 'block';
            }
        } else {
            alert('Invalid username or password');
        }
    });

    // Details form
    document.getElementById('details-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fullName = document.getElementById('full-name').value;
        const idNumber = document.getElementById('id-number').value;
        const kraPin = document.getElementById('kra-pin').value;
        const accountNumber = document.getElementById('account-number').value;

        const userDetails = { fullName, idNumber, kraPin, accountNumber };
        localStorage.setItem('userDetails', JSON.stringify(userDetails));

        // Initialize balance, deposits, loans if not exist
        if (!localStorage.getItem('balance')) localStorage.setItem('balance', '0');
        if (!localStorage.getItem('deposits')) localStorage.setItem('deposits', JSON.stringify([]));
        if (!localStorage.getItem('loansTotal')) localStorage.setItem('loansTotal', '0');

        detailsPage.style.display = 'none';
        showDashboard();
    });

    // Deposit form
    document.getElementById('deposit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseFloat(document.getElementById('deposit-amount').value);
        if (amount > 0) {
            let balance = parseFloat(localStorage.getItem('balance'));
            balance += amount;
            localStorage.setItem('balance', balance.toString());

            let deposits = JSON.parse(localStorage.getItem('deposits'));
            deposits.push({ amount, date: new Date().toISOString() });
            localStorage.setItem('deposits', JSON.stringify(deposits));

            updateDashboard();
            document.getElementById('deposit-amount').value = '';
        } else {
            alert('Invalid amount');
        }
    });

    // Withdraw form
    document.getElementById('withdraw-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = parseFloat(document.getElementById('withdraw-amount').value);
        let balance = parseFloat(localStorage.getItem('balance'));
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            localStorage.setItem('balance', balance.toString());
            updateDashboard();
            document.getElementById('withdraw-amount').value = '';
        } else {
            alert('Invalid amount or insufficient balance');
        }
    });

    // Logout
    document.getElementById('logout').addEventListener('click', () => {
        localStorage.setItem('loggedIn', 'false');
        dashboard.style.display = 'none';
        loginPage.style.display = 'block';
    });

    function showDashboard() {
        loginPage.style.display = 'none';
        dashboard.style.display = 'block';
        updateDashboard();
    }

    function updateDashboard() {
        const userDetails = JSON.parse(localStorage.getItem('userDetails'));
        userDetailsDiv.innerHTML = `
            <p>Full Name: ${userDetails.fullName}</p>
            <p>ID Number: ${userDetails.idNumber}</p>
            <p>KRA PIN: ${userDetails.kraPin}</p>
            <p>Account Number: ${userDetails.accountNumber}</p>
        `;

        balanceSpan.textContent = localStorage.getItem('balance');
        loansTotalSpan.textContent = localStorage.getItem('loansTotal'); // Assuming loans are set elsewhere; for now static

        const deposits = JSON.parse(localStorage.getItem('deposits'));
        depositHistoryUl.innerHTML = '';
        deposits.forEach(deposit => {
            const li = document.createElement('li');
            li.textContent = `Deposited ${deposit.amount} on ${new Date(deposit.date).toLocaleString()}`;
            depositHistoryUl.appendChild(li);
        });
    }
});