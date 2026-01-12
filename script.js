document.getElementById("loginBtn").addEventListener("click", function () {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;
    const message = document.getElementById("message");

    if (email === "" || password === "" || role === "") {
        message.innerText = "All fields are required";
        message.style.color = "red";
        return;
    }

    // Demo login credentials
    if (email === "admin@foodadda.com" && password === "123456") {

        if (role === "vendor") {
            window.location.href = "vendor.html";
        } 
        else if (role === "customer") {
            window.location.href = "customer.html";
        }

    } else {
        message.innerText = "Invalid email or password";
        message.style.color = "red";
    }
});
