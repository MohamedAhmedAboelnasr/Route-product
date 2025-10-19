var productNameInput = document.getElementById("productname");
var productPriceInput = document.getElementById("productprice");
var productCategoryInput = document.getElementById("productcategory");
var productDescInput = document.getElementById("productdescription");
var image = document.getElementById("image");

var addBtn = document.getElementById("addbtn");
var updateBtn = document.getElementById("updatebtn");

var products = [];
var temp;

var regex = {
  productname: {
    value: /^[A-Z][a-z]{2,}$/,
    isValid: false
  },
  productprice: {
    value: /^(?:[1-9]\d{0,4})(?:\.\d{1,2})?$/,
    isValid: false
  },
  productcategory: {
    value: /^(mobile|tv|screen|laptop)$/i,
    isValid: false
  },
  productdescription: {
    value: /^[A-Za-z0-9\s.,!?'"-]{10,200}$/,
    isValid: false
  },
  image: {
    value: /\.(jpg|png)$/i,
    isValid: false
  }
};

if (localStorage.getItem("productlist") !== null) {
  products = JSON.parse(localStorage.getItem("productlist"));
  displayProducts(products);
}

function addproducts() {
  var product = {
    name: productNameInput.value.trim(),
    price: productPriceInput.value.trim(),
    category: productCategoryInput.value.trim(),
    description: productDescInput.value.trim(),
    image: image.files[0] ? `images/${image.files[0].name}` : "images/default.jpg"
  };

  products.push(product);
  localStorage.setItem("productlist", JSON.stringify(products));
  displayProducts(products);
  clearForm();
}

function displayProducts(list) {
  var tableHTML = "";
  for (var i = 0; i < list.length; i++) {
    tableHTML += `
      <tr>
        <td>${list[i].name}</td>
        <td><img src="${list[i].image}" style="width:50px;" alt=""></td>
        <td>${list[i].price}</td>
        <td>${list[i].category}</td>
        <td>${list[i].description}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="updateProduct(${i})">Update</button>
          <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button>
        </td>
      </tr>
    `;
  }
  document.getElementById("myrow").innerHTML = tableHTML;
}

function updateProduct(index) {
  temp = index;
  productNameInput.value = products[index].name;
  productPriceInput.value = products[index].price;
  productCategoryInput.value = products[index].category;
  productDescInput.value = products[index].description;

  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
}

function saveUpdate() {
  products[temp].name = productNameInput.value;
  products[temp].price = productPriceInput.value;
  products[temp].category = productCategoryInput.value;
  products[temp].description = productDescInput.value;

  localStorage.setItem("productlist", JSON.stringify(products));
  displayProducts(products);
  clearForm();

  updateBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
}

function deleteProduct(i) {
  products.splice(i, 1);
  localStorage.setItem("productlist", JSON.stringify(products));
  displayProducts(products);
}

function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescInput.value = "";
  image.value = "";

  addBtn.disabled = true;

  document.querySelectorAll("input").forEach(el => {
    el.classList.remove("is-valid", "is-invalid");
  });

  Object.keys(regex).forEach(key => regex[key].isValid = false);
}

function searchProducts() {
  var searchValue = document.getElementById("searchInput").value.toLowerCase();
  var filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  displayProducts(filteredProducts);
}

function validateproduct(element) {
  if (element.id === "image") {
    const filePath = element.value;
    if (regex.image.value.test(filePath)) {
      element.classList.add("is-valid");
      element.classList.remove("is-invalid");
      regex.image.isValid = true;
    } else {
      element.classList.add("is-invalid");
      element.classList.remove("is-valid");
      regex.image.isValid = false;
    }
    togglebtn();
    return;
  }

  if (regex[element.id].value.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    regex[element.id].isValid = true;
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    regex[element.id].isValid = false;
  }

  if (element.value === "") {
    element.classList.remove("is-valid", "is-invalid");
  }

  togglebtn();
}

function togglebtn() {
  if (
    regex.productname.isValid &&
    regex.productprice.isValid &&
    regex.productcategory.isValid &&
    regex.productdescription.isValid &&
    regex.image.isValid
  ) {
    addBtn.disabled = false;
  } else {
    addBtn.disabled = true;
  }
}
