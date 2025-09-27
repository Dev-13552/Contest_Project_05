let email = document.querySelector("#email")
let pass = document.querySelector("#pass")
let error1 = document.querySelector("#errorEmail")
let error2= document.querySelector("#errorPass")
let button = document.querySelector("button")
let gtg = document.querySelector("#gtg")
const form = document.querySelector("form")
let isEmail = false
let isPass = false

email.addEventListener("input", (e)=>{
    e.preventDefault()
    let value = email.value
    if(value.length > 3 && value.includes("@") && value.includes(".")){
        error1.innerHTML = ""
        isEmail = true
    }
    if(isEmail && isPass){
        gtg.textContent = "All good to go"
        gtg.style.color = "green"
    }
})
pass.addEventListener("input", (e)=>{
    e.preventDefault()
    let value = pass.value
    if(value.length > 8){
        error2.innerHTML = ""
        isPass = true
    }

    if(isEmail && isPass){
        gtg.innerHTML = "All good to go"
        gtg.style.color = "green"
    }
})

form.addEventListener("submit", (e)=>{
          e.preventDefault(); // stop page reload

      if (isEmail && isPass) {
        const confirmSignup = confirm("Do you want to confirm signup?");
        if (confirmSignup) {
          alert("Successful signup!");
        } else {
          // clear form and reload same page
          form.reset();
          emailMsg.textContent = "";
          passMsg.textContent = "";
          location.reload();
        }
      } else {
        alert("Please fix the errors before submitting!");
      }
    
})

