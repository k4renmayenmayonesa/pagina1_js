const botonSaludo = document.getElementById('saludo');
botonSaludo.addEventListener('click', function () {
    const nombre = prompt('Ingrese su nombre: ');
    const edad = prompt ('Ingrese su edad: ');
    alert('Hola ' + nombre + ' usted tiene ' + edad + ' años.');
})

const areaRectangulo = document.getElementById('area');
areaRectangulo.addEventListener('click', function() {
    const base = prompt('Ingresa la base de tu rectángulo en metros.');
    const altura = prompt('Ingresa la altura de tu rectángulo en metros.');
    area = base*altura;
    alert('El área de tu rectángulo es: ' + area + 'm.');
})
const tema = document.getElementById('tema');
tema.addEventListener('click', function(){
    const tema = prompt('Ingrese su tema de interés.');
    alert('Usted eligió el tema: ' + tema );
    alert('Próximamente tendrá información sobre este tema en su bandeja.');
    
}
)

