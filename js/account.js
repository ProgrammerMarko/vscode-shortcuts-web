const params = new URLSearchParams(window.location.search);
const username = params.get("user");
const user = fakeUsers.find((u) => u.username === username);

const editBtn = document.getElementById("edit-btn");
const logoutBtn = document.getElementById("logout-btn");

if (user) {
  document.getElementById("info-username").textContent = user.username;
  document.getElementById("info-email").textContent = user.email;
  document.getElementById("info-os").textContent = user.preferredOS;
}

editBtn.onclick = function () {
  alert("Nije implementirano");
};

logoutBtn.onclick = function () {
  window.location.href = "index.html";
};
