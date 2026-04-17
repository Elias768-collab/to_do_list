function addTask() {
    let task = document.getElementById("task").value;

    let li = document.createElement("li");
    li.innerText = task;

    if (task === "") {
        alert("The field can't be left empty");
        return;
    }

    li.onclick = function () {
        li.remove();
    };

    document.getElementById("list").appendChild(li);

    document.getElementById("list").value = "";
}