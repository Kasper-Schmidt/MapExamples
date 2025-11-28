const persons = [
    { name: "Kasper", alder: 27, hobby: "Trading" },
    { name: "Maja", alder: 26, hobby: "Arbejde" },
    { name: "Anita", alder: 22, hobby: "Drik" },
    { name: "Kamila", alder: 24, hobby: "Sylvester" },
  
];

const infoMap = persons.map(getNames)

function getNames(element) {
   return {
    name: element.name,
    hobby: element.hobby
   }

    // En anden mulighed
    // return `${element.name} og personens hobby er: ${element.hobby}`;
}

// console.log(infoMap)