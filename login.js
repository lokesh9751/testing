function myFunction() {
  var x = document.getElementById("p-f");
  if (x.type === "password") {
    x.type = "text";
  } else {
    x.type = "password";
  }
}