// CREATE ACCOUNT
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let username = document.getElementById("registerUsername").value;
        let password = document.getElementById("registerPassword").value;

        if (username.length < 3 || password.length < 3) {
            document.getElementById("registerMessage").style.color = "#c8a84b";
            document.getElementById("registerMessage").innerText = "Minimum 3 caractères requis.";
            return;
        }

        localStorage.setItem("username", username);
        localStorage.setItem("password", password);

        document.getElementById("registerMessage").style.color = "#5cb85e";
        document.getElementById("registerMessage").innerText = "Compte créé avec succès !";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        let username = document.getElementById("loginUsername").value;
        let password = document.getElementById("loginPassword").value;

        let storedUser = localStorage.getItem("username");
        let storedPass = localStorage.getItem("password");

        if (username === storedUser && password === storedPass) {
            document.getElementById("loginMessage").style.color = "#5cb85e";
            document.getElementById("loginMessage").innerText = "Connexion réussie 🎉";
        } else {
            document.getElementById("loginMessage").style.color = "#e05a5a";
            document.getElementById("loginMessage").innerText = "Identifiants incorrects";
        }
    });
}
