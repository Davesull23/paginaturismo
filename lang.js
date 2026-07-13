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

        cambiarTexto("historia",
         "History of Costa Rica");

        cambiarTexto("historia1",
         "Costa Rica is renowned for its peace, biodiversity, and commitment to nature conservation.Learn about some of the most important events that have shaped the country's history.");
        
        cambiarTexto("historia2","Arrival of Christopher Columbus");

        cambiarTexto("historia3","Christopher Columbus arrived on the Caribbean coast of Costa Rica during his fourth voyage to the American continent.");

        cambiarTexto("historia4","Independece");

        cambiarTexto("historia5","Costa Rica gained its independence from Spain on September 15, 1821, along with the rest of Central America.");
        
        cambiarTexto("historia6","Abolition of the Army");

        cambiarTexto("historia7","After the civil war, Costa Rica abolished its army and allocated those resources to education and health.");
        
        cambiarTexto("historia8","Sustainable Destination");
        
        cambiarTexto("historia9","Costa Rica is a world leader in ecotourism and protects approximately a quarter of its territory through national parks and protected areas.");
        
        cambiarTexto("historia10","Current Events");

        cambiarTexto("explora1"," Some of our destinations ");

        cambiarTexto("explora2"," Beaches ");

        cambiarTexto("explora3","Volcanos");

        cambiarTexto("explora4","Chirripo National Park");

        cambiarTexto("explora5","Cloud Forest Monteverde");

        cambiarTexto("explora6","National Park Barra Honda");

        cambiarTexto("explora7","Nauyaca Waterfalls");

        cambiarTexto("planea1"," Plan your trip to Costa Rica ");

        cambiarTexto("planea2"," Discover everything you need for an unforgettable experience in Costa Rica ");

        cambiarTexto("planea3"," Best time to travel ");

        cambiarTexto("planea4"," The dry season (December to April) is ideal for enjoying beaches and outdoor activities.");

        cambiarTexto("planea5"," Getting there ");

        cambiarTexto("planea6"," The main international airports are Juan Santamaría (San José) and Daniel Oduber (Liberia).");

        cambiarTexto("planea7"," Transportation ");

        cambiarTexto("planea8"," You can rent a car, use local buses, or book guided tours.");

        cambiarTexto("planea9"," Accommodation ");

        cambiarTexto("planea10"," Find hotels, cabins, eco-lodges, and resorts for every budget. ");

        cambiarTexto("planea11"," What to pack ");

        cambiarTexto("planea12"," Pack light clothing, a raincoat, comfortable shoes, sunscreen, and insect repellent..");

        cambiarTexto("planea13"," Suggested itinerary ");

        cambiarTexto("planea14"," Combine volcanoes, beaches, cloud forests, and national parks during your visit. ");

        cambiarTexto("descmapa"," Explore Costa Rica");

        cambiarTexto("descmapa1"," Click on a region to discover its main tourist attractions.");

        cambiarTexto("moneda"," Currency and Payment Methods");

        cambiarTexto("moneda1"," The official currency is the Costa Rican Colón (CRC ₡). However, many businesses also accept US dollars.");

        cambiarTexto("moneda2 "," ✔ Visa and Mastercard.");

        cambiarTexto("moneda3 "," ✔ Cash payments.");

        cambiarTexto("moneda4"," ✔ ATMs throughout the country.");

        cambiarTexto("moneda5"," ✔ SINPE Móvil available for residents.");

        cambiarTexto("requisito"," Entry Requirements");

        cambiarTexto("requisito1"," ✔ Valid passport. ");

        cambiarTexto("requisito2"," ✔ Some countries require a visa.");

        cambiarTexto("requisito3"," ✔ Onward ticket. ");

        cambiarTexto("requisito4"," ✔ Proof of sufficient funds when required.");

        cambiarTexto("requisito5"," ✔ Check immigration requirements before traveling.");

         cambiarTexto("contacto"," Information");

         cambiarTexto("horario"," Monday to Friday");

         cambiarTexto("enviamen "," Send a message");

         cambiarTexto("nomb","Full Name");

         cambiarTexto("corr","Email");

         cambiarTexto("telf","Telephone");

         cambiarTexto("mensa"," Write your message");

         cambiarTexto("envmensa","Send message");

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
            
         cambiarTexto("historia",
         "Historia de Costa Rica");

        cambiarTexto("historia1","Costa Rica es reconocida por su paz, su biodiversidad y su compromiso con la conservación de la naturaleza.Conoce algunos de los acontecimientos más importantes que han marcado la historia del país.");

        cambiarTexto("historia2","Llegada de Cristóbal Colón");

        cambiarTexto("historia3","Cristóbal Colón llegó a la costa caribeña de Costa Rica durante su cuarto viaje al continente americano.");

        cambiarTexto("historia4","Independencia");

        cambiarTexto("historia5","Costa Rica obtuvo su independencia de España el 15 de septiembre de 1821, junto con el resto de Centroamérica.");
        
        cambiarTexto("historia6","Abolición del Ejército");

        cambiarTexto("historia7","Después de la guerra civil, Costa Rica abolió el ejército y destinó esos recursos a la educación y la salud.");
        
        cambiarTexto("historia8","Destino sostenible");
        
        cambiarTexto("historia9","Costa Rica es líder mundial en ecoturismo y protege aproximadamente una cuarta parte de su territorio mediante parques nacionales y áreas protegidas.");
        
        cambiarTexto("historia10","Actualidad");

        cambiarTexto("explora1"," Algunos de nuestros destinos ");

        cambiarTexto("explora2"," Playas ");

        cambiarTexto("explora3","Volcanes");

        cambiarTexto("explora4","Parque Nacional Chirripo");

        cambiarTexto("explora5","Bosque Nuboso Monteverde");

        cambiarTexto("explora6","Parque Nacional Barra Honda");

        cambiarTexto("explora7","Cataratas Nauyaca");

        cambiarTexto("planea1"," Planea tu viaje a Costa Rica");

        cambiarTexto("planea2"," Descubre todo lo que necesitas para disfrutar de una experiencia inolvidable en Costa Rica ");

        cambiarTexto("planea3"," Mejor epoca para viajar");

        cambiarTexto("planea4"," La temporada seca (diciembre a abril) es ideal para disfrutar de playas y actividades al aire libre.");

        cambiarTexto("planea5"," Cómo llegar");

        cambiarTexto("planea6"," Los principales aeropuertos internacionales son Juan Santamaría (San José) y Daniel Oduber(Liberia).");

        cambiarTexto("planea7"," Transporte");

        cambiarTexto("planea8"," Puedes alquilar un vehículo, utilizar autobuses nacionales o contratar tours guiados.");

        cambiarTexto("planea9"," Alojamiento");

        cambiarTexto("planea10"," Encuentra hoteles, cabinas, eco-lodges y resorts para todos los presupuestos.");

        cambiarTexto("planea11"," Qué llevar");

        cambiarTexto("planea12"," Lleva ropa ligera, impermeable, zapatos cómodos, protector solar y repelente para insectos.");

        cambiarTexto("planea13"," Itinerario sugerido");

        cambiarTexto("planea14"," Combina volcanes, playas, bosques nubosos y parques nacionales durante tu visita.");
        
        cambiarTexto("descmapa"," Explora Costa Rica");

        cambiarTexto("descmapa1"," Haz clic sobre una región para descubrir sus principales atractivos turísticos.");

        cambiarTexto("moneda"," Moneda y formas de pago ");

        cambiarTexto("moneda1"," La moneda oficial es el Colón Costarricense (CRC ₡). Sin embargo, muchos comercios también aceptan dólares estadounidenses..");

        cambiarTexto("moneda2 "," ✔ Tarjetas Visa y Mastercard. ");

        cambiarTexto("moneda3 "," ✔ Pago con efectivo.");

        cambiarTexto("moneda4"," ✔ Cajeros automáticos en todo el país. ");

        cambiarTexto("moneda5"," ✔ SINPE Móvil disponible para residentes. ");

        cambiarTexto("requisito"," Requisitos de ingreso ");

        cambiarTexto("requisito1"," ✔ Pasaporte vigente. ");

        cambiarTexto("requisito2"," ✔ Algunos países requieren visa. ");

        cambiarTexto("requisito3"," ✔ Boleto de salida del país. ");

        cambiarTexto("requisito4"," ✔ Demostrar solvencia económica cuando sea requerido. ");

        cambiarTexto("requisito5"," ✔ Revisar los requisitos migratorios antes de viajar. ");

         cambiarTexto("contacto"," Informacion");

         cambiarTexto("horario","Lunes a Viernes ");

         cambiarTexto("enviamen "," Envianos un mensaje");

         cambiarTexto("nomb"," Nombre completo");

         cambiarTexto("corr","Correo electronico");

         cambiarTexto("telf","Telefono");

         cambiarTexto("mensa"," Escribe tu mensaje");

         cambiarTexto("envmensa","Enviar mensaje");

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