function signup(){
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  if(!name || !email || !password){
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({
    name, email, password
  }));

  alert("Account created successfully!");
  window.location.href = "login.html";
}

function login(){
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if(!user || user.email !== email || user.password !== password){
    alert("Invalid login details");
    return;
  }

  localStorage.setItem("loggedInUser", user.name);
  window.location.href = "index.html"; // your quiz page
}
