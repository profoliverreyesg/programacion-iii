const calificaciones = [85, 98, 80, 100];

let suma = 0;

calificaciones.forEach(calificacion => {
    suma += calificacion;
});

let longitudDelArreglo = calificaciones.length

const promedio = suma / longitudDelArreglo

console.log(promedio)
