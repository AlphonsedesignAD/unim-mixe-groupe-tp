let currentPage = 1;

function nextPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("page" + page).classList.add("active");
    currentPage = page;
    updateProgress();
}

function updateProgress() {
    let percent = ((currentPage - 1) / 6) * 100;
    document.getElementById("progressBar").style.width = percent + "%";
}

function toggleAccept() {
    const checkbox = document.getElementById("accept");
    const button = document.getElementById("acceptBtn");

    button.disabled = !checkbox.checked;
    button.classList.toggle("disabled", !checkbox.checked);
}

function saveStudents() {
    const students = document.getElementById("students").value
        .split("\n").map(s => s.trim()).filter(s => s);
    if (!students.length) return alert("Ajoutez des étudiants.");
    sessionStorage.setItem("students", JSON.stringify(students));
    nextPage(4);
}

function saveGroups() {
    const num = document.getElementById("numGroups").value;
    sessionStorage.setItem("numGroups", num);
    const students = JSON.parse(sessionStorage.getItem("students"));
    const select = document.getElementById("leaders");
    select.innerHTML = "";
    students.forEach(s => {
        select.innerHTML += `<option>${s}</option>`;
    });
    nextPage(5);
}

function saveLeaders() {
    const selected = Array.from(document.getElementById("leaders").selectedOptions).map(o => o.value);
    sessionStorage.setItem("leaders", JSON.stringify(selected));
    showSummary();
    nextPage(6);
}

function showSummary() {
    const students = JSON.parse(sessionStorage.getItem("students"));
    const num = sessionStorage.getItem("numGroups");
    const leaders = JSON.parse(sessionStorage.getItem("leaders"));

    document.getElementById("summary").innerHTML = `
        <p><strong>Étudiants :</strong> ${students.length}</p>
        <p><strong>Groupes :</strong> ${num}</p>
        <p><strong>Chefs :</strong> ${leaders.join(", ")}</p>
    `;
}

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function generateGroups() {
    const students = JSON.parse(sessionStorage.getItem("students"));
    const num = parseInt(sessionStorage.getItem("numGroups"));
    const leaders = JSON.parse(sessionStorage.getItem("leaders"));

    let remaining = students.filter(s => !leaders.includes(s));
    shuffle(remaining);

    let groups = Array.from({length: num}, () => []);
    leaders.forEach((l, i) => { if(i < num) groups[i].push("👑 " + l); });
    remaining.forEach((s,i) => groups[i%num].push(s));

    let result = document.getElementById("result");
    result.innerHTML = "";

    groups.forEach((g,i)=>{
        result.innerHTML += `
            <div class="group">
                <h3>Groupe ${i+1}</h3>
                <ul>${g.map(m=>`<li>${m}</li>`).join("")}</ul>
            </div>`;
    });

    nextPage(7);
}