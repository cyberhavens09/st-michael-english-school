// 🔥 Smooth Scroll to Admission Section
function scrollToAdmission() {
  document.getElementById("admission").scrollIntoView({
    behavior: "smooth"
  });
}

// 🎯 Apply Now button → scroll instead of alert
document.querySelectorAll(".btn-primary").forEach(btn => {
  if (btn.innerText.includes("Apply")) {
    btn.addEventListener("click", scrollToAdmission);
  }
});

// 📧 EmailJS Init
(function(){
  emailjs.init("bB56R6CbLYpIiN6A2"); // Replace this
})();

// ✅ Form Handling + Validation
const form = document.getElementById("admissionForm");

if(form){
form.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = form.name.value.trim();
  let email = form.email.value.trim();
  let phone = form.phone.value.trim();

  // Basic Validation
  if(name.length < 3){
    alert("Enter valid name");
    return;
  }

  if(!email.includes("@")){
    alert("Enter valid email");
    return;
  }

  if(phone.length < 10){
    alert("Enter valid phone number");
    return;
  }

  // 🚀 Send Email
  emailjs.sendForm("service_zjpseip", "template_td5al4c", this)
    .then(() => {
      alert("✅ Registration Successful! We will contact you soon.");
      form.reset();
    })
    .catch(() => {
      alert("❌ Failed to send. Try again.");
    });

});
}

// 🎨 Navbar scroll effect
window.addEventListener("scroll", () => {
  let header = document.querySelector("header");
  if(window.scrollY > 50){
    header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";
  } else {
    header.style.boxShadow = "0 3px 10px rgba(0,0,0,0.1)";
  }
});