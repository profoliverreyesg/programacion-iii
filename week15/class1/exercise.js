const estudiantes = [
{
    nombre:"luis",
    edad:30
},
{
    nombre:"maicol",
    edad:25
},
{ nombre:"wilson",
    edad:15

},
{
    nombre:"oliver",
    edad:45
}
]
let suma = 0
estudiantes.forEach(
    estudiante => {
        suma += estudiante.edad

    }
)
console.log(suma / estudiantes.length)

