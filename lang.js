function cambiarTexto(id, texto) {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.innerHTML = texto;
    }

}

let idioma = "es";

function cambiarIdioma() {

    if (idioma === "es") {

        cambiarTexto("titulo", "Visit Costa Rica");
        cambiarTexto("titulo2", "Where can you go?");
        cambiarTexto("titulo3", "Plan you trip!!");

        cambiarTexto("descripcion",
            "Explore its biodiversity and meet its people. <strong>Pura Vida!</strong>");

        cambiarTexto("descripcion2",
            "Places to enjoy nature, food and the warm hospitality of Costa Rica.");

        cambiarTexto("descripcion3",
            "Explore the places you can go to visit");    
        
        cambiarTexto("descripcion4",
            "If you need more information about our country, you can contact us.");

        cambiarTexto("descripcion5",
            "We can help you!!");

        cambiarTexto("menu1",
            'Principal Menu <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu2",
            'Explore <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu3",
            'Where to Go <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu4",
            'Plan Your Trip <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu5",
            'Contact Us <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("siguenos", "Follow Us");

        cambiarTexto("finaldepagina",
            "© 2026 Visit Costa Rica | All rights reserved.");

        idioma = "en";

    } else {

        cambiarTexto("titulo", "Visita Costa Rica");
        cambiarTexto("titulo2", "¿A dónde ir?");
        cambiarTexto("titulo3","Planea tu viaje!!");

        cambiarTexto("descripcion",
            "Explora su biodiversidad y conoce su gente. <strong>¡Pura Vida!</strong>");

        cambiarTexto("descripcion2",
            "Localidades donde ir para disfrutar de la naturaleza, comida y calidez humana de Costa Rica.");

        cambiarTexto("descripcion3",
            "Explora los lugares donde puedes ir a visitar");

        cambiarTexto("descripcion4",
            "Si necesitas más información sobre nuestro país, puedes ponerte en contacto con nosotros.");

        cambiarTexto("descripcion5",
            "Nosotros te ayudamos!!");    

        cambiarTexto("menu1",
            'Pagina Principal <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu2",
            'Explorar <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu3",
            'A dónde ir <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu4",
            'Planea tu viaje <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("menu5",
            'Contáctanos <i class="fa-solid fa-chevron-down"></i>');

        cambiarTexto("siguenos", "Síguenos en nuestras redes sociales");

        cambiarTexto("finaldepagina",
            "© 2026 Visita Costa Rica | Todos los derechos reservados.");

        idioma = "es";
    }
}