function createTable() {
    //Write your code here
  const rn = prompt("Input number of rows");
    const cn = prompt("Input number of columns");

    const rows = Number(rn);
    const columns = Number(cn);

    if (
        rn === null ||
        cn === null ||
        rn.trim() === "" ||
        cn.trim() === "" ||
        isNaN(rows) ||
        isNaN(columns)
    ) {
        return;
    }

    if (rows <= 0 || columns <= 0) {
        alert("Please enter positive numbers");
        return;
    }

    if (!Number.isInteger(rows) || !Number.isInteger(columns)) {
        return;
    }

    const table = document.getElementById("myTable");

    table.innerHTML = "";

    for (let i = 0; i < rows; i++) {
        const row = document.createElement("tr");

        for (let j = 0; j < columns; j++) {
            const cell = document.createElement("td");
            cell.textContent = `Row-${i} Column-${j}`;
            row.appendChild(cell);
        }

        table.appendChild(row);
    }
}
