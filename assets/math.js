// define el evento que se ejecutara una vez que se carguen los elementos
document.addEventListener("DOMContentLoaded", function(){

    // Define una constante que corresponde al elemento del bot ouyeah
    const okBtn = document.getElementById("okBtn");



    // Al boton le asigna un evento click
    okBtn.addEventListener("click", function(){

        var value1 = parseFloat(document.getElementById("value1").value);
        var value2 = parseFloat(document.getElementById("value2").value);

        if(isNaN(value1) || isNaN(value2)){
            alert("Introduce solamente valores numericos ostia")
            return;
        }
        var result = value1 + value2;
        alert("La suma es " + result);

    })

})
