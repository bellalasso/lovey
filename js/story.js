/*
  AQUÍ VIVE TODA LA HISTORIA.
  Para cambiar una frase, un año, una foto o el orden de las fotos, edita solo este archivo.

  - caption:  la frase del hoyo (en inglés, como la pediste).
  - photos:   las fotos del hoyo, en el orden en que aparecen (la primera es la de arriba).
              src = ruta de la foto dentro de la carpeta "photos".
              w y h = ancho y alto en píxeles de la foto (sirven para reservar el espacio).
              alt = descripción corta de la foto, para lectores de pantalla.
*/
window.STORY = {
  // El mensaje del hoyo 1
  message: {
    date: "25 de diciembre de 2017",
    text: "Hola, soy Mari, ¿cómo estás? Me pasaron tu número."
  },

  // Los hoyos 1 al 9 (2017 a 2025)
  holes: [
    {
      year: 2017,
      caption: "It all began with one message from a stranger, and I had no idea it would change everything.",
      isMessage: true
    },
    {
      year: 2018,
      caption: "Then came the distance: long nights, small screens, and a love that learned how to wait.",
      photos: [
        { src: "photos/2018-a.jpg", w: 665, h: 1182, alt: "Las dos riendo, abrazadas entre almohadas, en blanco y negro" }
      ]
    },
    {
      year: 2019,
      caption: "Not every chapter was easy, but we never stopped reaching for each other.",
      photos: [
        { src: "photos/2019-a.jpg", w: 1280, h: 1079, alt: "Dos manos entrelazadas bajo un cielo azul con palmeras" }
      ]
    },
    {
      year: 2020,
      caption: "Slowly, the miles got smaller and the moments got bigger.",
      photos: [
        { src: "photos/2020-a.jpg", w: 665, h: 1182, alt: "Frente con frente, con luz turquesa y naranja" }
      ]
    },
    {
      year: 2021,
      caption: "You showed me that home isn't a place, sweet pea. It's wherever we are together.",
      photos: [
        { src: "photos/2021-a.jpg", w: 768, h: 1024, alt: "Manos entrelazadas hacia el cielo azul y, en el antebrazo, un tatuaje circular que dice libertad, empatía, amor" }
      ]
    },
    {
      year: 2022,
      caption: "So we built our own world, one adventure at a time.",
      photos: [
        { src: "photos/2022-a.jpg", w: 949, h: 1280, alt: "Las dos con gorros frente a un estanque nevado de Central Park y los edificios de Nueva York" }
      ]
    },
    {
      year: 2023,
      caption: "Every city, every season, we kept finding our rhythm.",
      photos: [
        { src: "photos/2023-a.jpg", w: 665, h: 1182, alt: "Selfie en el espejo del cuarto, con una luz morada de neón" },
        { src: "photos/2023-b.jpg", w: 768, h: 1024, alt: "Un beso en la mejilla en una terraza, con una gorra de SCAD Golf" }
      ]
    },
    {
      year: 2024,
      caption: "Look how far we've come, my little angel, from a text message to the whole world.",
      photos: [
        { src: "photos/2024-a.jpg", w: 1024, h: 1280, alt: "Día de graduación en FIU: ella con su diploma y su estola, abrazadas" },
        { src: "photos/2024-b.jpg", w: 720,  h: 1280, alt: "Selfie bajo el Ángel de la Independencia, en Ciudad de México" },
        { src: "photos/2024-c.jpg", w: 960,  h: 1280, alt: "Abrazadas en un globo aerostático sobre Teotihuacán, con globos en el cielo" },
        { src: "photos/2024-d.jpg", w: 724,  h: 1086, alt: "Corriendo de la mano por la playa al atardecer, con un ramo de flores" }
      ]
    },
    {
      year: 2025,
      caption: "And somehow, with every year, I only fall deeper.",
      photos: [
        { src: "photos/2025-a.jpg", w: 768,  h: 1024, alt: "Las dos con esquís sobre la nieve" },
        { src: "photos/2025-b.jpg", w: 1280, h: 1115, alt: "Frente a las cataratas del Niágara en invierno" },
        { src: "photos/2025-c.jpg", w: 768,  h: 1024, alt: "Recostadas en el pasto de un parque, sonriendo" },
        { src: "photos/2025-d.jpg", w: 724,  h: 1086, alt: "De espaldas frente a un atardecer rosa sobre el skyline de Nueva York" }
      ]
    }
  ],

  // El hoyo en uno (2026)
  finale: {
    year: 2026,
    lead: "Lovey, after nine years, there's only one thing left to say…",
    message: "There will never be a day when I don't love you more than life itself.",
    photo: { src: "photos/2026-a.jpg", w: 665, h: 1182, alt: "Selfie en un espejo grande con luz roja, abrazadas en el sofá" },
    signoff: "Feliz aniversario, lovey."
  },

  // La canción
  song: {
    id: "0AR56gESaWxo357s1VXXN6",
    title: "Feliz me siento",
    artist: "Gunda Merced y su Salsa Fever",
    startAt: 55
  }
};
