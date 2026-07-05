const form = document.querySelector("form");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("reg-username").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const os = document.getElementById("reg-os").value;
  const password = document.getElementById("reg-password").value;
  const password2 = document.getElementById("reg-password2").value;

  if (!username) {
    showToast("Korisničko ime je obavezno!");
    document.getElementById("reg-username").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-username").classList.remove("is-invalid");
  }

  if (fakeUsers.some((u) => u.username === username)) {
    showToast("Korisničko ime već postoji!");
    document.getElementById("reg-username").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-username").classList.remove("is-invalid");
  }

  if (!email) {
    showToast("Email je obavezan!");
    document.getElementById("reg-email").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-email").classList.remove("is-invalid");
  }

  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    showToast("Email nije ispravan!");
    document.getElementById("reg-email").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-email").classList.remove("is-invalid");
  }

  if (os === "") {
    showToast("Odabir operativnog sustava je obavezan!");
    document.getElementById("reg-os").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-os").classList.remove("is-invalid");
  }

  if (!password) {
    showToast("Lozinka je obavezna!");
    document.getElementById("reg-password").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-password").classList.remove("is-invalid");
  }

  if (!/^(?=.*[A-Z])(?=.*\d).{7,}$/.test(password)) {
    showToast(
      "Lozinka mora imati barem 7 znakova, jedno veliko slovo i jedan broj!"
    );
    document.getElementById("reg-password").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-password").classList.remove("is-invalid");
  }

  if (!password2) {
    showToast("Potvrda lozinke je obavezna!");
    document.getElementById("reg-password2").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-password2").classList.remove("is-invalid");
  }

  if (password !== password2) {
    showToast("Potvrda lozinke se ne podudara!");
    document.getElementById("reg-password2").classList.add("is-invalid");
    return;
  } else {
    document.getElementById("reg-password2").classList.remove("is-invalid");
  }

  showSuccessToast("Registracija uspješna!");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 2500);
});

function showToast(msg) {
  const toastMsg = document.getElementById("form-toast-msg");
  toastMsg.textContent = msg;
  const toastEl = document.getElementById("form-toast");
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}

function showSuccessToast(msg) {
  const toastMsg = document.getElementById("form-toast-msg");
  toastMsg.textContent = msg;
  const toastEl = document.getElementById("form-toast");
  toastEl.classList.remove("text-bg-danger");
  toastEl.classList.add("text-bg-success");
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}
