document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const user = {
    firstname: firstname.value,
    lastname: lastname.value,
    email: email.value,
    password: password.value,
    // ... baki fields
  };

  // Validation (Same as before)
  if (!user.email || !user.password) { return alert("Fill all fields"); }

  // 1. Save to permanent users list
  localStorage.setItem("user", JSON.stringify(user));

  // 2. ✅ AUTO LOGIN: User ko session mein daal dein
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  // 3. ✅ Direct Dashboard bhejein
  alert("Registration successful! Welcome.");
  window.location.href = "../dashboard/index.html";
});