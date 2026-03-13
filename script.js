const form = document.getElementById("form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameInput = document.getElementById("name-input");
  const emailInput = document.getElementById("email-input");
  const phoneInput = document.getElementById("phone-input");

  nameInput.value
  emailInput.value
  phoneInput.value

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  const phoneRegex = /^\+92\s?\d{3}\s?\d{7}$/
  const nameRegex = /^[a-zA-Z\s]+$/

  // validate the name
  if (!nameRegex.test(nameInput.value)) {
    alert("Please enter a valid name");

    return;
  }

  // validate the email
  if (!emailRegex.test(emailInput.value)) {
    alert("Please enter a valid email");

    return;
  }

  // validate the phone number
  if (!phoneRegex.test(phoneInput.value)) {
    alert("Please enter a valid phone number");

    return;
  }

  // If the control reaches this point, then the form is valid
  // and we can submit the form

  alert("Form submitted successfully");
});

let products = [];

fetch("https://dummyjson.com/products")
  .then((response) => response.json())
  .then((data) => {
    products = data.products;
    renderProducts();
  }).catch((error) => {
    console.log(error);
  });

const renderProducts = () => {
  // Render all of the products in the DOM
  const productsSection = document.getElementById("products-section");

  const productsHTML = products.map((p) => {
    return `<div class="col-6 col-sm-4 col-md-3">
              <div class="card">
                <img src="${p.images[0]}" class="card-img-top" alt="${p.title}">
                <div class="card-body">
                  <h5 class="card-title">${p.title}</h5>
                  <p class="card-text">${p.description}</p>
                  <a href="#" class="btn btn-primary">Add to Cart</a>
                </div>
              </div>
            </div>`;
  });

  productsSection.innerHTML = productsHTML.join("");
}