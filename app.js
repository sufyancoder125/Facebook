  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  
  if (loggedInUser) {
    // Agar login hai toh dashboard
    window.location.href = "./dashboard/index.html";
  } else {
    // Agar login nahi hai toh login page
    window.location.href = "./login/INDEX.html";
  }