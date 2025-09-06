const form = document.getElementById("signupForm");
const errorMsg = document.getElementById("errorMsg");
const userTableBody= document.querySelector("#userTable tbody");

// Hash password with SHA-256
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer))
                .map(b => b.toString(16).padStart(2, "0"))
                .join("");

}

// Load existing users
function loadUsers() {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    userTableBody.innerHTML = "";
    users.forEach((user, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
           <td>${user.username}</td>
           <td>${user.email}</td>
           <td>${user.password}</td>
           <td><button class="delete-btn" onclick="deleteUser(${index})">Delete</button></td>
         `;
         userTableBody.appendChild(row);
    });

}

// Delete User
function deleteUser(index) {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.splice(index, 1); // remove one user at position index
    localStorage.setItem("users", JSON.stringify(users));
    loadUsers(); // refresh table
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorMsg.textContent = "";

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const repeatPassword = document.getElementById("repeatPassword").value;

    // Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!username) {
        errorMsg.textContent = "Username cannot be empty.";
        return;
    }
    if (!emailRegex.test(email)) {
        errorMsg.textContent = "Invalid email format.";
        return;
    }
    if ( password.length < 6) {
        errorMsg.textContent = "Password must be atleast 6 characters long.";
        return;
    }
    if (password !== repeatPassword) {
        errorMsg.textContent = "Passwords do not match.";
        return;
    
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // Save to localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ username, email, password: hashedPassword });
    localStorage.setItem("users", JSON.stringify(users));

    // Reload table
    loadUsers();

    // Reset form
    form.reset();
});

// Load dashboard on start
loadUsers();
    
