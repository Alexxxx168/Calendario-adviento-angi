/* =====================================================================
   CONTENIDO DEL CALENDARIO  ·  Este es el único archivo que necesitas editar
   ---------------------------------------------------------------------
   • En los textos puedes usar {her} (su nombre) y {me} (tu nombre).
   • Fotos  → carpeta /photos   (ej. "photos/dia02.jpg")
   • Música → carpeta /music    (ej. "music/dia03.mp3")
   • Videos → carpeta /videos   (ej. "videos/dia09.mp4") o un id de YouTube
   • Si una foto no existe, se muestra un marcador bonito en su lugar.
   • Tipos de día: letter · photo · vinyl · coupon · reasons · quiz · video · story
   ===================================================================== */
window.ADVENT = {

  settings: {
    previewAll: false,             // <-- PON EN true PARA PROBAR TODO, Y EN false ANTES DE SUBIR
    simulateDate: "",              // Opcional para probar fechas: ej. "2026-12-08" o "2026-12-25" (vacío = fecha real)
    herName: "Angelina",           // Cómo aparece su nombre
    fromName: "Alex",              // Tu nombre (firma de las cartas)
    title: "Calendario de Adviento",
    year: 2026,                    // Año del calendario (diciembre de este año)
    since: "2026-11-08",           // Fecha en que empezaron (para el contador del día 8)
    allowPastDays: true,           // true = si un día se le pasa, aún puede abrirlo después
    photoFilter: "none",           // "none" | "sepia" | "bw"  (efecto vintage en las polaroids)
    whatsapp: "",                  // Opcional: tu número con código de país, ej. "50588881234"
                                   //   → los vales se canjean abriendo un WhatsApp contigo
    previewKey: "preview"          // Para probar: tu-web.vercel.app/?preview=preview
  },

  days: [

    /* ---------- 1 ---------- */
    { type: "letter", title: "El comienzo de diciembre",
      text: [
        "Hola {her} de mi corazón, estuve pensando en algo que leí de que las cosas \"pasan por algo\" dice la gente y me encanta pensar que es así, que Dios, que el universo, que algo nos vio y esperó el momento correcto para juntarnos, que vio que necesitábamos al otro y nos dio la oportunidad de estar juntos.",
        "Solo te quiero recordar que te amo, que siempre me ha costado expresarme pero con vos se vuelve sencillo, espero que te sientas amada de la manera que siempre soñaste, espero estar siendo un buen novio.",
        "Hoy empieza diciembre y quise hacerte este pequeño rincón para recordarte cuánto te quiero y que sepas que siempre estoy pensando en amarte más."
      ],
      signature: "Con todo mi amor,\n{me}"
    },

    /* ---------- 2 ---------- */
    { type: "vinyl", title: "Nuestra canción",
      song: "Ojos color sol", artist: "Calle 13 ft. Silvio Rodríguez",
      lyrics: "Cada vez que suena esta canción\nme acuerdo de vos pq es la que te cante cada vez que sonaba en nuestras llamadas",
      photo: "./assets/img/foto2.jpeg",
      audio: "./assets/music/Ojos.mp3",
      note: "Suena y solo pienso en tus ojos y en tu hermosa sonrisa y de lo bien que se siente estar contigo, recuerdo nuestras primeras llamadas jugando a ordenar una biblioteca, poner música y que ambos cantáramos, hablar hasta quedarnos dormidos y sentir esa paz que nunca había sentido antes, te amo muchísimo."
    },

    /* ---------- 3 ---------- */
    { type: "coupon", title: "Cuponessssssss",
      coupon: "Válido para una besuqueada de 3 horas (y un abrazo sin soltarnos)",
      terms: "Sin interrupciones, sin prisas y con derecho a repetir cuando se acabe el tiempo · Canjeable en cualquier momento del día"
    },

    /* ---------- 4 ---------- */
    { type: "reasons", title: "3 cosas que amo de ti",
      reasons: [
        "Tu forma tan auténtica de ser y cómo logras hacerme reír incluso cuando estoy distraído.",
        "La paz que siento cuando estamos juntos hablando de cualquier tontería.",
        "Cómo iluminas mis días sin siquiera intentarlo."
      ],
      finale: "Siempre tuyo, {me}"
    },

    /* ---------- 5 ---------- */
    { type: "photo", title: "Un recuerdo favorito",
      photos: [{ src: "./assets/img/nosotros.jpeg", caption: "Un recuerdo favorito" }],
      note: "De esos momentos que quisiera guardar en un frasco para volver a vivirlos una y otra vez."
    },

    /* ---------- 6 ---------- */
    { type: "letter", title: "Recordatorio diario",
      text: [
        "No importa qué tan largo o complicado haya sido el día, saber que te tengo en mi vida siempre lo arregla todo."
      ],
      signature: "Con amor,\n{me}"
    },

    /* ---------- 7 ---------- */
    { type: "letter", title: "7 días del último mes del año, espero que los siguientes 12 los pasemos juntos",
      text: [
        "Cada día que pasa me doy cuenta de lo afortunado que soy de tenerte en mi vida. Gracias por ser mi compañera, mi amiga y mi amada. Espero que este mes esté lleno de momentos especiales para nosotros."
      ],
      signature: "Con todo mi amor,\n{me}"
    },

    /* ---------- 8 · ESPECIAL · UN MES---------- */
    { type: "story", badge: "heart", title: "Un mes juntos",
      audio: "./assets/music/loco.mp3",          // música de fondo de toda la historia (opcional)
      slides: [
        { kind: "title", kicker: "8 de diciembre", title: "Hoy cumplimos <em>un mes</em>",
          text: "Un mes desde que dijiste que sí." },

        { kind: "title", kicker: "Esto es lo que llevamos como novios", title: "1 mes",
          text: "30 días · 720 horas · 43,200 minutos. Y lo que nos falta, mi amor." },

        { kind: "photo", src: "./assets/img/Us.jpg", caption: "Mi lugar favorito es a tu lado" },
        { kind: "photo", src: "./assets/img/foto5.jpeg", caption: "Contigo, siempre" },

        { kind: "song", title: "Loco (tu forma de ser)", artist: "Los Auténticos Decadentes",
          lyrics: "A mí me volvió loco tu forma de ser" },

        { kind: "text",
          text: [
            "{her},",
            "Hace un mes empezó la mejor parte de mi año. No sé cómo explicarlo, solo sé que contigo todo pesa menos y brilla más.",
            "Gracias por tu paciencia, por tus risas, por cada mensaje, por cada abrazo. Gracias por elegirme.",
            "Prometo cuidarte, hacerte reír y siempre dar todo para que seas feliz"
          ],
          signature: "Te ama con el alma,\n{me}" },

      ]
    },

    /* ---------- 9 ---------- */
    { type: "letter", title: "Recordatorio del día",
      text: [
        "Desde que te conocí, estoy total y perdidamente enamorado de vos, gracias por quererme como me querés, por hacerme sentir especial y por ser la mejor parte de mi vida. Te amo con todo mi corazón."
      ],
      signature: "Tuyo,\n{me}"
    },

    /* ---------- 10 ---------- */
    { type: "coupon", title: "Cuponessss",
      coupon: "Tarde de pelis y mimos + Masaje relajante + Comodín: 'Hoy tienes toda la razón'",
      terms: "Incluye besos, abrazos, cero celulares y tiempo ilimitado"
    },

    /* ---------- 11 ---------- */
    { type: "letter", title: "Lo que veo cuando te miro",
      text: [
        "A veces me quedo viéndote en silencio y pienso en la suerte que tuve de coincidir contigo. Me encanta tu mirada, tu voz y esa manera tan tuya de hacer que todo valga la pena, de hacer que cualquier lugar estando a tu lado se sienta más brillante, más lindo, sos lo más bello del universo."
      ],
      signature: "Con cariño,\n{me}"
    },

    /* ---------- 12 ---------- */
    { type: "letter", title: "Te regalo mi corazón",
      text: [
        "Tengo un corazón que late por vos, que se emociona con tu risa y que se siente completo cuando estamos juntos. Gracias por ser mi alegría diaria."
      ],
      signature: "Siempre tuyo,\n{me}"
    },

    /* ---------- 13 ---------- */
    { type: "letter", title: "Gracias por existir",
      text: [
        "Quería que hoy tuvieras una carta sencilla pero muy honesta, gracias por ser mi refugio, mi alegría y mi mejor compañía. Me haces muy feliz, no te vayas nunca de mi vida, sos lo mejor que me ha pasado y no hay un solo día que no agradezca al universo por haberte encontrado."
      ],
      signature: "Tuyo siempre"
    },

    /* ---------- 14 ---------- */
    { type: "photo", title: "Te amo mucho",
      photos: [{ src: "./assets/img/foto3.jpeg", caption: "Ojalá besarte toda la vida" }],
      note: "Mi lugar seguro siempre va a ser donde estés vos, sos mi persona favorita, te amo muchooooooo"
    },

    /* ---------- 15 ---------- */
    { type: "letter", title: "Mitad de camino",
      text: [
        "Ya vamos por el día 15 de diciembre y mi único deseo sigue siendo el mismo desde el día 1 que empezamos a hablar: verte feliz, ver esa sonrisa que me fascina y darme cuenta que me iluminas la vida solo con verte sonreír."
      ],
      signature: "Con todo mi amor,\n{me}"
    },

    /* ---------- 16 ---------- */
    { type: "coupon", title: "Pase VIP de Cariño",
      coupon: "Válido para 100 besos repartidos en la cara y mordidas libres sin quejas",
      terms: "Frente, mejillas, nariz y labios. Sin escapatoria · Reclámalo la próxima vez que nos veamos"
    },

    /* ---------- 17 ---------- */
    { type: "letter", title: "Pequeña confesión",
      text: [
        "Me encanta saber que sos mi novia, sin dudas es mi cosa favorita del mundo. Me hace muy feliz que seas parte de mi vida y que me dejes ser parte de la tuya. Gracias por elegirme y por hacerme sentir tan especial."
      ],
      signature: "Te amo hermosa"
    },

    /* ---------- 18 ---------- */
    { type: "letter", title: "Diciembre con vos es mejor",
      text: [
        "Las luces de diciembre se ven bonitas, pero ninguna brilla tanto como tus ojos, te amo con el alma vida mía."
      ],
      signature: "Tuyo,\n{me}"
    },

    /* ---------- 19 ---------- */
    { type: "letter", title: "Hola linda, te extraño",
      text: [
        "Si abriste esto en un momento en el que no estamos juntos, cerra los ojos un segundo e imagina que te estoy dando un abrazo fuerte y un beso en la frente, porque créeme que es lo que me paso imaginando yo cuando no estamos juntos, si lo abriste mientras estamos juntos, entonces abrazame y dejame darte un beso en la frente"
      ],
      signature: "Pensando en vos, como siempre"
    },

    /* ---------- 20 ---------- */
    { type: "letter", title: "Me encanta pasar tiempo con vos",
      text: [
        "Hay algo en vos que hace que me sienta completo, no sé cómo describirlo solo sé que lo tenés y me fascina."
      ],
      signature: "Con cariño,\n{me}"
    },

    /* ---------- 21 ---------- */
    { type: "coupon", title: "Ticket de algo que nos gusta a ambos",
      coupon: "Válido para comernos la boca",
      terms: "Lento, apasionado y hasta quedarnos sin aliento"
    },

    /* ---------- 22 ---------- */
    { type: "letter", title: "Lo que admiro de ti",
      text: [
        "Admiro tu corazón, tu fuerza y lo dedicada que eres con lo que te propones. Estoy muy orgulloso de vos y de todo lo que sos y lo que querés ser, me fascina tu ambición y tu manera de ver la vida, espero que pasemos la vida entera juntos."
      ],
      signature: "Tu fan #1"
    },

    /* ---------- 23 ---------- */
    { type: "letter", title: "Casi Nochebuena",
      text: [
        "Faltan solo dos días para Navidad y siento que mi regalo llegó mucho antes: el día que te conocí, el día que te vi por primera vez y todo a mi alrededor quedó en silencio, solo existías vos y yo.",
        "Desde ese día no quiero que nada ni nadie nos separe, esperé un año completo para siquiera hablarte y considero que valió completamente la pena, sos todo lo que siempre soñé y más, sos mi persona favorita y no quiero que eso cambie nunca."
      ],
      signature: "Siempre tuyo,\n{me}"
    },

    /* ---------- 24 · NOCHEBUENA ---------- */
    { type: "letter", badge: "star", title: "Nochebuenaaaa",
      photo: "./assets/img/vinilo-centro.jpeg", photoCaption: "Te amo mucho, mi vida",
      text: [
        "Feliz Nochebuena, mi amor. Gracias por hacer de este año uno de los más especiales de mi vida.",
        "Que esta noche esté llena de paz, abrazos y mucho amor para nosotros y para nuestras familias que deben asustarse de vernos pasar tanto tiempo juntos JAJAJAJ te amo muchooooooooooooooo."
      ],
      signature: "Feliz Nochebuena, la primera de muchas más"
    },

    /* ---------- 25 · NAVIDAD ---------- */
    { type: "letter", badge: "star", title: "¡Feliz Navidad, Mi Vida!",
      text: [
        "Llegamos al día 25. Este calendario termina hoy, pero mis ganas de sorprenderte, cuidarte y amarte siguen todos los días del año, siempre voy a buscar la manera de hacerte feliz y de recordarte lo mucho que te amo con detalles.",
        "¡Feliz Navidad, mi amor! Gracias por ser mi mejor regalo hoy y siempre."
      ],
      signature: "Te amo con todo mi corazón,\n{me}"
    }

  ]
};

// =====================================================================
// SIMULADOR DE FECHA Y MODO PREVIEW
// =====================================================================
(function () {
  const sim = window.ADVENT?.settings?.simulateDate;
  if (sim) {
    const [y, m, d] = sim.split("-").map(Number);
    const fixedTime = new Date(y, (m || 12) - 1, d || 1, 12, 0, 0).getTime();
    const RealDate = Date;
    window.Date = class extends RealDate {
      constructor(...args) {
        if (args.length === 0) return new RealDate(fixedTime);
        return new RealDate(...args);
      }
      static now() {
        return fixedTime;
      }
    };
  }

  if (window.ADVENT?.settings?.previewAll) {
    const url = new URL(window.location.href);
    const key = window.ADVENT.settings.previewKey || "preview";
    if (url.searchParams.get("preview") !== key) {
      url.searchParams.set("preview", key);
      window.history.replaceState({}, "", url);
    }
  }
})();