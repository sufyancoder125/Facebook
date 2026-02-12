const checkUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (checkUser && (window.location.pathname.includes("login") || window.location.pathname.includes("register"))) {
    window.location.href = "../dashboard/index.html";
}