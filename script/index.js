const categoriesContainer = document.getElementById("categories-container");
const cardContainer = document.getElementById("card-container");
const  plantDetailsModal = document.getElementById("plant-details-modal");
const cartContainer = document.getElementById("cart-container");
let total = parseInt(document.getElementById("total-price").innerText);
const showCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => {
      showLoading();
      showCategoryName(data.categories);
    })
    .catch((err) => console.log(err));
};

// Show category list section
const showCategoryName = (categoriesBox) => {
  categoriesContainer.innerHTML = "";

  categoriesContainer.innerHTML += `
    <li id="all" class="px-4 py-2 rounded-lg cursor-pointer text-gray-700 hover:bg-[#51ae73] hover:text-white">
      All Trees
    </li>
  `;

  categoriesBox.forEach((categoryBox) => {
    categoriesContainer.innerHTML += `
      <li id="${categoryBox.id}" class="px-4 py-2 rounded-lg cursor-pointer text-gray-700 hover:bg-[#51ae73] hover:text-white">
        ${categoryBox.category_name}
      </li>
    `;
  });

  setFirstCategoryActive();

  categoriesContainer.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
      const allLi = categoriesContainer.querySelectorAll("li");
      allLi.forEach((li) => {
        li.classList.remove("bg-[#15803D]", "text-white");
        li.classList.add("hover:bg-[#51ae73]", "hover:text-white");
      });

      e.target.classList.add("bg-[#15803D]", "text-white");
      e.target.classList.remove("hover:bg-[#51ae73]", "hover:text-white");

      showLoading();
      loadPlantsByCategory(e.target.id, categoriesBox);
    }
  });
};

const setFirstCategoryActive = () => {
  const firstLi = categoriesContainer.querySelector("li");
  if (firstLi) {
    firstLi.classList.add("bg-[#15803D]", "text-white");
    firstLi.classList.remove("hover:bg-[#51ae73]", "hover:text-white");

    loadPlantsByCategory(firstLi.id);
  }
};

const loadPlantsByCategory = (categoryId, categoriesBox = []) => {
  if (categoryId === "all") {
    fetch("https://openapi.programming-hero.com/api/categories")
      .then((res) => res.json())
      .then((data) => {
        const allCategories = data.categories;
        const allPromises = allCategories.map((cat) =>
          fetch(
            `https://openapi.programming-hero.com/api/category/${cat.id}`
          ).then((res) => res.json())
        );

        Promise.all(allPromises).then((allData) => {
          let mergedPlants = [];
          allData.forEach((catData) => {
            mergedPlants = mergedPlants.concat(catData.plants);
          });
          showLoading();
          showCardByCategory(mergedPlants);
        });
      })
      .catch((err) => console.log(err));
   } else {
    fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
      .then((res) => res.json())
      .then((data) => showCardByCategory(data.plants))
      .catch((err) => console.log(err));
  }
};

