// TOKEN SIMULADO
let authToken = null;

// REFERENCIAS DEL DOM
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const loadUsersBtn = document.getElementById("load-users-btn");
const usersContainer = document.getElementById("users-container");

// -----------------------------------------------------
// LOGIN (CON API KEY)
// -----------------------------------------------------
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    loginMessage.textContent = "Procesando...";
    loginMessage.style.color = "black";

    try {
        const res = await fetch("https://reqres.in/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": "reqres-free-v1" // ✅ API key requerida
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
            authToken = data.token;   // guardamos el token
            loginMessage.textContent = "Login exitoso ✔";
            loginMessage.style.color = "green";

            loadUsersBtn.disabled = false; // activar botón
        } else {
            loginMessage.textContent = data.error;
            loginMessage.style.color = "red";
        }

    } catch (error) {
        loginMessage.textContent = "Error de conexión.";
        loginMessage.style.color = "red";
    }
});

// -----------------------------------------------------
// CARGAR USUARIOS (GET CON API KEY Y AUTHORIZATION)
// -----------------------------------------------------
loadUsersBtn.addEventListener("click", async () => {

    if (!authToken) {
        alert("Debes iniciar sesión antes de cargar usuarios.");
        return;
    }

    usersContainer.innerHTML = "<p>Cargando usuarios...</p>";

    try {
        const response = await fetch("https://reqres.in/api/users?page=2", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${authToken}`, // token de login
                "x-api-key": "reqres-free-v1"           // ✅ API key requerida
            }
        });

        if (!response.ok) {
            throw new Error("No se pudieron obtener los usuarios");
        }

        const data = await response.json();
        const users = data.data;

        if (!Array.isArray(users)) {
            throw new Error("Respuesta inesperada del servidor");
        }

        renderUsers(users);

    } catch (error) {
        usersContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
});

// -----------------------------------------------------
// FUNCION PARA RENDERIZAR LISTA DE USUARIOS
// -----------------------------------------------------
function renderUsers(users) {

    if (!users || users.length === 0) {
        usersContainer.innerHTML = "<p>No hay usuarios para mostrar.</p>";
        return;
    }

    let html = "<ul>";

    users.forEach(user => {
        html += `
            <li>
                <img src="${user.avatar}" alt="${user.first_name}" width="40" />
                ${user.first_name} ${user.last_name} - ${user.email}
            </li>
        `;
    });

    html += "</ul>";

    usersContainer.innerHTML = html;
}
