const students = ["Spongebob", "Patrick", "Squidward", "Sandy"];
const studentsUpper = students.map(upperCase);
const studentsLower = students.map(lowerCase);


function upperCase(element) {
    return element.toUpperCase();
}


function lowerCase(element) {
    return element.toLowerCase();
}

/*
console.log(students);
console.log(studentsUpper)
console.log(studentsLower)
*/