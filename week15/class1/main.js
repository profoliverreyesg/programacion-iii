// // let salary = 55000;

// // console.log(`Salario: ${salary}`);

// const calificaciones = [85, 98, 80, 100];

// let suma = 0;

// calificaciones.forEach(calificacion => {
//     suma += calificacion;
// });

// console.log(`Suma de calificaciones: ${suma}`);

// const promedio = suma / calificaciones.length;

// console.log(`Promedio de calificaciones: ${promedio}`);


// const estudiante = {
//     nombre: "Wilson",
//     edad: 20,
//     calificaciones: [85, 98, 80, 100]
// };


const estudiantes = [
    {
        nombre: "Wilson",
        edad: 20,
        calificaciones: [85, 98, 80, 100]
    },
    {
        nombre: "Luis",
        edad: 20,
        calificaciones: [90, 95, 88, 92]
    },
    {
        nombre: "Maicol",
        edad: 16,
        calificaciones: [88, 76, 92, 85]
    },
    {
        nombre: "Lourdgeny",
        edad: 20,
        calificaciones: [95, 98, 100, 97]
    },
    {
        nombre: "Odiver",
        edad: 21,
        calificaciones: [80, 85, 88, 90]
    }
];


const calcularPromedio = (calificaciones) => {
    let suma = 0;
    calificaciones.forEach(calificacion => {
        suma += calificacion;
    });
    return suma / calificaciones.length;
};

estudiantes.forEach(estudiante => {
    const promedio = calcularPromedio(estudiante.calificaciones);
    console.log(`Estudiante: ${estudiante.nombre}, Promedio: ${promedio}`);
});
