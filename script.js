document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const grade = document.getElementById("grade").value;

    const table = document.getElementById("studentTable").getElementsByTagName('tbody')[0];

    const newRow = table.insertRow();
    const nameCell = newRow.insertCell(0);
    const rollCell = newRow.insertCell(1);
    const gradeCell = newRow.insertCell(2);

    nameCell.textContent = name;
    rollCell.textContent = roll;
    gradeCell.textContent = grade;

    document.getElementById("studentForm").reset();
});
