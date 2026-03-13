document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const loginError = document.getElementById("loginError");
    const signupError = document.getElementById("signupError");

    // Login
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        if (!email || !password) {
            loginError.textContent = "Email and password are required!";
            return;
        }

        try {
            const user = await fakeLogin(email, password);
            storage.saveUser(user);
            window.location.href = "dashboard.html";
        } catch (err) {
            loginError.textContent = err.message;
        }
    });

    // Signup
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("signupEmail").value;
        const password = document.getElementById("signupPassword").value;

        if (!email || !password) {
            signupError.textContent = "Email and password are required!";
            return;
        }

        try {
            const user = await fakeSignup(email, password);
            storage.saveUser(user);
            window.location.href = "dashboard.html";
        } catch (err) {
            signupError.textContent = err.message;
        }
    });

    // Fake login (only accepts test@example.com / password)
    async function fakeLogin(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === "test@example.com" && password === "password") {
                    resolve({ email, name: "Test User" });
                } else {
                    reject(new Error("Invalid email or password!"));
                }
            }, 1000);
        });
    }

    // Fake signup (accepts any email/password)
    async function fakeSignup(email, password) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ email, name: email.split("@")[0] });
            }, 1000);
        });
    }
});
