function contactar(producto) {
    let numero = "59172729421";  // Tu número de WhatsApp con el código de Bolivia
    let mensaje = "Hola, estoy interesado en comprar " + producto;
    window.location.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(mensaje);
}