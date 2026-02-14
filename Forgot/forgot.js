function resetPassword() {
    const emailInput = document.getElementById("forgotEmail").value;
    const newPassInput = document.getElementById("newPassword").value;
    const message = document.getElementById("message");

    // 1. LocalStorage se user nikaalein
    const userData = JSON.parse(localStorage.getItem("user"));

    // 2. Check karein ke email match karta hai ya nahi
    if (userData && userData.email === emailInput) {
        
        // 3. Password update karein
        userData.password = newPassInput;
        
        // 4. Wapis localStorage mein save karein
        localStorage.setItem("user", JSON.stringify(userData));
        
        message.style.color = "green";
        message.innerText = "Password updated successfully! Redirecting...";
        
        setTimeout(() => {
            window.location.href = "../login/index.html";
        }, 2000);

    } else {
        message.style.color = "red";
        message.innerText = "Email not found! Please register first.";
    }
}