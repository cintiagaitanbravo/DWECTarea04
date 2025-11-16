//Array de artículos

const artículos = [
    { nombre: "Air Fryer", descripcion: "articulo para cocinar sin aceite",tipo: "Electrónico", precio: 50},
    { nombre: "Pantalones", descripcion: "prenda de vestir",tipo: "Ropa", precio: 40 },
    { nombre: "Auriculares inalámbricos", descripcion: "articulo para escuchar audio",tipo: "Electrónico", precio: 150},
    { nombre: "Zapatos", descripcion: "articulo para VESTIR",tipo: "Calzado", precio: 60  },
    { nombre: "Iphone 17", descripcion: "dispositivo para Comunicarse", tipo: "Electrónico", precio: 1500},
    { nombre: "Camiseta", descripcion: "prenda de vestir",tipo: "Ropa", precio: 20 }
];

/* Ejercicio 1
 Escribe una función que reciba como parámetro el array de artículos, un tipo de artículo
  (por ejemplo, "Electrónica") y un precio máximo. La función debe devolver un
  array con todos los artículos que pertenezcan a ese tipo y tengan un precio menor o igual al especificado.*/


  //Usamos el método filter para crear un nuevo array con los artículos que cumplen las condiciones dadas.
function filtrarTipoYPrecio(arrayArticulos, tipo, precioMax){
    const resultado = arrayArticulos.filter(articulo => {
        return articulo.tipo === tipo && articulo.precio <= precioMax;
    })
    return resultado;
}


//LLamada a la función y muestra del resultado en consola
console.log("Resultado del filtro:");
console.log(filtrarTipoYPrecio(artículos, "Electrónico", 200));

console.log("Resultado del filtro:");
console.log(filtrarTipoYPrecio(artículos, "Ropa", 40));

console.log("Resultado del filtro:");
console.log(filtrarTipoYPrecio(artículos, "Calzado", 59));


//Ejercicio 2
/* Escribe una función que reciba como parámetro el array de artículos y modifique las 
descripciones de los artículos para que todas las descripciones comiencen con mayúsculas 
y el resto de las letras estén en minúsculas. La función debe devolver el array modificado.*/

//Usamos el método forEach para recorrer cada artículo y modificar su descripcion.

function normalizarDescripcion (arrayArticulos){
    arrayArticulos.forEach(articulo => {
        let descripcion = articulo.descripcion;

        articulo.descripcion =
       descripcion.charAt(0).toUpperCase() + //Primera letra en mayúscula
       descripcion.slice(1).toLowerCase(); //Resto en minúscula
    });
    return arrayArticulos;
}


//Llamada a la función y muestra del resultado en consola
console.log("Array con descripciones normalizadas:");
console.log(normalizarDescripcion(artículos));


//(3) Escribe una función que reciba como parámetro el array de artículos y una cadena.
//  La función debe devolver un array con los artículos que tienen esa cadena en la descripción. 

function filtrarPorDescripcion(arrayArticulos, cadena){
    //Convertimos la cadena a minúsculas para hacer una búsqueda case-insensitive
    const cadenaMinusculas = cadena.toLowerCase();

    //filtramos los articulos

    const resultado = arrayArticulos.filter(articulo => {
        return articulo.descripcion.toLowerCase().includes(cadenaMinusculas);
    });

    return resultado;
}

//Llamada a la función y muestra del resultado en consola
console.log("Artículos que contienen 'vestir' en la descripción:");
console.log(filtrarPorDescripcion(artículos, "vestir"));

console.log("Artículos que contienen 'comunicarse' en la descripción:");
console.log(filtrarPorDescripcion(artículos, "comunicarse"));







//(4) Escribe una función que recibe como parámetro el array y un tipo de artículo, 
// y devuelve un objeto con dos atributos; cantidad y preciomedio. que contendrán la cantidad y el precio medio de los artículos de ese tipo.


function resumenPorTipo(arrayArticulos, tipo){

    const articulosTipos = arrayArticulos.filter(articulo => articulo.tipo === tipo);

    //Cantidad de artículos de ese tipo
    const cantidad = articulosTipos.length;

    //Cálculo del precio medio
    const sumaPrecios = articulosTipos.reduce((acumulador, articulo) => acumulador + articulo.precio, 0);
    const precioMedio = cantidad > 0 ? sumaPrecios / cantidad : 0;

    return { cantidad: cantidad, precioMedio: precioMedio };
}   

//Llamada a la función y muestra del resultado en consola
console.log("Resumen de artículos de tipo 'Electrónico':");
console.log(resumenPorTipo(artículos, "Electrónico"));

console.log("Resumen de artículos de tipo 'Ropa':");
console.log(resumenPorTipo(artículos, "Ropa"));





//(5) Escribe una función que reorganice el array de artículos según el precio, en orden ascendente o descendente (según un parámetro de entrada).


function ordenarPorPrecio(arrayArticulos, orden){
    const arrayOrdenado = arrayArticulos.slice(); //Creamos una copia del array original para no modificarlo

    //Ordenamos el array según el orden especificado
    arrayOrdenado.sort((a, b) => {
        if (orden === "ascendente") {
            return a.precio - b.precio; //Orden ascendente
        } else if (orden === "descendente") {
            return b.precio - a.precio; //Orden descendente
        } else {
            return 0; //Si el orden no es válido, no hacemos ningún cambio
        }
    });
    return arrayOrdenado;
}

