// const form = document.getElementById("form");

// form.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const nameInput = document.getElementById("name-input");
//   const emailInput = document.getElementById("email-input");
//   const phoneInput = document.getElementById("phone-input");

//   nameInput.value
//   emailInput.value
//   phoneInput.value

//   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//   const phoneRegex = /^\+92\s?\d{3}\s?\d{7}$/
//   const nameRegex = /^[a-zA-Z\s]+$/

//   // validate the name
//   if (!nameRegex.test(nameInput.value)) {
//     alert("Please enter a valid name");

//     return;
//   }

//   // validate the email
//   if (!emailRegex.test(emailInput.value)) {
//     alert("Please enter a valid email");

//     return;
//   }

//   // validate the phone number
//   if (!phoneRegex.test(phoneInput.value)) {
//     alert("Please enter a valid phone number");

//     return;
//   }

//   // If the control reaches this point, then the form is valid
//   // and we can submit the form

//   alert("Form submitted successfully");
// });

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

  // const productsHTML = products.map((p) => {
  //   return `<div class="col-6 col-sm-4 col-md-3">
  //             <div class="card">
  //               <img src="${p.images[0]}" class="card-img-top" alt="${p.title}">
  //               <div class="card-body">
  //                 <h5 class="card-title">${p.title}</h5>
  //                 <p class="card-text">${p.description}</p>
  //                 <a href="#" class="btn btn-primary">Add to Cart</a>
  //               </div>
  //             </div>
  //           </div>`;
  // });
  const productsHTML = products.map((p) => {
    return `<div class="border rounded border-gray-300 p-1 md:p-2 lg:p-4 flex flex-col gap-2 shadow-md col-span-1">
        <img src="${p.images[0]}" alt="product image" class="rounded">

        <h4 class="text-lg font-semibold">${p.title}</h4>

        <p class="text-base">${p.description}</p>

        <button type="button" class="bg-green-500 text-white px-4 py-2 rounded-md w-max">Add to Cart</button>
      </div>`;
  });

  productsSection.innerHTML = productsHTML.join("");
}