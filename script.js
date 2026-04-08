let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUserEmail = localStorage.getItem("currentUser");
let currentUser = users.find(u => u.email === currentUserEmail);

// Save users
function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

// REGISTER
function register() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Enter details");
    return;
  }

  let exists = users.find(u => u.email === email);

  if (!exists) {
    users.push({
      email,
      password,
      balance: 500,
      history: []
    });

    saveUsers();
    alert("Registered!");
  } else {
    alert("User exists");
  }
}

// LOGIN
function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("currentUser", email);
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid login");
  }
}

// Redirect if not logged in
if (!currentUser && window.location.pathname.includes("dashboard")) {
  window.location.href = "login.html";
}

// UPDATE UI
function updateUI() {
  if (!currentUser) return;

  document.getElementById("balance").innerText = currentUser.balance;

  let historyEl = document.getElementById("history");
  if (historyEl) {
    historyEl.innerHTML = "";
    currentUser.history.forEach(item => {
      let li = document.createElement("li");
      li.innerText = item;
      historyEl.appendChild(li);
    });
  }
}

// DEPOSIT
function deposit() {
  let amount = parseInt(document.getElementById("amount").value);

  if (amount > 0) {
    currentUser.balance += amount;
    currentUser.history.push("Deposit: " + amount);
    saveUsers();
    updateUI();
  }
}

// WITHDRAW
function withdraw() {
  let amount = parseInt(document.getElementById("amount").value);

  if (amount > 0 && currentUser.balance >= amount) {
    currentUser.balance -= amount;
    currentUser.history.push("Withdraw: " + amount);
    saveUsers();
    updateUI();
  }
}

// JOIN
function join() {
  if (currentUser.balance >= 100) {
    currentUser.balance -= 100;
    currentUser.history.push("Joined BGMI (-100)");
    saveUsers();
    updateUI();
  }
}

function join2() {
  if (currentUser.balance >= 50) {
    currentUser.balance -= 50;
    currentUser.history.push("Joined FF (-50)");
    saveUsers();
    updateUI();
  }
}

// ADMIN PANEL
function loadUsers() {
  let container = document.getElementById("usersList");
  if (!container) return;

  container.innerHTML = "";

  users.forEach((u, i) => {
    let div = document.createElement("div");
    div.classList.add("tournament");

    div.innerHTML = `
      <h3>${u.email}</h3>
      <p>Balance: ${u.balance}</p>
      <input type="number" id="add-${i}" placeholder="Coins">
      <button onclick="addCoins(${i})">Add</button>
    `;

    container.appendChild(div);
  });
}

function addCoins(i) {
  let amt = parseInt(document.getElementById(`add-${i}`).value);
  if (amt > 0) {
    users[i].balance += amt;
    saveUsers();
    loadUsers();
  }
}

// INIT
updateUI();
loadUsers();
// SHOW USER EMAIL
if (currentUser && document.getElementById("userEmail")) {
  document.getElementById("userEmail").innerText = currentUser.email;
}

// LOGOUT
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// NEW TOURNAMENT
function join3() {
  if (currentUser.balance >= 150) {
    currentUser.balance -= 150;
    currentUser.history.push("Joined COD (-150)");
    saveUsers();
    updateUI();
  }
}// WITHDRAW REQUEST
function withdraw() {
  let amount = parseInt(document.getElementById("amount").value);

  if (amount > 0 && currentUser.balance >= amount) {
    let requests = JSON.parse(localStorage.getItem("requests")) || [];

    requests.push({
      email: currentUser.email,
      amount: amount,
      status: "pending"
    });

    localStorage.setItem("requests", JSON.stringify(requests));

    alert("Withdraw request sent!");
  } else {
    alert("Invalid amount");
  }
}
// LOAD REQUESTS
function loadRequests() {
  let container = document.getElementById("requestsList");
  if (!container) return;

  let requests = JSON.parse(localStorage.getItem("requests")) || [];

  container.innerHTML = "";

  requests.forEach((req, index) => {
    let div = document.createElement("div");
    div.classList.add("tournament");

    div.innerHTML = `
      <h3>${req.email}</h3>
      <p>Withdraw: ${req.amount}</p>
      <button onclick="approve(${index})">Approve</button>
    `;

    container.appendChild(div);
  });
}

// APPROVE
function approve(index) {
  let requests = JSON.parse(localStorage.getItem("requests")) || [];
  let req = requests[index];

  let user = users.find(u => u.email === req.email);

  if (user && user.balance >= req.amount) {
    user.balance -= req.amount;
    user.history.push("Withdraw Approved (-" + req.amount + ")");
    saveUsers();

    requests.splice(index, 1);
    localStorage.setItem("requests", JSON.stringify(requests));

    loadRequests();
  }
}

// INIT REQUESTS
loadRequests();
// LEADERBOARD
function loadLeaderboard() {
  let board = document.getElementById("leaderboard");
  if (!board) return;

  let sorted = [...users].sort((a, b) => b.balance - a.balance);

  board.innerHTML = "";

  sorted.forEach(u => {
    let li = document.createElement("li");
    li.innerText = u.email + " - " + u.balance + " coins";
    board.appendChild(li);
  });
}

// INIT
loadLeaderboard();