import { Day } from './types';

export const DAYS: Day[] = [
  {
    id: 'd17',
    date: '2026-12-17',
    short: 'Jue 17',
    title: 'Llegada a Roma',
    summary:
      'Aterrizáis hacia las 22:30 en Fiumicino. El objetivo es llegar a dormir sin gastar de más; el viernes empieza pronto.',
    steps: [
      {
        time: '22:30',
        title: 'Aterrizaje en Fiumicino (FCO)',
        detail:
          'Con equipaje de mano salís directos. Ignorad a quien os ofrezca taxi dentro de la terminal: son ilegales y cobran el doble.',
        kind: 'move',
      },
      {
        time: '22:50',
        title: 'Leonardo Express a Termini',
        detail:
          'El hotel está a 5 minutos andando de Termini, así que tren directo: 14 € por persona, 32 minutos, sin paradas. El último suele salir hacia las 23:23: comprobad el horario de vuestra fecha en la app de Trenitalia y comprad allí el billete o pasad la tarjeta contactless por el torno (un billete por tarjeta). Si el vuelo se retrasa y lo perdéis: taxi oficial blanco, 55 € fijos hasta el hotel (está dentro de las Murallas).',
        kind: 'move',
        place: 'Fiumicino Aeroporto stazione',
      },
      {
        time: '23:55',
        title: 'Termini → hotel andando',
        detail:
          'Unos 5–7 minutos. Salid por el lado de Via Giolitti y caminad por calles principales. A esta hora el metro ya ha cerrado, pero no hace falta.',
        kind: 'move',
        place: 'Roma Termini',
      },
      {
        time: '00:05',
        title: 'Check-in y a dormir',
        detail:
          'El check-in normal acaba a las 20:00: tened acordado con el alojamiento cómo entrar a medianoche (timbre «Walker Rooms»). Mañana el día empieza a las 8:30; dejad la ropa preparada.',
        kind: 'sleep',
        res: 'hotel',
      },
    ],
    tips: [
      'Tren mejor que taxi: el Leonardo para los dos son 28 € y deja a 5 minutos del hotel; el taxi son 55 €. El taxi solo compensa si el vuelo llega tarde y ya no hay tren.',
      'Tasa turística: unos 5–6 € por persona y noche (50–60 € los dos por las 5 noches). Se paga en el alojamiento, y en este con tarjeta: no aceptan efectivo.',
    ],
  },
  {
    id: 'd18',
    date: '2026-12-18',
    short: 'Vie 18',
    title: 'Free tour, San Pedro y Castel Sant’Angelo',
    summary:
      'Panteón por dentro antes del free tour, que va de Trevi a San Pedro. Por la tarde, la basílica y la cúpula, el atardecer desde Castel Sant’Angelo y Navona de noche.',
    route: [
      'Pantheon Roma',
      'San Luigi dei Francesi',
      "Chiesa di Sant'Ignazio di Loyola",
      'Fontana di Trevi',
      'Piazza San Pietro',
      'Cupola di San Pietro',
      "Castel Sant'Angelo",
      'Piazza Navona',
      'Roscioli Salumeria con Cucina',
      'Fontana di Trevi',
    ],
    travelMode: 'walking',
    steps: [
      {
        time: '08:30',
        title: 'Desayuno de barra',
        detail:
          'Cappuccino y cornetto de pie en la barra, unos 3 € (sentados cuesta el doble). Sant’Eustachio Il Caffè o Tazza d’Oro, los dos junto al Panteón.',
        kind: 'food',
        place: "Sant'Eustachio Il Caffè",
      },
      {
        time: '09:00',
        title: 'Panteón por dentro',
        detail: 'El free tour lo ve solo por fuera. Entrada con hora (unos 5 €), 30–40 minutos.',
        kind: 'visit',
        place: 'Pantheon Roma',
        ticket: 'pantheon',
      },
      {
        time: '09:40',
        title: 'Caravaggios gratis en San Luigi dei Francesi',
        detail: 'Tres Caravaggio en la última capilla a la izquierda. Echad una moneda para encender la luz.',
        kind: 'visit',
        place: 'San Luigi dei Francesi',
      },
      {
        time: '10:00',
        title: 'Sant’Ignazio: el techo que engaña',
        detail:
          'Recomendación de Paula. A 5 minutos de San Luigi. Poneos sobre el disco de mármol del centro de la nave y mirad arriba: la bóveda pintada parece abrirse al cielo, y la cúpula es falsa, pintada sobre plano. Gratis, 15 minutos.',
        kind: 'visit',
        place: "Chiesa di Sant'Ignazio di Loyola",
      },
      {
        time: '10:18',
        title: 'Hacia Trevi, al punto de encuentro',
        detail: 'Unos 8 minutos andando. Llegad un poco antes.',
        kind: 'move',
      },
      {
        time: '10:30',
        title: 'Free tour: de Trevi a San Pedro',
        detail:
          'Trevi, Piazza Colonna, Templo de Adriano, Panteón, Sant’Ivo, Navona, Via dei Coronari, Castel Sant’Angelo y la Plaza de San Pedro (todo por fuera). Unas 2,5 h. Propina habitual: 10–15 € por persona.',
        kind: 'visit',
        place: 'Fontana di Trevi',
        ticket: 'freetour',
      },
      {
        time: '13:00',
        title: 'Plaza de San Pedro: árbol y belén',
        detail:
          'El tour termina aquí. Un vistazo rápido al árbol y al belén (lo veréis con calma al salir de la cúpula) y a comer, que a las 13:35 hay que estar en la Necrópolis.',
        kind: 'xmas',
        place: 'Piazza San Pietro',
      },
      {
        time: '13:05',
        title: 'Comida rápida en Prati',
        detail: 'A 5 minutos: Pastasciutta (pasta fresca, unos 8 €, se pide en barra) o Trapizzino. Sin sobremesa: a las 13:30 salid hacia el punto de encuentro.',
        kind: 'food',
        place: 'Pastasciutta Roma Prati',
      },
      {
        time: '13:35',
        title: 'Punto de encuentro de la Necrópolis',
        detail:
          'Piden estar 20 minutos antes y no dejan pasar a los que llegan tarde. Se entra SOLO por Via Paolo VI: lado izquierdo de la columnata mirando a la Basílica. Pasáis el control de la policía italiana y vais al paso que vigila la Guardia Suiza. Enseñad el QR (🎫 Mi reserva) y el DNI.',
        kind: 'move',
      },
      {
        time: '14:00',
        title: 'Necrópolis vaticana: la tumba de San Pedro',
        detail:
          'Recomendación de tu madre. Grupo de unas 12 personas con guía, 1 hora, bajando hasta la tumba del apóstol bajo el altar. Prohibido entrar con mochilas, bolsos grandes o cámaras (el móvil sí): id ligeros ese día. Hombros cubiertos y pantalón largo o hasta la rodilla. Termina dentro de la Basílica, sin otra cola.',
        kind: 'visit',
        place: 'Necropoli Vaticana',
        ticket: 'scavi',
      },
      {
        time: '15:00',
        title: 'Basílica de San Pedro',
        detail:
          'Salís de la Necrópolis ya dentro, así que os ahorráis la cola de seguridad. La Piedad de Miguel Ángel está a la derecha de la entrada.',
        kind: 'visit',
        place: 'Basilica di San Pietro',
      },
      {
        time: '15:30',
        title: 'Subida a la cúpula',
        detail:
          '551 escalones, o ascensor y 320. La mejor vista de Roma. Se paga allí; calculad 1 h. En invierno cierra pronto: no lo dejéis para más tarde.',
        kind: 'visit',
        place: 'Cupola di San Pietro',
        ticket: 'cupula',
      },
      {
        time: '16:40',
        title: 'Castel Sant’Angelo y su terraza al atardecer',
        detail:
          'A 10 minutos por Via della Conciliazione. Subid directos a la terraza del Ángel: el sol se pone hacia las 16:40 y pillaréis los últimos colores. Luego, el interior. Abre hasta las 19:30.',
        kind: 'visit',
        place: "Castel Sant'Angelo",
        ticket: 'castel',
      },
      {
        time: '17:50',
        title: 'Navona de noche, con el mercadillo de Navidad',
        detail:
          'Por el Ponte Sant’Angelo iluminado. Puestos de dulces y belenes, con las fuentes de Bernini. Campo de’ Fiori queda a 5 minutos.',
        kind: 'xmas',
        place: 'Piazza Navona',
      },
      {
        time: '19:00',
        title: 'Cena especial: Roscioli',
        detail:
          'La cena especial del viaje: para muchos, la mejor carbonara de Roma, con quesos, embutidos y vinos de primera. Unos 60–80 € por persona. A 7 minutos de Navona, junto a Campo de’ Fiori. Mesa de las 19:00 (el lunes estaba completo).',
        kind: 'food',
        place: 'Roscioli Salumeria con Cucina',
        ticket: 'roscioli',
      },
      {
        time: '21:15',
        title: 'Helado y Trevi de noche',
        detail:
          'Giolitti, a 3 minutos, y luego Trevi iluminada. Bajar al borde de la fuente para tirar la moneda cuesta 2 €.',
        kind: 'visit',
        place: 'Fontana di Trevi',
        ticket: 'trevi',
      },
    ],
    tips: ['Al acabar el tour ya estáis en el Vaticano: es el momento de la basílica y la cúpula.'],
  },
  {
    id: 'd19',
    date: '2026-12-19',
    short: 'Sáb 19',
    title: 'Museos Vaticanos, Plaza de España y Borghese',
    summary:
      'Capilla Sixtina a primera hora, Plaza de España de día y comida a una hora normal, Bernini en la Borghese, Popolo y el Corso con luces, y cena en Trastevere.',
    route: [
      'Musei Vaticani',
      'Piazza di Spagna',
      'Santa Maria del Popolo',
      'Via Margutta',
      'Galleria Borghese',
      'Terrazza del Pincio',
      'Via del Corso',
      'Santa Maria in Trastevere',
    ],
    travelMode: 'walking',
    steps: [
      {
        time: '07:30',
        title: 'Desayuno rápido junto a la metro Ottaviano',
        detail:
          'Cornetto y capuchino en cualquier bar de Via Ottaviano o Viale Giulio Cesare (5 min). Si queréis ir con algo en la mochila, hay supermercados Carrefour Express y Conad en la zona.',
        kind: 'food',
      },
      {
        time: '08:30',
        title: 'Museos Vaticanos y Capilla Sixtina (visita guiada)',
        detail:
          'Visita guiada oficial en español (las entradas sueltas estaban agotadas). Llegad hacia las 8:10 a la fila de reservas, a la derecha de la entrada. Unas 2 h con guía: Pío-Clementino, Galería de los Mapas, Estancias de Rafael y la Capilla Sixtina (sin fotos). Si después os dejan seguir por libre, tenéis la audioguía de la app.',
        kind: 'visit',
        place: 'Musei Vaticani',
        ticket: 'vaticano',
      },
      {
        time: '11:00',
        title: 'Metro A hasta Spagna',
        detail: 'Desde Ottaviano son 3 paradas. La visita guiada acaba hacia las 10:45.',
        kind: 'move',
      },
      {
        time: '11:20',
        title: 'Plaza de España de día',
        detail:
          'La Barcaccia de Bernini padre, la escalinata (sentarse está prohibido) y arriba la Trinità dei Monti.',
        kind: 'visit',
        place: 'Scalinata di Trinità dei Monti',
      },
      {
        time: '11:50',
        title: 'Santa Maria del Popolo y sus Caravaggio',
        detail:
          'Por Via del Babuino, 10 minutos. En la Capilla Cerasi (a la izquierda del altar) hay dos Caravaggio gratis. Por la mañana abre hasta las 12:30 más o menos.',
        kind: 'visit',
        place: 'Santa Maria del Popolo',
      },
      {
        time: '12:25',
        title: 'Via Margutta y Via della Croce',
        detail:
          'La calle de los artistas (donde vivía Fellini y se rodó Vacaciones en Roma), de camino a la comida.',
        kind: 'visit',
        place: 'Via Margutta',
      },
      {
        time: '13:00',
        title: 'Comida en Antica Enoteca',
        detail:
          'Taberna con vinos desde 1842 en Via della Croce. Pasta y platos del día; unos 25–30 € por persona. Sin entreteneros: a las 13:40 hay que salir hacia la Borghese.',
        kind: 'food',
        place: 'Antica Enoteca Via della Croce',
      },
      {
        time: '13:40',
        title: 'Hacia la Galleria Borghese',
        detail: 'Andando son unos 20–25 minutos cuesta arriba; en taxi, 5 minutos y unos 10 €. Llegad 10 minutos antes.',
        kind: 'move',
      },
      {
        time: '14:00',
        title: 'Galleria Borghese (turno de 2 h)',
        detail:
          'Bernini (Apolo y Dafne, El rapto de Proserpina, David), seis Caravaggio y la Paolina de Canova. Las mochilas van a la consigna, que es gratis.',
        kind: 'visit',
        place: 'Galleria Borghese',
        ticket: 'borghese',
      },
      {
        time: '16:10',
        title: 'Atardecer en la terraza del Pincio',
        detail:
          'Unos 15 minutos por el parque. La terraza mira a Piazza del Popolo y a la cúpula de San Pedro; el sol se pone hacia las 16:40. Luego bajáis a la plaza por la rampa.',
        kind: 'visit',
        place: 'Terrazza del Pincio',
      },
      {
        time: '18:00',
        title: 'Via del Corso y Via Condotti con luces',
        detail: 'Bajáis por el Corso, con las luces de Navidad, hasta Largo Argentina (25 min).',
        kind: 'xmas',
        place: 'Via dei Condotti',
      },
      {
        time: '18:45',
        title: 'Tranvía 8 a Trastevere',
        detail: 'Desde Largo di Torre Argentina, 3 paradas hasta Belli. También se va andando cruzando la Isla Tiberina.',
        kind: 'move',
        place: 'Largo di Torre Argentina',
      },
      {
        time: '19:05',
        title: 'Santa Maria in Trastevere',
        detail: 'Mosaicos dorados del siglo XII y belén. Después, Via della Lungaretta y Vicolo del Cinque.',
        kind: 'visit',
        place: 'Santa Maria in Trastevere',
      },
      {
        time: '19:45',
        title: 'Cena en Trastevere',
        detail: 'Da Enzo al 29 (con cola) o, más barato, pizza romana en Ai Marmi. Supplì de entrante.',
        kind: 'food',
        place: 'Da Enzo al 29',
        ticket: 'enzo',
      },
      {
        time: '21:30',
        title: 'Mirador del Gianicolo (opcional)',
        detail: 'Unos 20 minutos de subida. Roma iluminada. Bajada en taxi.',
        kind: 'visit',
        place: 'Terrazza del Gianicolo',
        optional: true,
      },
    ],
    tips: [
      'Si no hay turno de Borghese a las 15:00, coged el de las 13:00 y moved la comida a después (sobre las 15:15).',
      'El "atajo" de la Sixtina a San Pedro es solo para grupos, y además la basílica ya la habéis visto el viernes.',
    ],
  },
  {
    id: 'd20',
    date: '2026-12-20',
    short: 'Dom 20',
    title: 'Roma Antigua, Aventino y Testaccio',
    summary:
      'Foro y Palatino por la mañana, Campidoglio, Coliseo a las 14:30, la Boca de la Verdad, el atardecer en el Aventino y cena en Testaccio.',
    route: [
      'Basilica di San Pietro in Vincoli',
      'Foro Romano',
      'Piazza del Campidoglio',
      'Basilica dei Santi Cosma e Damiano',
      'Colosseo',
      'Bocca della Verità',
      'Giardino degli Aranci',
      'Buco della Serratura Aventino',
    ],
    travelMode: 'walking',
    steps: [
      {
        time: '07:30',
        title: 'Desayuno en Monti',
        detail:
          'Dentro del recinto del Coliseo casi no hay comida. Un buen desayuno de barra en Monti, a 10 minutos: Panella (horno histórico en Via Merulana) o cualquier bar de Via Cavour. Comprad agua y algo de picar para el Foro.',
        kind: 'food',
        place: 'Panella Roma',
      },
      {
        time: '08:10',
        title: 'El Moisés de Miguel Ángel',
        detail:
          'San Pietro in Vincoli, a 10 minutos de Panella y a 7 del Coliseo. Abre hacia las 8:00 y a esa hora casi no hay nadie. Gratis (una moneda enciende la luz del Moisés). 20 minutos.',
        kind: 'visit',
        place: 'Basilica di San Pietro in Vincoli',
      },
      {
        time: '08:50',
        title: 'Hacia la entrada del Foro',
        detail: 'Entrada de Largo della Salara Vecchia, en Via dei Fori Imperiali (8 minutos). Con la entrada de 24 h podéis entrar al Foro antes de la hora del Coliseo.',
        kind: 'move',
      },
      {
        time: '09:00',
        title: 'Foro Romano y Palatino',
        detail:
          'Vía Sacra, Curia, Templo de Saturno y Arco de Tito; después, arriba al Palatino y bajada por los Jardines Farnesio. Unas 2,5–3 h. Una sola entrada al Foro: no salgáis a media visita.',
        kind: 'visit',
        place: 'Foro Romano',
      },
      {
        time: '12:00',
        title: 'Campidoglio y mirador del Foro',
        detail:
          'La plaza de Miguel Ángel. Por detrás, a la derecha, una terraza gratuita con la mejor vista del Foro que acabáis de recorrer. Enfrente, el Vittoriano y el árbol de Piazza Venezia.',
        kind: 'visit',
        place: 'Piazza del Campidoglio',
      },
      {
        time: '12:35',
        title: 'Belén napolitano de los Santos Cosme y Damián',
        detail: 'Un belén del siglo XVIII en la Via dei Fori Imperiali, camino de la comida. Pocos turistas lo conocen.',
        kind: 'xmas',
        place: 'Basilica dei Santi Cosma e Damiano',
      },
      {
        time: '13:00',
        title: 'Comida: La Taverna dei Fori Imperiali',
        detail:
          'Trattoria familiar en Monti, muy querida por los romanos. Unos 30–35 € por persona. Mesa reservada dentro, en la «saletta». Pedid la cuenta hacia las 14:00: el Coliseo está a 10 minutos.',
        kind: 'food',
        place: 'La Taverna dei Fori Imperiali',
        ticket: 'taverna',
      },
      {
        time: '14:10',
        title: 'Coliseo: control de seguridad',
        detail: 'A 10 minutos de la Taverna. Llegad 20 minutos antes de vuestra hora.',
        kind: 'move',
      },
      {
        time: '14:30',
        title: 'Coliseo',
        detail:
          'Entrada de 24 h: primer y segundo nivel durante 75 minutos (la arena y los subterráneos estaban agotados). Llevad la audioguía de la app.',
        kind: 'visit',
        place: 'Colosseo',
        ticket: 'coliseo',
      },
      {
        time: '15:50',
        title: 'Hacia la Bocca della Verità',
        detail: 'Unos 20 minutos andando junto al Circo Massimo (o bus 81/160).',
        kind: 'move',
      },
      {
        time: '16:10',
        title: 'Bocca della Verità',
        detail: 'Foto rápida con donativo de unos 2 €.',
        kind: 'visit',
        place: 'Bocca della Verità',
      },
      {
        time: '16:30',
        title: 'Atardecer en el Giardino degli Aranci',
        detail: 'Subida corta al Aventino. El sol se pone hacia las 16:40.',
        kind: 'visit',
        place: 'Giardino degli Aranci',
      },
      {
        time: '16:50',
        title: 'La cerradura de los Caballeros de Malta',
        detail: 'San Pedro, perfectamente enmarcado por el ojo de una cerradura. A 2 minutos.',
        kind: 'visit',
        place: 'Buco della Serratura Aventino',
      },
      {
        time: '17:20',
        title: 'Ghetto judío e Isla Tiberina (si os quedan piernas)',
        detail:
          'A 15 minutos bajando del Aventino: Isla Tiberina, Portico d’Ottavia y la Fuente de las Tortugas. Una alcachofa a la judía de aperitivo. Si no, directos a descansar.',
        kind: 'visit',
        place: "Portico d'Ottavia",
        optional: true,
      },
      {
        time: '18:15',
        title: 'Pausa en el alojamiento',
        detail: 'Ducha y descanso.',
        kind: 'free',
      },
      {
        time: '20:00',
        title: 'Cena en Testaccio',
        detail: 'Felice a Testaccio (cacio e pepe preparada en la mesa) o Flavio al Velavevodetto. Reservad.',
        kind: 'food',
        place: 'Felice a Testaccio',
        ticket: 'testaccio',
      },
    ],
    tips: [
      'El domingo los Museos Vaticanos cierran, por eso hoy toca Roma Antigua.',
      'Ángelus del Papa a las 12:00 en San Pedro: no encaja hoy y no hace falta.',
      'Tras la cena, el Coliseo iluminado desde Via dei Fori Imperiali queda de camino si volvéis andando.',
    ],
  },
  {
    id: 'd21',
    date: '2026-12-21',
    short: 'Lun 21',
    title: 'Grandes basílicas, Via Appia y cena especial',
    summary:
      'Un día más tranquilo: Santa Maria Maggiore (con la reliquia del pesebre), San Juan de Letrán, las tres iglesias superpuestas de San Clemente, catacumbas y la Via Appia al atardecer, y la cena especial.',
    route: [
      'Basilica di Santa Maria Maggiore',
      'Arcibasilica di San Giovanni in Laterano',
      'Basilica di San Clemente',
      'Ce Stamo a Pensà',
      'Catacombe di San Callisto',
      'Via Appia Antica',
    ],
    travelMode: 'transit',
    steps: [
      {
        time: '09:00',
        title: 'Desayuno tranquilo: maritozzo en Regoli',
        detail:
          'La pastelería más querida del Esquilino: maritozzo (bollo relleno de nata), el desayuno típico romano. A 5 minutos de Santa Maria Maggiore.',
        kind: 'food',
        place: 'Pasticceria Regoli',
      },
      {
        time: '09:45',
        title: 'Santa Maria Maggiore',
        detail:
          'Una de las cuatro basílicas mayores. Bajo el altar se guarda la reliquia de la cuna de Belén: estos días es el sitio más navideño de Roma. Entrada gratis. 45 min.',
        kind: 'xmas',
        place: 'Basilica di Santa Maria Maggiore',
      },
      {
        time: '10:45',
        title: 'San Juan de Letrán y la Scala Santa',
        detail:
          'Unos 20 minutos andando por Via Merulana (o metro A, parada San Giovanni). La catedral de Roma, anterior a San Pedro. Enfrente, la Scala Santa. Gratis. 45 min.',
        kind: 'visit',
        place: 'Arcibasilica di San Giovanni in Laterano',
      },
      {
        time: '11:45',
        title: 'Basílica de San Clemente: tres iglesias en una',
        detail:
          'Basílica del siglo XII; debajo, una iglesia del siglo IV; y más abajo, un templo de Mitra y casas romanas donde aún se oye correr agua. Unos 10 € la parte subterránea. Por la mañana cierra hacia las 12:30.',
        kind: 'visit',
        place: 'Basilica di San Clemente',
      },
      {
        time: '12:45',
        title: 'Comida: Ce Stamo a Pensà',
        detail:
          'Recomendación 100 % de Paula: carbonara y tiramisú. No reservan: se hace cola (va rápido y suelen invitar a algo mientras esperáis), por eso mejor llegar antes de la 13:00. En Monti, a 12 minutos andando de San Clemente y a 8 del Coliseo, de donde sale luego el bus 118. Si está lleno: Trattoria Luzzi, al lado de San Clemente.',
        kind: 'food',
        place: 'Ce Stamo a Pensà',
        ticket: 'cestamo',
      },
      {
        time: '14:15',
        title: 'Bus 118 o taxi a las catacumbas',
        detail: 'El bus 118 sale del Coliseo (unos 25 min). En taxi son 15 min y unos 15 €.',
        kind: 'move',
      },
      {
        time: '14:45',
        title: 'Catacumbas de San Calixto',
        detail:
          'Visita guiada obligatoria (unos 10 €, hay turnos en español), de unos 40 min. Kilómetros de galerías y la Cripta de los Papas. Abre de 14:00 a 17:00 por la tarde.',
        kind: 'visit',
        place: 'Catacombe di San Callisto',
      },
      {
        time: '15:45',
        title: 'Paseo por la Via Appia Antica al atardecer',
        detail:
          'La calzada romana original, con losas de hace 2.300 años, pinos y tumbas. Andad hacia el sur hasta la tumba de Cecilia Metella. El sol se pone a las 16:40.',
        kind: 'visit',
        place: 'Via Appia Antica',
      },
      {
        time: '17:15',
        title: 'Vuelta al centro y descanso',
        detail: 'Bus 118 o taxi. Un rato en el alojamiento y la maleta medio hecha.',
        kind: 'free',
      },
      {
        time: '20:00',
        title: 'Última cena, sencilla: Da Francesco',
        detail:
          'Trattoria y pizzería de toda la vida a dos pasos de Navona, sin reserva y sin prisas. Unos 20–25 € por persona. Si hay cola, Supplì o un trapizzino y a pasear.',
        kind: 'food',
        place: 'Da Francesco',
      },
      {
        time: '21:30',
        title: 'La última moneda en Trevi',
        detail: 'Unos 12 minutos andando por el Panteón. Mañana se madruga. La tradición dice que si la tiráis de espaldas, volveréis a Roma.',
        kind: 'xmas',
        place: 'Fontana di Trevi',
      },
    ],
    tips: [
      'El lunes cierran la Borghese, Castel Sant’Angelo y la mayoría de museos estatales; por eso este día va de iglesias, catacumbas y aire libre.',
      'Si os sobra energía al mediodía: los Museos Capitolinos (abren el lunes) están a 15 minutos del Coliseo.',
    ],
  },
  {
    id: 'd22',
    date: '2026-12-22',
    short: 'Mar 22',
    title: 'Vuelta a Madrid',
    summary: 'Vuelo a las 9:00 desde Fiumicino. Hay que estar en el aeropuerto hacia las 7:30.',
    steps: [
      {
        time: '05:45',
        title: 'Despertador',
        detail: 'Tarjetas de embarque descargadas en el móvil la noche anterior.',
        kind: 'sleep',
      },
      {
        time: '06:15',
        title: 'Al aeropuerto',
        detail:
          '5–7 minutos andando a Termini y Leonardo Express (14 € por persona, 32 min; los primeros salen hacia las 5:35 y luego cada 15 minutos). Coged uno de 6:20–6:35. Si algo falla, taxi en la parada de Termini: 55 € fijos. Dejad pagada la tasa turística la noche antes.',
        kind: 'move',
        place: 'Roma Termini',
      },
      {
        time: '07:15',
        title: 'Aeropuerto',
        detail: 'Solo con equipaje de mano: control de seguridad y directos a la puerta de embarque.',
        kind: 'move',
      },
      {
        time: '09:00',
        title: 'Vuelo a Madrid',
        detail: 'Arrivederci, Roma.',
        kind: 'move',
      },
    ],
  },
];
