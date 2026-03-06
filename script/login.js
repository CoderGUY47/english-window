// Select Elements
const loginSubmit = document.getElementById("login-submit");
const loginForm = document.getElementById("login-form");
const nameInput = document.getElementById("login-input");
const passwordInput = document.getElementById("login-password");

// Restore UI on refresh if already logged in
window.addEventListener("load", () => {
    if (localStorage.getItem("isLoggedIn") === "true") {
        loginForm.classList.add("hidden");
        // Lessons are already loaded by loadLessons() in index.js
    }
});

// Handle Login
loginSubmit.addEventListener("click", function(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const password = passwordInput.value.trim();

    if (name === "user" && password === "0369") {
        window.isLoggedIn = true; 
        
        // Persist session
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userName", name);
        
        loginForm.classList.add("hidden");
        
        // Refresh the lesson buttons now that state is true
        loadLessons(); 
        
        alert(`Welcome, ${name}!`);
    } else {
        alert("Incorrect credentials! Use 'user' and '0369'.");
    }
});

// Logout Handler
const handleLogout = (e) => {
    e.preventDefault();
    
    window.isLoggedIn = false; 
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    
    loginForm.classList.remove("hidden");
    nameInput.value = "";
    passwordInput.value = "";
    
    // Clear the UI
    displayLesson([]); 
    document.getElementById("word-container").innerHTML = "";
};

// Select and bind logout buttons
const logoutDesktop = document.getElementById("logout-btn-desktop");
const logoutMobile = document.getElementById("logout-btn-mobile");

if (logoutDesktop) logoutDesktop.addEventListener("click", handleLogout);
if (logoutMobile) logoutMobile.addEventListener("click", handleLogout);