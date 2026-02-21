function calculateAge() {
    var birthYear = document.getElementById("birthYear").value;
    var currentYear = new Date().getFullYear();
    var age = currentYear - birthYear;
  
    if (birthYear === "" || isNaN(birthYear) || birthYear > currentYear) {
      document.getElementById("result").innerHTML = "Please enter a valid year.";
    } else {
      document.getElementById("result").innerHTML = "Your age is: " + age;
    }
  }