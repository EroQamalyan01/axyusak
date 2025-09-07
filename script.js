const student1 = {
    anun: "Արամ",
    azganun: "Արամյան",
    hayranun: "Անդո",
    tariq:25,
    mail: "aramaramyan@mail.ru",
    qaxaq:"Էջմիածին",
    hamar:+374123456789,
};
  
const student2 = {
    anun: "Համո",
    azganun: "Պողոսյան",
    hayranun: "Պողոս",
    tariq: 50,
    mail: "hamo@mail.ru",
    qaxaq:"Դիլիջան",
    hamar:+374123456789,
};
const student3 = {
    anun: "Վարդան",
    azganun: "Վարդանյան",
    hayranun: "Կարո",
    tariq:  24,
    mail: "vardan@mail.ru",
    qaxaq:"Իջևան",
    hamar: +374123456789,
};
  
const student4 = {
    anun: "Գագո",
    azganun: "Հովակիմյան",
    hayranun: "Միշա",
    tariq: 22,
    mail: "gago@mail.ru",
    qaxaq:"Օշական",
    hamar:+374123456789,
};

const student5 = {
    anun: "Անուշ",
    azganun: "Հրանտ",
    hayranun: "Վահան",
    tariq: 42,
    mail: "anush@mail.ru",
    qaxaq: "Նոյեմբերյան",
    hamar: +374123456789,
};

const student6 = {
    anun: "Ալեքս",
    azganun: "Գրիգորյան",
    hayranun: "Արամ",
    tariq: 63,
    mail: "alex@mail.ru",
    qaxaq: "Երևան",
    hamar:+374123456789,
};


const students = [student1, student2, student3, student4, student5, student6];

const tbody = document.getElementById("table");

students.forEach(student => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.anun}</td>
      <td>${student.azganun}</td>
      <td>${student.hayranun}</td>
      <td>${student.tariq}</td>
      <td>${student.mail}</td>
      <td>${student.qaxaq}</td>
      <td>${student.hamar}</td>
    `;
  
    tbody.appendChild(row);
});



const kochak = document.getElementById("fon");

kochak.addEventListener("click", () => {
  document.body.classList.toggle("sev");

  if (document.body.classList.contains("sev")) {
    kochak.textContent = "Սպիտակ ֆոն";
  } else {
    kochak.textContent = "Սև ֆոն";
  }
});