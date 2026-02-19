// Register Modal Elements
var Registermodal = document.getElementById("myModal");
var btnRegister = document.getElementById("btn-register");
var registerSubmit = document.getElementById("newSubmit");

// Login Modal Elements
var Loginmodal = document.getElementById("login-modal");
var btnLogin = document.getElementById("btn-login");
var loginSubmit = document.getElementById("login");

//gone/Appear
var spans = document.getElementsByClassName("close");
var navGone = document.getElementById("loginLink");
var indexGone = document.getElementById("indexPage"); 
var addAppear = document.getElementById("addPage");
var optAdmin = document.getElementById("addSelect");

//display reg-modal
btnRegister.onclick = function() {
    Registermodal.style.display = "flex";
}

//display log-modal
btnLogin.onclick = function() {
    Loginmodal.style.display = "flex";
}

//katu "x" button
spans[0].onclick = function() {
    Registermodal.style.display = "none";
}
if (spans[1]) {
    spans[1].onclick = function() {
        Loginmodal.style.display = "none";
    }
}

//if mo click the dili modal mo hawa sa modal
window.onclick = function(event) {
    if (event.target == Registermodal) {
        Registermodal.style.display = "none";
    }
    if (event.target == Loginmodal) {
        Loginmodal.style.display = "none";
    }
}

// List para sa Inputs plus iyang function
const users = [];
const adminUser =[
    {
        firstName: "Main",
        lastName: "Admin",
        Email: "admin@first.com",
        Password: "123"
    }
];
//list input fucntion
registerSubmit.onclick = function(e) {
    e.preventDefault();

    const tempUser = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        Email: document.getElementById("email").value,
        Password: document.getElementById("password").value
    };

    if (!tempUser.firstName || !tempUser.Email || !tempUser.Password) {
        alert("Please fill up all forms!");
        return;
    }

  
    const generatedCode = Math.floor(1000 + Math.random() * 9000);

 
    alert("SYSTEM: A verification code has been sent to " + tempUser.Email + "\n\nYOUR CODE IS: " + generatedCode);

 
    const userinput = prompt("Please enter the 4-digit code to verify your account:");

   
    if (Number(userinput) === generatedCode) {
        
       
        users.push(tempUser);
        
        alert("Email Verified! Registration Successful.");
        console.log("Current Users:", users);
        document.getElementById("reg-form");
        Registermodal.style.display = "none";
    } else {
      
        alert("Incorrect code! Verification failed. Tarunga ug Basa!");
    }
};

loginSubmit.onclick = function(e){
    e.preventDefault();
    Loginmodal.style.display = "none";

  const loginEmail = document.getElementById("logEmail").value;
  const loginPassword = document.getElementById("logPassword").value;
  
  const findUser = users.find(u =>u.Email === loginEmail && u.Password === loginPassword);
  const findAdmin = adminUser.find(a => a.Email === loginEmail && a.Password === loginPassword);

 if(findUser || findAdmin){
    const tokIn ={
        email: loginEmail,
        password: loginPassword,
        role: findAdmin ? "admin" : "user",
        curr: Date.now()     
    };

    const token = btoa(JSON.stringify(tokIn));
    localStorage.setItem("TrueToken", token);

    if(findAdmin){
        alert("Login To Admin Approved...");
        indexGone.style.display = "none";
        navGone.style.display = "none";
        addAppear.style.display = "flex";
        optAdmin.style.display = "flex";
    }else if(findUser){
        alert("Very user");
    }
}
  
}