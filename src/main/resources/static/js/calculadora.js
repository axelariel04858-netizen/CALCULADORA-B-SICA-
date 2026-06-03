//progrmamamos algo semejante
function suma(){
    //document = pagina = documentos cientificos
let n1=document.getElementById("n1").value;
let n2=document.getElementById("n2").value;
// + es concatenar
let resultado = parseInt(n1) +parseInt (n2);
//accedemos al parrafo que tiene id=resultado y modificamos el contenedor
document.getElementById("resultado").innerHTML="resultado: "+ resultado;
}
function resta(){
    let n1=document.getElementById("n1").value;
    let n2=document.getElementById("n2").value;
// + es concatenar
    let resultado = parseInt(n1) -parseInt (n2);
//accedemos al parrafo que tiene id=resultado y modificamos el contenedor
    document.getElementById("resultado").innerHTML="resultado: "+ resultado;
}
function multiplicacion(){
    let n1=document.getElementById("n1").value;
    let n2=document.getElementById("n2").value;
// + es concatenar
    let resultado = parseInt(n1) *parseInt (n2);
//accedemos al parrafo que tiene id=resultado y modificamos el contenedor
    document.getElementById("resultado").innerHTML="resultado: "+ resultado;
}
function division(){
    let n1 = document.getElementById("n1").value;
    let n2 = document.getElementById("n2").value;
    if (parseInt(n2) === 0) {
        document.getElementById("resultado").innerHTML = "No se puede dividir entre cero.";
        return;
    }
    let resultado = parseInt(n1) / parseInt(n2);
    document.getElementById("resultado").innerHTML = "resultado: " + resultado;
}