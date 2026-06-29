let products = [];

$(document).ready(function () {

    $.getJSON("data/products.json", function (data) {

        products = data;

        renderProducts(products);

    });

});


function renderProducts(data) {

    $("#product-list").hide();

    $("#product-list").html("");

    data.forEach(product => {

        $("#product-list").append(`

<div class="col-md-4 mb-4">

<div class="card h-100 shadow">

<img src="${product.image}"
class="card-img-top"
height="250">

<div class="card-body">

<h5>${product.name}</h5>

<p class="text-danger">

${Number(product.price).toLocaleString()} đ

</p>

<p>${product.brand}</p>

<input
type="checkbox"
class="compare-check"
data-id="${product.id}">

So sánh

</div>

</div>

</div>

`);

    });

    $("#product-list").fadeIn(700);

}


$("#search").keyup(function () {

    let keyword = $(this).val().toLowerCase();

    let result = products.filter(p =>

        p.name.toLowerCase().includes(keyword) ||

        p.brand.toLowerCase().includes(keyword)

    );

    renderProducts(result);

});