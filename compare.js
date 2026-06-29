let selected = [];


document.addEventListener("change", function (e) {

    if (e.target.classList.contains("compare-check")) {

        const id = Number(e.target.dataset.id);

        if (e.target.checked) {

            if (selected.length >= 2) {

                alert("Chỉ được chọn tối đa 2 sản phẩm");

                e.target.checked = false;

                return;
            }

            selected.push(id);

        }

        else {

            selected = selected.filter(x => x != id);

        }

    }

});



document.getElementById("compareBtn").onclick = function () {

    if (selected.length != 2) {

        alert("Hãy chọn đúng 2 sản phẩm");

        return;

    }

    const p1 = products.find(x => x.id == selected[0]);

    const p2 = products.find(x => x.id == selected[1]);

    let table = document.createElement("table");

    table.className = "table table-bordered";

    table.innerHTML = `

<tr>

<th>Thuộc tính</th>

<th>${p1.name}</th>

<th>${p2.name}</th>

</tr>

<tr>

<td>Hãng</td>

<td>${p1.brand}</td>

<td>${p2.brand}</td>

</tr>

<tr>

<td>RAM</td>

<td>${p1.ram}</td>

<td>${p2.ram}</td>

</tr>

<tr>

<td>Bộ nhớ</td>

<td>${p1.rom}</td>

<td>${p2.rom}</td>

</tr>

<tr>

<td>Màn hình</td>

<td>${p1.screen}</td>

<td>${p2.screen}</td>

</tr>

<tr>

<td>Giá</td>

<td>${Number(p1.price).toLocaleString()}đ</td>

<td>${Number(p2.price).toLocaleString()}đ</td>

</tr>

`;

    document.getElementById("compareTable").innerHTML = "";

    document.getElementById("compareTable").appendChild(table);

    const modal = new bootstrap.Modal(document.getElementById("compareModal"));

    modal.show();

}