const showCardByCategory = (info) => {
  cardContainer.className = "grid grid-cols-1 md:grid-cols-3 gap-5 md:w-full ";
  cardContainer.innerHTML = "";

  info.forEach((information) => {
  const card = document.createElement("div");
    card.className = "md:p-[16px] p-[8px] bg-base-100 shadow-sm rounded-[8px] gap-[16px]";

    card.innerHTML = `
  <figure class="flex justify-between items-center">
    <div class="rounded-[8px] w-full">
      <img src="${information.image}" class="h-[190px] w-full object-cover rounded" alt="" />
    </div>
  </figure>
  <div class="mt-[12px]">
    <h2 id="title-${information.id}" class="font-semibold text-[14px] cursor-pointer">${information.name}</h2>
    <p id="desc-${information.id}" class="text-[#5C5C5C] text-[12px] mb-2 line-clamp-3 cursor-pointer">
      ${information.description}
    </p>
    <div class="flex justify-between items-center">
      <button class="btn bg-[#DCFCE7] rounded-full text-[#15803d] hover:bg-[#15803D] hover:text-white">
        ${information.category}
      </button>
      <h1 class="md:font-semibold md:text-[16px] text-[8px]">৳ <span id="price-${information.id}">${information.price}</span></h1>
    </div>
    <button id="add-button-${information.id}" class="btn mt-[12px] hover:bg-[#DCFCE7] hover:text-[#15803d] bg-[#15803D] text-white rounded-full w-full">
      Add to Cart
    </button>
  </div>
`;

    cardContainer.appendChild(card);

    //select the paragraph and add click event
    const desc = card.querySelector(`#desc-${information.id}`);
    desc.addEventListener("click", () => {
      desc.classList.toggle("line-clamp-3"); 
    });

    //select the title and add click event
   const details = card.querySelector(`#title-${information.id}`);
details.addEventListener("click", () => {
  handleViewDetails(information.id);
});


    //Add to Cart event
    card
      .querySelector(`#add-button-${information.id}`)
      .addEventListener("click", (e) => {
        e.preventDefault();
        alert(`${information.name} has been added to the cart.`);
        updateAddCart(`price-${information.id}`, `title-${information.id}`);
      });
  });
};


const handleViewDetails = (e) => {

  fetch(`https://openapi.programming-hero.com/api/plant/${e}`)
    .then((res) => res.json())
    .then((data) => {

      const plant = data.plants;

      // console.log(plant.name)

      showPlantDetails(plant);
    })
    .catch((err) => {
      console.log(err);
    });
};

const showPlantDetails = (pla) => {
  plantDetailsModal.showModal();
  modalContainer.innerHTML = `
    <h1 class="font-bold text-xl mb-2">${pla.name}</h1>
    <img src="${pla.image}" class="mb-3 h-[180px] md:h-[300px] w-full object-cover rounded" />
    <p class="font-bold">Category: <span class="text-gray-600 font-medium">${pla.category} </span></p>
    <p class="font-bold">Price: <span class="text-gray-600 font-medium"> ৳ ${pla.price} </span></p>
    <p class="font-bold">Description: <span class="text-gray-600 font-medium">${pla.description} </span></p>
    
  `;
};


// Cart Section

function updateAddCart(id1, id2) {
  const title = document.getElementById(id2).innerText;
  const price = parseInt(document.getElementById(id1).innerText);

  let existingItem = cartContainer.querySelector(`[data-title="${title}"]`);

  if (existingItem) {
    let qtyElement = existingItem.querySelector(".item-qty");
    let qty = parseInt(qtyElement.innerText);
    qty++;
    qtyElement.innerText = qty;

    let itemTotalElement = existingItem.querySelector(".item-total");
    itemTotalElement.innerText = price * qty;
  } else {
    const newCart = document.createElement("div");
    newCart.setAttribute("data-title", title);
    newCart.className =
      "bg-[#f0fdf4] mt-3 flex justify-between items-center p-3 rounded-[8px]";
    newCart.innerHTML = `
      <div>
        <h1 class="font-semibold text-[14px] ">${title}</h1>
        <p class="text-gray-600">
          ৳ ${price} x <span class="item-qty">1</span>
          <span class="item-total hidden">${price}</span>
        </p>
      </div>
      <div>
        <button class="remove-btn">x</button>
      </div>
    `;

    // Remove button
    newCart.querySelector(".remove-btn").addEventListener("click", () => {
      newCart.remove();
      recalculateTotal();
    });

    cartContainer.appendChild(newCart);
  }
  recalculateTotal();
}

function recalculateTotal() {
  let allItems = cartContainer.querySelectorAll(".item-total");
  let newTotal = 0;

  allItems.forEach((item) => {
    newTotal += parseInt(item.innerText);
  });

  total = newTotal;
  document.getElementById("total-price").innerText = total;
}
 const showLoading = () => {
  cardContainer.className = "flex justify-center items-start w-full h-60";
  cardContainer.innerHTML = `
    <span class="loading loading-dots loading-lg"></span>
  `;
 };


showCategory();
