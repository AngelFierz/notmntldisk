// define el evento que se ejecutara una vez que se carguen los elementos
document.addEventListener("DOMContentLoaded", function(){

    // Define una constante que corresponde al elemento del bot ouyeah
    const okButton = document.getElementById("okButton");



    // Al boton le asigna un evento click
    okButton.addEventListener("click", function(){
        var name = document.getElementById("yourName");

        // MueSstra una alerta del navegador ooodiosmio!!!!!!!!!!!!!!!!
        alert("Hola " + name.value);
    })

})
