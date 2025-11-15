const mySubmitBtn = document.getElementById("mySubmitBtn");

mySubmitBtn.addEventListener("click", function () {
  fetch("https://690b1cc66ad3beba00f38259.mockapi.io/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "SAMSUNG galaxy s24",
      price: 1950,
      phone: "555111466",
      email: "Mindiaarabuli4@gmail.com",
      sellerName: "Babi",
    }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);
    });
});

const content = document.getElementById("content");

fetch("https://690b1cc66ad3beba00f38259.mockapi.io/products")
  .then(function (response) {
    return response.json();
  })
  .then(function (babi) {
    babi.forEach(function (eachElement) {
      console.log(eachElement);
      const card = document.createElement("div");
      card.classList.add("myCard");
      card.innerHTML = `<h2>name: ${eachElement.sellerName}</h2> <p>title: ${eachElement.title}</p> <p>price: ${eachElement.price}</p>`;
      content.appendChild(card);
    });
  });

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(function (response) {
    return response.json();
  })
  .then(function (rame) {
    rame.forEach(function (eachElement) {
      console.log(eachElement);
      const MyTiTle = document.createElement("div");
      MyTiTle.classList.add("MyTitleDiv");
      MyTiTle.innerHTML = `<h1>title: ${eachElement.title}</h1> <p>body: ${eachElement.body}`;
      content.appendChild(MyTiTle);
    });
  });

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(function (response) {
    return response.json();
  })
  .then(function (rame) {
    rame.forEach(function (eachElement) {
      console.log(eachElement);
      const MyTiTle = document.createElement("div");
      MyTiTle.classList.add("MyTitle");
      MyTiTle.innerHTML = `<h1>body: ${eachElement.title}</h1> <p>body: ${eachElement.body}`;
      content.appendChild(MyTiTle);
    });
  });
