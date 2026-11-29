
let cart = [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();

    alert(name + " added to cart!");
}

function updateCart() {
    let cartItems = document.getElementById("cart-items");
    let total = 0;

    document.getElementById("cart-count").innerText =
        cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = "";

        cart.forEach((item, index) => {
            total += item.price;

            cartItems.innerHTML += `
                <div class="cart-item">
                    ${item.name} - ₹${item.price}
                    <button onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            `;
        });
    }

    document.getElementById("total").innerText = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = cart.reduce((sum, item) =>
        sum + item.price, 0);

    alert("Order placed successfully!\nTotal Amount: ₹" + total);

    cart = [];
    updateCart();
}

// Search Books
document.getElementById("search").addEventListener("input",
    function() {

        let searchValue = this.value.toLowerCase();

        let books = document.querySelectorAll(".book");

        books.forEach(book => {
            let bookName =
                book.querySelector("h3").innerText.toLowerCase();

            if (bookName.includes(searchValue)) {
                book.style.display = "block";
            } else {
                book.style.display = "none";
            }
        });
    }
);