//llamadas de pruebas 

console.log ("Artículos ordenados por precio ascendente:");
console.log(ordenarPorPrecio(artículos, "ascendente"));

console.log ("Artículos ordenados por precio descendente:");
console.log(ordenarPorPrecio(artículos, "descendente"));



/*EJERCICIO 2. Define una clase que permita crear objetos de tipo banco con las siguientes características:
(6) Un atributo nombre que pasaremos como parámetro al crear el objetos.(0.25 pto)*/

class Banco {
    constructor(nombre) {
        this.nombre = nombre;
        this.cuentas = []; //Array para almacenar las cuentas del banco
    }

    //Ejercicio 7
    crearCuenta(codigo, saldoInicial = 0){
        //Comprobamos si la cuenta ya existe

        if(this.cuentas[codigo]){
            console.log(`La cuenta con código ${codigo} ya existe.`);
        }else {
            this.cuentas[codigo] = saldoInicial;
            console.log(`Cuenta con código ${codigo} creada con saldo inicial de ${saldoInicial}.`);
        }
    }

/*(8) Actualizar cuenta: Recibe como parámetros el código de cuenta y el ingreso (o extracción en negativo) 
y actualiza el saldo de la cuenta. Mostrará error si la cuenta no existe. */    
    actualizarCuenta(codigo, cantidad){
        if(this.cuentas[codigo] === undefined){
            console.log(`Error: La cuenta con código ${codigo} no existe.`);
        } else {
            this.cuentas[codigo] += cantidad;
            console.log(`Cuenta con código ${codigo} actualizada. Nuevo saldo: ${this.cuentas[codigo]}.`);
        }
    }

/*(9) Eliminar cuenta: Recibe como parámetro el código de cuenta y la elimina.
 Mostrará error si la cuenta no existe o si no tiene saldo 0, indicando cada caso.*/
    eliminarCuenta(codigo){
        if(this.cuentas[codigo] === undefined){
            console.log(`Error: La cuenta con código ${codigo} no existe.`);
        } else if (this.cuentas[codigo] !== 0){
            console.log(`Error: La cuenta con código ${codigo} no puede ser eliminada porque tiene saldo ${this.cuentas[codigo]}.`);
        } else {
            delete this.cuentas[codigo];
            console.log(`Cuenta con código ${codigo} eliminada.`);
        }
    }   

    /*(10) Listar cuentas: Escribe en el documento el nombre del banco y la lista de cuentas con sus saldos de forma similar a la mostrada en la imagen siguiente. 
Realiza 3 llamadas al método para crear cuentas, y una llamada a cada uno de los otros métodos para demostrar su funcionamiento..*/

    listarCuentas(){
        console.log(`Banco: ${this.nombre}`);
        for (let codigo in this.cuentas){
            console.log(`Cuenta: ${codigo}, Saldo: ${this.cuentas[codigo]}`);
        }
    } 


}   

//EJERCICIO 6
//Crear un objeto en ejemplo
const miBanco = new Banco("Banco de ejercicio 6");

//Mostrar el objeto en consola
console.log("Nombre del Banco:");
console.log(miBanco.nombre);

console.log("Cuentas iniciales:");
console.log(miBanco.cuentas);



/*(7) Crear cuenta: Recibe como parámetros el código de cuenta y el saldo inicial
 (por defecto tomará el valor 0 si no se pasa el parámetro).*/



const nuevoBanco = new Banco ("Banco Cuentas");

//Crear cuentas de prueba
nuevoBanco.crearCuenta("12345", 1000);
nuevoBanco.crearCuenta("67890");
nuevoBanco.crearCuenta("54321", 2500);
nuevoBanco.crearCuenta("09876", 750);
nuevoBanco.crearCuenta("12345", 500); //Intento de crear una cuenta que ya existe

//Mostrar las cuentas del banco
console.log("Cuentas del banco después de crear cuentas:");
console.log(nuevoBanco.cuentas);



//actualizar cuenta de prueba ejercicio 8
nuevoBanco.actualizarCuenta("12345", -1000); //Ingreso de 500
nuevoBanco.actualizarCuenta("67890", -200); //Extracción de 200
nuevoBanco.actualizarCuenta("09876", -750); //Intento de actualizar cuenta que no existe

//Mostrar las cuentas del banco después de las actualizaciones
console.log("Cuentas del banco después de actualizar cuentas:");
console.log(nuevoBanco.cuentas);


//Eliminar cuenta de prueba ejercicio 9
nuevoBanco.eliminarCuenta("54321"); //Intento de eliminar cuenta con saldo positivo
nuevoBanco.eliminarCuenta("12345"); //Eliminación de cuenta con saldo 0
nuevoBanco.eliminarCuenta("67890"); //Intenta eliminar con saldo negativo
nuevoBanco.eliminarCuenta("09876"); //Eliminación de cuenta con saldo 0



//Listar cuentas ejercicio 10
console.log("Listado de cuentas del banco:");
nuevoBanco.listarCuentas();