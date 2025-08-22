/**
 * SOBRES CON DINERO 
 * Se tienen N sobres con dinero, cada uno con billetes del mismo valor. De cada sobre se 
 * conoce el valor del billete y la cantidad. Se requiere determinar el total de dinero: a. en cada 
 * sobre, b. entre todos los sobres. 
 * El cliente entrega el siguiente formato para la presentación de la salida: 
 * El sobre Nº1 tiene $50 
 * El sobre Nº2 tiene $40 
 * El sobre Nº3 tiene $400 
 * El sobre Nº4 tiene $150 
 * El total entre todos los sobres es de $640 
 * Se procesaron para este ejemplo 4 sobres: a) 5 billetes de $10, b) 2 de $20, c) 4 de $100 y d) 3 de $50 
*/

import Cl_Sobre from "./Cl_Sobre.js";
import Cl_Total from "./Cl_Total.js";   

let sobre1 = new Cl_Sobre(10, 5); // 50
let sobre2 = new Cl_Sobre(20, 2); // 40
let sobre3 = new Cl_Sobre(100, 4); // 400
let sobre4 = new Cl_Sobre(50, 3); // 150
let total = new Cl_Total(); 

total.procesarSobre(sobre1); // 50
total.procesarSobre(sobre2); // 40
total.procesarSobre(sobre3); // 400
total.procesarSobre(sobre4); // 150

let salida: HTMLElement | null = document.getElementById("salida");
if (salida)
salida.innerHTML += `El sobre Nº1 tiene: ${sobre1.totalSobre()}$` + "<br>",
salida.innerHTML += `El sobre Nº2 tiene: ${sobre2.totalSobre()}$` + "<br>",
salida.innerHTML += `El sobre Nº3 tiene: ${sobre3.totalSobre()}$` + "<br>",
salida.innerHTML += `El sobre Nº4 tiene: ${sobre4.totalSobre()}$` + "<br>",
salida.innerHTML += `El total entre todos los sobres es de: ${total.sumaTotal()}$`

else
    console.log("No se encuentra el elemento");