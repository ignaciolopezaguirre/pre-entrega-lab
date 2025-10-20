let [, , method, resource, ...argumentos] = process.argv;

method = method.toUpperCase();
resource = resource.toLowerCase();

/*  GET products  */
const getAllProducts = async () => {
  if (method == "GET" && resource == "products") {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    console.log(data);
  }
};

getAllProducts();

/* obtener un producto mediante su ID */

const getProductById = async () => {
  let id;
  if (method == "GET" && resource.startsWith("products/")) {
    id = resource.split("/")[1];
    id = parseInt(id);
  }
  if (isNaN(id) || id <= 0) {
    console.log("error : id invalido");
    return;
  }
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const producto = await res.json();
  console.log(producto);
};

getProductById();

/* POST */

const addProduct = async () => {
  let product;
  if (method == "POST" && resource == "products") {
    product = {
      title: process.argv[4],
      price: process.argv[5],
      category: process.argv[6],
    };
  }
  const res = await fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  const newProduct = await res.json();
  console.log(newProduct);
};

addProduct();

/* DELETE */

const deleteProduct = async () => {
  let id;
  if (method == "DELETE" && resource.startsWith("products/")) {
    id = resource.split("/")[1];
    id = parseInt(id);
  }
  if (isNaN(id) || id <= 0) {
    console.log("error : id invalido");
    return;
  }
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  const producto = await res.json();
  console.log(producto);
};


deleteProduct();