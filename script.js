// Список товаров
const products = [
  { id: 1, name: "Салфетка кружевная", category: "lace", price: 2800, image: "images/salfetka.svg", material: "хлопковые нитки", size: "30 x 30 см", text: "Круглая салфетка, сплетённая на коклюшках. Подойдёт для сервировки стола или в подарок." },
  { id: 2, name: "Воротник кружевной", category: "lace", price: 3500, image: "images/vorotnik.svg", material: "льняные нитки", size: "универсальный", text: "Съёмный кружевной воротник. Его можно носить с платьем, блузкой или джемпером." },
  { id: 3, name: "Подвеска «Снежинка»", category: "lace", price: 650, image: "images/sneg.svg", material: "хлопковые нитки", size: "12 см", text: "Кружевная снежинка для ёлки или окна." },
  { id: 4, name: "Полотенце с вышивкой", category: "embroidery", price: 1900, image: "images/polotence.svg", material: "лён, мулине", size: "40 x 80 см", text: "Льняное полотенце с красным геометрическим узором, вышитым крестом." },
  { id: 5, name: "Салфетка с вышивкой", category: "embroidery", price: 1200, image: "images/skatert.svg", material: "лён, мулине", size: "45 x 45 см", text: "Квадратная салфетка на стол. По углам вышиты звёзды, в центре ромб." },
  { id: 6, name: "Сумка с вышивкой", category: "embroidery", price: 1500, image: "images/sumka.svg", material: "хлопок, мулине", size: "35 x 40 см", text: "Тканевая сумка с двумя птицами, вышитыми крестом." },
  { id: 7, name: "Доска расписная", category: "wood", price: 1400, image: "images/doska.svg", material: "берёза, краски, лак", size: "20 x 34 см", text: "Декоративная доска с цветочной росписью для украшения кухни." },
  { id: 8, name: "Шкатулка расписная", category: "wood", price: 2300, image: "images/shkatulka.svg", material: "липа, краски, лак", size: "18 x 12 x 10 см", text: "Деревянная шкатулка для украшений и мелочей. Роспись сделана вручную." },
  { id: 9, name: "Тарелка декоративная", category: "wood", price: 1700, image: "images/tarelka.svg", material: "липа, краски, лак", size: "25 см", text: "Настенная тарелка с букетом на тёмном фоне." },
  { id: 10, name: "Платок «Цветы»", category: "fabric", price: 3200, image: "images/platok.svg", material: "шёлк, краски по ткани", size: "70 x 70 см", text: "Шёлковый платок с крупными цветами, расписанный вручную." },
  { id: 11, name: "Шарф «Волны»", category: "fabric", price: 2600, image: "images/sharf.svg", material: "шёлк, краски по ткани", size: "40 x 150 см", text: "Лёгкий шарф с плавным переходом цвета от синего к светлому." },
  { id: 12, name: "Панно «Зимний вечер»", category: "fabric", price: 4100, image: "images/panno.svg", material: "ткань, краски, рама", size: "50 x 40 см", text: "Картина на ткани с зимним пейзажем. Продаётся в деревянной раме." }
];

// Названия категорий
const categories = {
  lace: "Кружево",
  embroidery: "Вышивка",
  wood: "Роспись по дереву",
  fabric: "Роспись по ткани"
};

// ---------- Корзина ----------

// Корзина хранится в браузере, например {"1": 2, "5": 1}: ключ - id товара, значение - количество
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || {};
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  const cart = getCart();
  cart[id] = (cart[id] || 0) + 1;
  saveCart(cart);
}

function changeQuantity(id, step) {
  const cart = getCart();
  cart[id] = cart[id] + step;
  if (cart[id] <= 0) {
    delete cart[id];
  }
  saveCart(cart);
  showCart();
}

function removeFromCart(id) {
  const cart = getCart();
  delete cart[id];
  saveCart(cart);
  showCart();
}

// Число товаров рядом со ссылкой "Корзина"
function updateCartCount() {
  const cart = getCart();
  let count = 0;
  for (const id in cart) {
    count += cart[id];
  }
  document.getElementById("cart-count").textContent = count;
}

// ---------- Вывод товаров ----------

function formatPrice(price) {
  return price.toLocaleString("ru-RU") + " ₽";
}

// HTML одной карточки
function createCard(product) {
  return `
    <article class="card">
      <a href="product.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a>
      <div class="card-body">
        <h3><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="category-name">${categories[product.category]}</p>
        <p class="price">${formatPrice(product.price)}</p>
        <button class="btn" onclick="buy(this, ${product.id})">В корзину</button>
      </div>
    </article>
  `;
}

