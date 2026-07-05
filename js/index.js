const form = document.querySelector("form");

form.addEventListener("submit", handleLogin);

function handleLogin(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const username = usernameInput.value;
  const password = passwordInput.value;

  if (!username) {
    showToast("Unesite korisničko ime!");
    usernameInput.classList.add("is-invalid");
    return;
  } else {
    usernameInput.classList.remove("is-invalid");
  }

  if (!password) {
    showToast("Unesite lozinku!");
    passwordInput.classList.add("is-invalid");
    return;
  } else {
    passwordInput.classList.remove("is-invalid");
  }

  const user = fakeUsers.find(
    (u) => u.username === username && u.password === password
  );
  if (user) {
    window.location.href =
      "account.html?user=" + encodeURIComponent(user.username);
  } else {
    showToast("Korisničko ime ili lozinka nisu točni!");
    usernameInput.classList.add("is-invalid");
    passwordInput.classList.add("is-invalid");
    return;
  }
}

function showToast(msg) {
  const toastMsg = document.getElementById("form-toast-msg");
  toastMsg.textContent = msg;
  const toastEl = document.getElementById("form-toast");
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}