// Нажатие на кнопку "В корзину"
function buy(button, id) {
  addToCart(id);
  button.textContent = "Добавлено";
  setTimeout(function () {
    button.textContent = "В корзину";
  }, 1000);
}

// Главная страница: показываем три товара
function showPopular() {
  const popular = products.filter(product => [1, 6, 8].includes(product.id));
  document.getElementById("popular").innerHTML = popular.map(createCard).join("");
}

// Каталог: фильтр и сортировка
let currentCategory = "all";

function showCatalog() {
  let list = products.filter(function (product) {
    return currentCategory === "all" || product.category === currentCategory;
  });

  const sort = document.getElementById("sort").value;
  if (sort === "cheap") {
    list.sort((a, b) => a.price - b.price);
  }
  if (sort === "expensive") {
    list.sort((a, b) => b.price - a.price);
  }

  document.getElementById("catalog").innerHTML = list.map(createCard).join("");

  // выделяем нажатую кнопку
  document.querySelectorAll("#filter-buttons button").forEach(function (button) {
    button.classList.toggle("active", button.dataset.category === currentCategory);
  });
}

function startCatalog() {
  // категория может прийти из адреса: catalog.html?category=lace
  const category = new URLSearchParams(location.search).get("category");
  if (categories[category]) {
    currentCategory = category;
  }

  document.querySelectorAll("#filter-buttons button").forEach(function (button) {
    button.addEventListener("click", function () {
      currentCategory = button.dataset.category;
      showCatalog();
    });
  });
  document.getElementById("sort").addEventListener("change", showCatalog);

  showCatalog();
}

// Страница одного товара: product.html?id=1
function showProduct() {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const product = products.find(item => item.id === id);
  const block = document.getElementById("product");

  if (!product) {
    block.innerHTML = "<p>Такой товар не найден.</p>";
    return;
  }

  document.title = product.name + " - Народные промыслы";
  block.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <div>
      <h1>${product.name}</h1>
      <p>${product.text}</p>
      <p>Категория: ${categories[product.category]}<br>
      Материал: ${product.material}<br>
      Размер: ${product.size}</p>
      <p class="price">${formatPrice(product.price)}</p>
      <button class="btn" onclick="buy(this, ${product.id})">В корзину</button>
    </div>
  `;
}

// ---------- Страница корзины ----------

function showCart() {
  const cart = getCart();
  const items = products.filter(product => cart[product.id]);
  const list = document.getElementById("cart-list");
  const totalBlock = document.getElementById("cart-total");
  const form = document.getElementById("order-form");

  // если корзина пустая, форму не показываем
  if (items.length === 0) {
    list.innerHTML = '<p>В корзине пока пусто. <a href="catalog.html">Выбрать изделие</a></p>';
    totalBlock.textContent = "";
    form.hidden = true;
    return;
  }

  let total = 0;
  list.innerHTML = items.map(function (product) {
    const quantity = cart[product.id];
    total += product.price * quantity;
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="">
        <a href="product.html?id=${product.id}">${product.name}</a>
        <div class="quantity">
          <button onclick="changeQuantity(${product.id}, -1)" aria-label="Уменьшить">-</button>
          <span>${quantity}</span>
          <button onclick="changeQuantity(${product.id}, 1)" aria-label="Увеличить">+</button>
        </div>
        <strong>${formatPrice(product.price * quantity)}</strong>
        <button class="remove" onclick="removeFromCart(${product.id})">Удалить</button>
      </div>
    `;
  }).join("");

  totalBlock.textContent = "Итого: " + formatPrice(total);
  form.hidden = false;
}

// Отправка формы. Сервера нет, поэтому просто показываем сообщение
function sendOrder(event) {
  event.preventDefault();
  const form = event.target;
  const message = document.getElementById("order-message");

  message.textContent = "Спасибо, " + form.elements.name.value + "! Заказ принят. Способ получения: " + form.elements.delivery.value.toLowerCase() + ".";
  message.hidden = false;

  form.reset();
  saveCart({});
  showCart();
  document.getElementById("cart-list").innerHTML = "";
}

// ---------- Запуск ----------

// Проверяем, какая страница открыта, и запускаем нужную функцию
updateCartCount();

if (document.getElementById("popular")) {
  showPopular();
}
if (document.getElementById("catalog")) {
  startCatalog();
}
if (document.getElementById("product")) {
  showProduct();
}
if (document.getElementById("cart-list")) {
  showCart();
  document.getElementById("order-form").addEventListener("submit", sendOrder);
}
