import type { Efemeride } from "./efemerides";

type EfemerideText = Pick<Efemeride, "title" | "description">;

/** One entry with both languages side by side, so they can't drift apart. */
export interface BilingualEfemeride extends Pick<
  Efemeride,
  "year" | "category"
> {
  es: EfemerideText;
  en: EfemerideText;
}

/**
 * More dates for «Tal día como hoy»: birthdays, matches and curiosities.
 *
 * Dates and scores were checked in December 2026 against Wikidata,
 * Wikipedia and UEFA. Add new entries here, in both languages, and check
 * the date first: the joke can be made up, the fact can't.
 *
 * Only happy, silly or football things, never disasters or sadness. A battle
 * or a beheaded queen is fine, but only if the joke is funny enough.
 * The voice is La Hora Chanante: a very serious narrator saying nonsense.
 */
export const MORE_EFEMERIDES: Record<string, BilingualEfemeride[]> = {
  "01-02": [
    {
      year: 1920,
      category: "curiosidad",
      es: {
        title: "Nace Isaac Asimov, el de los robots",
        description:
          "Escribió que un robot jamás hará daño a un ser humano. Bonito. Luego llegó el robot aspirador y me esperó de noche en el pasillo. Dos dedos del pie. Y ni se disculpó.",
      },
      en: {
        title: "Isaac Asimov is born, the robots man",
        description:
          "He wrote that a robot may never harm a human being. Lovely. Then the robot hoover arrived and waited for me in the hallway at night. Two toes. It didn't even apologise.",
      },
    },
  ],
  "01-03": [
    {
      year: 1987,
      category: "cumple",
      es: {
        title: "Nace el portero Adrián",
        description:
          "A los pocos días de llegar al Liverpool paró el penalti que valía una Supercopa de Europa. Luego volvió al Betis a descansar de tanta emoción. Alguien le explicó mal lo del descanso.",
      },
      en: {
        title: "Goalkeeper Adrián is born",
        description:
          "Days after joining Liverpool he saved the penalty that won them a UEFA Super Cup. Then he came back to Betis for a rest from all the excitement. Someone had explained the rest part badly.",
      },
    },
  ],
  "01-04": [
    {
      year: 2025,
      category: "gol",
      es: {
        title: "Huesca 0-1 Betis en Copa",
        description:
          "Enero. Huesca. Copa. Voluntariamente. Marcó Isco, que tiene un guante en el pie y aquel día, sospechamos, también un calcetín gordo.",
      },
      en: {
        title: "Huesca 0-1 Betis in the cup",
        description:
          "January. Huesca. The cup. Voluntarily. Isco scored: he has silk in his boots and that day, we suspect, a very thick sock as well.",
      },
    },
  ],
  "01-05": [
    {
      year: 1976,
      category: "cumple",
      es: {
        title: "Nace Diego Tristán",
        description:
          "Vino al mundo la víspera de Reyes. En casa habían pedido una bici y les trajeron un delantero centro. No pitaba, no tenía ruedas y al principio no hacía ni un control. Luego ya sí.",
      },
      en: {
        title: "Diego Tristán is born",
        description:
          "He arrived on the eve of Three Kings, when Spanish children get their presents. The family had asked for a bicycle and got a centre-forward. No bell, no wheels and, at first, a poor first touch. That improved.",
      },
    },
  ],
  "01-06": [
    {
      year: 1932,
      category: "anecdota",
      es: {
        title: "Bodas de plata contra el campeón",
        description:
          "El Betis cumple 25 años e invita al Athletic, campeón de Liga y Copa. Vinieron, saludaron, comieron tarta y perdieron 2-1. El que sopla las velas elige el resultado.",
      },
      en: {
        title: "Silver jubilee against the champions",
        description:
          "Betis turn 25 and invite Athletic, league and cup champions. They came, said hello, had some cake and lost 2-1. Whoever blows out the candles picks the score.",
      },
    },
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Sevilla 3-5 Betis",
        description:
          "Fabián marca en el primer minuto y Tello cierra la fiesta en el 95. Ocho goles, cinco nuestros, en su casa y el día de Reyes. Ese año nadie pidió nada más.",
      },
      en: {
        title: "Sevilla 3-5 Betis",
        description:
          "Fabián scores in the first minute and Tello ends the party in the 95th. Eight goals, five of them ours, at their place and on Three Kings' Day, when Spain gets its presents. Nobody asked for anything else that year.",
      },
    },
  ],
  "01-07": [
    {
      year: 1964,
      category: "curiosidad",
      es: {
        title: "Nace Nicolas Cage",
        description:
          "Un señor capaz de gritar, llorar, reírse solo y robar la Declaración de Independencia en la misma tarde. Nosotros hacemos lo mismo en un Betis-Getafe. Menos lo de la Declaración, que no nos cabe en el coche.",
      },
      en: {
        title: "Nicolas Cage is born",
        description:
          "A man who can shout, cry, laugh to himself and steal the Declaration of Independence in a single afternoon. We do the same during Betis-Getafe. Except for the Declaration. It won't fit in the car.",
      },
    },
  ],
  "01-08": [
    {
      year: 1957,
      category: "fundacion",
      es: {
        title: "Nace el escudo de las trece barras",
        description:
          "La directiva de Benito Villamarín aprueba el escudo que llevamos hoy, diseñado por José María Rodríguez. Tatuado en más brazos que el nombre de muchas madres.",
      },
      en: {
        title: "The badge is approved",
        description:
          "Benito Villamarín's board approves the badge we still wear, designed by José María Rodríguez. It is tattooed on more arms than most mothers' names.",
      },
    },
  ],
  "01-09": [
    {
      year: 1931,
      category: "cumple",
      es: {
        title: "Nace Ángel Berni",
        description:
          "De Paraguay a Heliópolis, en los tiempos en que cruzar el charco llevaba más que montar un armario. Al llegar preguntó: «¿Esto es el Betis?». Le dijeron que sí. Y se quedó igual. Un campeón.",
      },
      en: {
        title: "Ángel Berni is born",
        description:
          "From Paraguay to Seville, back when crossing the ocean took longer than building a wardrobe. When he arrived he asked: 'Is this Betis?' They said yes. And he stayed anyway. A champion.",
      },
    },
  ],
  "01-10": [
    {
      year: 1979,
      category: "cumple",
      es: {
        title: "Nace Edu",
        description:
          "Luís Eduardo Schmidt, Edu para el Villamarín. En 2005 marcó en el último minuto el primer gol del Betis en la Champions. Brasileño zurdo: a veces la vida se porta bien.",
      },
      en: {
        title: "Edu is born",
        description:
          "Luís Eduardo Schmidt, just Edu to the Villamarín. In 2005 he scored Betis's first ever Champions League goal, in the last minute. A left-footed Brazilian: sometimes life is kind.",
      },
    },
  ],
  "01-11": [
    {
      year: 2020,
      category: "gol",
      es: {
        title: "Portugalete 0-3 Betis",
        description:
          "Joaquín, con 38 años, marcando en un campo de Copa de los de antes. Él se lo pasa igual en Portugalete que en San Siro.",
      },
      en: {
        title: "Portugalete 0-3 Betis",
        description:
          "Joaquín, at 38, scores at a proper old-school cup ground. He enjoyed himself there just as much as at the San Siro.",
      },
    },
  ],
  "01-12": [
    {
      year: 1628,
      category: "curiosidad",
      es: {
        title: "Nace Perrault, el papá del Gato con Botas",
        description:
          "Un gato sin un duro se pone unas botas, le echa morro y convence a un rey de que su amo es marqués. Así se han cerrado fichajes. No diremos cuáles. Había botas.",
      },
      en: {
        title: "Charles Perrault is born, father of Puss in Boots",
        description:
          "A penniless cat puts on some boots, brazens it out and convinces a king that his owner is a marquis. Transfers have been closed that way. We won't say which ones. There were boots.",
      },
    },
  ],
  "01-13": [
    {
      year: 1969,
      category: "escocia",
      es: {
        title: "Nace Stephen Hendry",
        description:
          "Siete veces campeón del mundo de snooker, el único deporte donde se suda en chaleco. Horas y horas mirando una bola que no termina de entrar. Señor Hendry, tenemos una grada entera con ese máster.",
      },
      en: {
        title: "Stephen Hendry is born",
        description:
          "Seven times world champion at snooker, the only sport where you sweat in a waistcoat. Hours and hours watching a ball that will not quite go in. Mr Hendry, we have a whole stand with that degree.",
      },
    },
  ],
  "01-14": [
    {
      year: 1973,
      category: "curiosidad",
      es: {
        title: "Elvis canta desde Hawái para medio planeta",
        description:
          "Por satélite. En mono blanco. Con un águila de pedrería en el pecho. Aquel hombre llevaba más piedras encima que Arthur's Seat y aun así movía la cadera. Con unas rayas verdes habría sido la mejor equipación de la historia.",
      },
      en: {
        title: "Elvis sings from Hawaii to half the planet",
        description:
          "By satellite. In a white jumpsuit. With a jewelled eagle on his chest. That man was wearing more rocks than Arthur's Seat and could still move his hips. Add some green stripes and it's the best kit in history.",
      },
    },
    {
      year: 1872,
      category: "escocia",
      es: {
        title: "Greyfriars Bobby termina su turno",
        description:
          "Catorce años, cuentan, sin moverse del sitio, lloviera o lloviera, que en Edimburgo son las dos opciones. Hasta el alcalde le pagó la licencia. En Escocia eso es una leyenda. En el Villamarín se llama abonado de Gol Sur.",
      },
      en: {
        title: "Greyfriars Bobby finishes his shift",
        description:
          "Fourteen years, they say, without leaving his spot, rain or rain, which are the two options in Edinburgh. Even the Lord Provost paid for his licence. In Scotland that makes you a legend. At the Villamarín it makes you a season ticket holder.",
      },
    },
  ],
  "01-15": [
    {
      year: 1991,
      category: "cumple",
      es: {
        title: "Nace Marc Bartra",
        description:
          "Saca el balón jugado como quien saca a bailar a su tía en una boda: con cariño, con elegancia y pidiendo perdón a las mesas. Campeón de Copa en 2022.",
      },
      en: {
        title: "Marc Bartra is born",
        description:
          "He brings the ball out of defence the way you ask your aunt to dance at a wedding: with love, with style and apologising to the tables. Cup winner in 2022.",
      },
    },
  ],
  "01-16": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Un derbi en dos días",
        description:
          "El Betis elimina al Sevilla de la Copa por 2-1, con gol olímpico de Fekir incluido. El partido empezó el día 15, se suspendió y acabó el 16 a puerta cerrada. Lo celebró toda la ciudad sin haber estado nadie.",
      },
      en: {
        title: "A derby that took two days",
        description:
          "Betis knock Sevilla out of the cup 2-1, with Fekir scoring straight from a corner. The match began on the 15th, was suspended and ended on the 16th behind closed doors. Nobody was there and everybody celebrated.",
      },
    },
  ],
  "01-17": [
    {
      year: 1929,
      category: "curiosidad",
      es: {
        title: "Debuta Popeye el Marino",
        description:
          "Un marinero viejuno, con un ojo a la virulé y los antebrazos como jamones. Unos años después descubrió que lo verde da fuerzas. Nosotros se lo llevábamos diciendo desde 1907.",
      },
      en: {
        title: "Popeye the Sailor makes his debut",
        description:
          "An ancient sailor with one good eye and forearms like hams. A few years later he discovered that green stuff makes you strong. We had been telling people since 1907.",
      },
    },
  ],
  "01-18": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Betis 4-0 Alavés",
        description:
          "Dos de Borja Iglesias, uno de Canales y uno de Juanmi, dos días después de acabar el derbi suspendido. Aquella semana dio para una serie.",
      },
      en: {
        title: "Betis 4-0 Alavés",
        description:
          "Borja Iglesias, Canales and Juanmi do the damage, two days after finishing off a suspended derby. That week deserved its own TV series.",
      },
    },
  ],
  "01-19": [
    {
      year: 2020,
      category: "gol",
      es: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Borja Iglesias, Joaquín y Canales. Tres goles a la hora del vermú. La digestión fue excelente.",
      },
      en: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Borja Iglesias, Joaquín and Canales. Three goals at two in the afternoon, just before lunch. Digestion was excellent.",
      },
    },
  ],
  "01-20": [
    {
      year: 2019,
      category: "gol",
      es: {
        title: "Betis 3-2 Girona, en el descuento",
        description:
          "Gol de Canales al final y el Villamarín respirando de nuevo. ¿Ganar tranquilos? Eso es para otros clubes.",
      },
      en: {
        title: "Betis 3-2 Girona, at the death",
        description:
          "A late Canales goal and the Villamarín breathes again. Winning calmly? That's for other clubs.",
      },
    },
  ],
  "01-21": [
    {
      year: 1959,
      category: "escocia",
      es: {
        title: "Nace Alex McLeish en Glasgow",
        description:
          "Pelirrojo y central del Aberdeen de Ferguson. Despejaba tan fuerte que hay un balón de 1983 que todavía no ha bajado. Si vives en Noruega, mira arriba.",
      },
      en: {
        title: "Alex McLeish is born in Glasgow",
        description:
          "Red-haired and a centre-back in Ferguson's Aberdeen. He cleared the ball so hard that there is one from 1983 that still hasn't come down. If you live in Norway, look up.",
      },
    },
  ],
  "01-22": [
    {
      year: 1996,
      category: "escocia",
      es: {
        title: "Nace Angus Gunn, portero de Escocia",
        description:
          "Hijo de portero de Escocia y portero de Escocia. En algunas casas se hereda la vajilla. En otras, los guantes. En la nuestra, el sufrimiento.",
      },
      en: {
        title: "Angus Gunn, Scotland goalkeeper, is born",
        description:
          "A Scotland goalkeeper and the son of a Scotland goalkeeper. Some families pass down the china. Some, the gloves. Ours, the suffering.",
      },
    },
  ],
  "01-23": [
    {
      year: 1972,
      category: "escocia",
      es: {
        title: "Nace Ewen Bremner, el Spud de Trainspotting",
        description:
          "Edimburgués de pura cepa. Su entrevista de trabajo en la película es exactamente como suena un bético explicando la temporada a su jefe.",
      },
      en: {
        title: "Ewen Bremner, Trainspotting's Spud, is born",
        description:
          "Edinburgh through and through. His job interview in the film is exactly how a Betis fan sounds explaining the season to the boss.",
      },
    },
  ],
  "01-24": [
    {
      year: 1988,
      category: "cumple",
      es: {
        title: "Nace Dorlan Pabón",
        description:
          "Colombiano con un cañón en la pierna. El recogepelotas de detrás de la portería no cobraba un sueldo: cobraba un plus de peligrosidad y un casco.",
      },
      en: {
        title: "Dorlan Pabón is born",
        description:
          "A Colombian with a cannon for a leg. The ball boy behind the goal didn't get wages. He got danger money and a helmet.",
      },
    },
  ],
  "01-26": [
    {
      year: 1926,
      category: "escocia",
      es: {
        title: "Un escocés enseña la televisión al mundo",
        description:
          "John Logie Baird, de Helensburgh, hace la primera demostración pública de su televisión. Sin él no habría partidos en la tele del Polwarth. Gracias, John. Y también, a veces, qué necesidad.",
      },
      en: {
        title: "A Scot shows the world television",
        description:
          "John Logie Baird, from Helensburgh, demonstrates his television. Without him there would be no matches on the screens at the Polwarth. Thank you, John. Although, some weekends, did you have to?",
      },
    },
  ],
  "01-27": [
    {
      year: 1989,
      category: "cumple",
      es: {
        title: "Nace Ricky van Wolfswinkel",
        description:
          "Neerlandés, delantero y con un apellido que en la grada se resolvió como «el Ricky». Heliópolis no pierde el tiempo con las consonantes.",
      },
      en: {
        title: "Ricky van Wolfswinkel is born",
        description:
          "A Dutch striker with a surname no stand in Seville was ever going to attempt. Ricky it was.",
      },
    },
  ],
  "01-29": [
    {
      year: 1928,
      category: "titulo",
      es: {
        title: "Campeones de Andalucía",
        description:
          "El Betis gana el campeonato de Andalucía. Todavía no existía la Liga, pero ya existían las ganas de recordárselo al vecino.",
      },
      en: {
        title: "Champions of Andalusia",
        description:
          "Betis win the Andalusian championship. The Spanish league didn't exist yet, but the urge to remind the neighbours already did.",
      },
    },
  ],
  "01-30": [
    {
      year: 2019,
      category: "gol",
      es: {
        title: "Betis 3-1 Espanyol y a semifinales",
        description:
          "Cuartos de Copa y goles de Lo Celso, Sergio León y Mandi. La final se jugaba en casa. No llegamos, pero esa noche lo vimos clarísimo.",
      },
      en: {
        title: "Betis 3-1 Espanyol, and into the semis",
        description:
          "A cup quarter-final settled by Lo Celso, Sergio León and Mandi. The final was to be at our own ground. We didn't get there, but that night we could see it.",
      },
    },
  ],
  "01-31": [
    {
      year: 1982,
      category: "escocia",
      es: {
        title: "Nace Allan McGregor en Edimburgo",
        description:
          "Portero de los Rangers y de Escocia. Volaba tanto que en el aeropuerto de Edimburgo lo tenían puesto en el panel. Con retraso, claro.",
      },
      en: {
        title: "Allan McGregor is born in Edinburgh",
        description:
          "Goalkeeper for Rangers and Scotland. He flew so much that Edinburgh Airport had him up on the board. Delayed, obviously.",
      },
    },
  ],
  "02-01": [
    {
      year: 1909,
      category: "fundacion",
      es: {
        title: "El Balompié, por fin con papeles",
        description:
          "El Sevilla Balompié queda inscrito en el Gobierno Civil, dos años después de su fundación. El papeleo español ya iba a su ritmo.",
      },
      en: {
        title: "Official at last",
        description:
          "Sevilla Balompié, our ancestor club, is entered in the civil register, two years after it was founded. Spanish paperwork was already keeping its own time.",
      },
    },
  ],
  "02-02": [
    {
      year: 1946,
      category: "cumple",
      es: {
        title: "Nace Gerrie Mühren",
        description:
          "El neerlandés que se puso a dar toques al balón en pleno Bernabéu con el Ajax acabó jugando en el Betis, y estaba en la plantilla del año de la Copa del 77. Claro. ¿Dónde iba a ir si no?",
      },
      en: {
        title: "Gerrie Mühren is born",
        description:
          "The Dutchman who juggled the ball in the middle of the Bernabéu for Ajax ended up at Betis. Of course he did. Where else would he fit?",
      },
    },
  ],
  "02-03": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Real Sociedad 0-4 Betis",
        description:
          "Cuartos de Copa en San Sebastián y cuatro goles. Aquella noche mucha gente empezó a mirar vuelos para la final y a decir «por si acaso».",
      },
      en: {
        title: "Real Sociedad 0-4 Betis",
        description:
          "A cup quarter-final in San Sebastián, and four goals. That night a lot of people started checking flights for the final, just in case.",
      },
    },
  ],
  "02-04": [
    {
      year: 2002,
      category: "cumple",
      es: {
        title: "Nace Troy Parrott",
        description:
          "Dublinés y delantero. Un irlandés en el Betis: por fin alguien en la plantilla que entiende lo que es ver el fútbol con lluvia.",
      },
      en: {
        title: "Troy Parrott is born",
        description:
          "A striker from Dublin. An Irishman at Betis: finally somebody in the squad who understands watching football in the rain.",
      },
    },
  ],
  "02-06": [
    {
      year: 2001,
      category: "cumple",
      es: {
        title: "Nace Natan",
        description:
          "Central brasileño que hace fácil lo difícil. En el Betis solemos preferirlo al revés, pero se agradece.",
      },
      en: {
        title: "Natan is born",
        description:
          "A Brazilian centre-back who makes hard things look easy. At Betis we usually do the opposite, so it is appreciated.",
      },
    },
  ],
  "02-07": [
    {
      year: 1960,
      category: "cumple",
      es: {
        title: "Nace Gabriel Calderón",
        description:
          "Zurdo argentino, subcampeón del mundo en 1990 y bético de los ochenta. Volvió en 2014 como entrenador en una temporada imposible y se marchó con el cariño de todos.",
      },
      en: {
        title: "Gabriel Calderón is born",
        description:
          "A left-footed Argentine, World Cup runner-up in 1990 and a Betis player in the eighties. He came back as coach in 2014, in an impossible season, and left with everyone's affection.",
      },
    },
  ],
  "02-08": [
    {
      year: 1828,
      category: "curiosidad",
      es: {
        title: "Nace Julio Verne",
        description:
          "Escribió «El rayo verde», una novela entera sobre gente dando tumbos por Escocia para ver algo verde un segundo. Eso no es ciencia ficción, Julio. Eso es nuestra peña en un partido a las nueve de la noche.",
      },
      en: {
        title: "Jules Verne is born",
        description:
          "He wrote 'The Green Ray', a whole novel about people wandering around Scotland to see something green for one second. That's not science fiction, Jules. That's us on a Friday night, trying to see the pub telly from behind a tall man.",
      },
    },
    {
      year: 1587,
      category: "escocia",
      es: {
        title: "María Estuardo pierde la cabeza",
        description:
          "Reina, altísima, tres maridos y aficionada al golf. Cuentan que el verdugo fue a enseñar la cabeza al público y se quedó con la peluca en la mano. Genio y figura: hasta el último día, dejando a un inglés en evidencia.",
      },
      en: {
        title: "Mary, Queen of Scots loses her head",
        description:
          "A queen, very tall, three husbands and fond of golf. They say the executioner went to show the crowd her head and was left holding the wig. Class to the very end: on her last day, still making an Englishman look silly.",
      },
    },
  ],
  "02-09": [
    {
      year: 1957,
      category: "escocia",
      es: {
        title: "Nace Gordon Strachan en Edimburgo",
        description:
          "Pequeño, pelirrojo y con una respuesta para todo. A un periodista que le pidió «unas palabras rápidas» le contestó: «Velocidad».",
      },
      en: {
        title: "Gordon Strachan is born in Edinburgh",
        description:
          'Small, red-haired and never short of an answer. Asked by a reporter for a quick word, he replied: "Velocity."',
      },
    },
  ],
  "02-11": [
    {
      year: 1983,
      category: "cumple",
      es: {
        title: "Nace Rafael van der Vaart",
        description:
          "Del Real Madrid al Tottenham, luego al Hamburgo y de ahí al Betis. La carrera de un artista siempre pasa por Heliópolis. Aunque sea un ratito.",
      },
      en: {
        title: "Rafael van der Vaart is born",
        description:
          "Real Madrid, Tottenham, Hamburg and then Betis. Every artist passes through Heliópolis. Even if only for a wee while.",
      },
    },
  ],
  "02-12": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Deportivo 0-1 Betis",
        description:
          "Loren, recién subido del filial, marca otra vez. Dos semanas en Primera y ya llevaba más titulares que apellidos.",
      },
      en: {
        title: "Deportivo 0-1 Betis",
        description:
          "Loren, just up from the reserves, scores again. Two weeks in the first team and already making headlines.",
      },
    },
  ],
  "02-13": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Levante 2-4 Betis",
        description:
          "Fekir marca dos y el Betis cuatro. Con Fekir así, lo raro era que no hiciera también los bocadillos.",
      },
      en: {
        title: "Levante 2-4 Betis",
        description:
          "Fekir scores two and Betis four. In that form it was a surprise he wasn't making the half-time sandwiches as well.",
      },
    },
  ],
  "02-14": [
    {
      year: 1869,
      category: "escocia",
      es: {
        title: "Nace el escocés que hizo nubes en una caja",
        description:
          "C. T. R. Wilson ganó el Nobel por su cámara de niebla, inspirada en las nubes del monte Ben Nevis. Solo a un escocés se le ocurre fabricar más nubes.",
      },
      en: {
        title: "The Scot who made clouds in a box is born",
        description:
          "C. T. R. Wilson won a Nobel Prize for his cloud chamber, inspired by the clouds on Ben Nevis. Only a Scot would look around and decide to make more clouds.",
      },
    },
  ],
  "02-15": [
    {
      year: 1564,
      category: "curiosidad",
      es: {
        title: "Nace Galileo Galilei",
        description:
          "Se empeñó en que la Tierra gira alrededor del Sol y en su época no le hizo gracia a nadie. Normal, Galileo, hijo: te faltó mirar bien. Gira alrededor del Villamarín, y los domingos se nota más.",
      },
      en: {
        title: "Galileo Galilei is born",
        description:
          "He insisted that the Earth goes round the Sun, and nobody at the time was amused. Of course not, Galileo, son: you didn't look properly. It goes round the Villamarín, and you notice it more on Sundays.",
      },
    },
  ],
  "02-16": [
    {
      year: 2025,
      category: "gol",
      es: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Tres goles dos días después de San Valentín. El amor, cuando es de verdad, no mira el calendario.",
      },
      en: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Three goals two days after Valentine's Day. True love doesn't check the calendar.",
      },
    },
  ],
  "02-17": [
    {
      year: 1929,
      category: "fundacion",
      es: {
        title: "El Betis se estrena en la Liga",
        description:
          "Primer partido de Liga de nuestra historia, en Segunda División. Se empezó desde abajo, que es como se le coge cariño a las cosas.",
      },
      en: {
        title: "Betis make their league debut",
        description:
          "The first league match in our history, in the second division. We started from the bottom, which is how you grow fond of things.",
      },
    },
  ],
  "02-18": [
    {
      year: 2023,
      category: "gol",
      es: {
        title: "Betis 2-1 Valladolid",
        description:
          "Canales y Juanmi, y tres puntos. El tipo de partido del que nadie habla luego, pero sin el que no se va a Europa.",
      },
      en: {
        title: "Betis 2-1 Valladolid",
        description:
          "Canales, Juanmi and three points. The kind of match nobody talks about later, but without which you don't get to Europe.",
      },
    },
  ],
  "02-19": [
    {
      year: 1928,
      category: "anecdota",
      es: {
        title: "Primer derbi de Copa",
        description:
          "Según las crónicas, primer derbi sevillano en competición oficial nacional. Desde entonces la ciudad no ha vuelto a comer tranquila en familia.",
      },
      en: {
        title: "The first cup derby",
        description:
          "The first Seville derby in a national competition. Families in the city have not had a quiet lunch since.",
      },
    },
  ],
  "02-20": [
    {
      year: 1937,
      category: "cumple",
      es: {
        title: "Nace Alfredo Rojas",
        description:
          "Delantero argentino, mundialista y campeón con Boca. También pasó por el Betis, porque los currículos hay que completarlos bien.",
      },
      en: {
        title: "Alfredo Rojas is born",
        description:
          "An Argentine striker who played at World Cups and won titles with Boca. He also played for Betis, because a CV should be done properly.",
      },
    },
  ],
  "02-21": [
    {
      year: 1984,
      category: "cumple",
      es: {
        title: "Nace David Odonkor",
        description:
          "El extremo alemán corría tanto que a veces llegaba antes que el balón y tenía que esperarlo.",
      },
      en: {
        title: "David Odonkor is born",
        description:
          "The German winger was so fast that he sometimes arrived before the ball and had to wait for it.",
      },
    },
  ],
  "02-22": [
    {
      year: 1995,
      category: "escocia",
      es: {
        title: "Nace Ryan Christie en Inverness",
        description:
          "Internacional escocés. Tras clasificar a Escocia para la Eurocopa lloró en directo en la entrevista. Uno de los nuestros.",
      },
      en: {
        title: "Ryan Christie is born in Inverness",
        description:
          "A Scotland international who burst into tears in the live interview after Scotland qualified for the Euros. One of us.",
      },
    },
  ],
  "02-23": [
    {
      year: 1976,
      category: "escocia",
      es: {
        title: "Nace Kelly Macdonald en Glasgow",
        description:
          "De Trainspotting a ser la voz de Mérida en Brave. Una princesa pelirroja que no quiere que le digan lo que tiene que hacer: bética sin saberlo.",
      },
      en: {
        title: "Kelly Macdonald is born in Glasgow",
        description:
          "From Trainspotting to the voice of Merida in Brave. A red-haired princess who won't be told what to do: a Betis fan who hasn't found out yet.",
      },
    },
  ],
  "02-24": [
    {
      year: 1957,
      category: "cumple",
      es: {
        title: "Nace Rafael Gordillo",
        description:
          "Las medias caídas más famosas del fútbol. Subía la banda, bajaba la banda y las medias se quedaban donde podían. Jugador, capitán y presidente. Mito.",
      },
      en: {
        title: "Rafael Gordillo is born",
        description:
          "The most famous rolled-down socks in football. He went up the wing, he came down the wing, and the socks did what they could. Player, captain, club president. A legend.",
      },
    },
  ],
  "02-25": [
    {
      year: 1845,
      category: "escocia",
      es: {
        title: "Nace George Reid, escocés y primer ministro de Australia",
        description:
          "Hijo de un pastor de Renfrewshire, cruzó medio mundo y acabó mandando. Nosotros cruzamos media Europa y acabamos en un pub. También es mandar.",
      },
      en: {
        title:
          "George Reid, Scottish-born prime minister of Australia, is born",
        description:
          "Born near Paisley, he crossed the world and ended up running a country. We crossed half of Europe and ended up in a pub. Each to their own.",
      },
    },
  ],
  "02-26": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Levante 0-2 Betis",
        description:
          "Gol en propia de Chema y otro de Sergio León. Que el rival colabore también es saber jugar.",
      },
      en: {
        title: "Levante 0-2 Betis",
        description:
          "An own goal from Chema and another from Sergio León. Getting the other team to help is also a skill.",
      },
    },
  ],
  "02-27": [
    {
      year: 1981,
      category: "cumple",
      es: {
        title: "Nace Robert",
        description:
          "Delantero brasileño que llegó cedido del PSV, gustó y se quedó. Como los que vienen a Edimburgo a pasar un año.",
      },
      en: {
        title: "Robert is born",
        description:
          "A Brazilian striker who came on loan from PSV, liked it and stayed. Just like everyone who moves to Edinburgh for a year.",
      },
    },
  ],
  "02-28": [
    {
      year: 1963,
      category: "cumple",
      es: {
        title: "Nace Pepe Mel",
        description:
          "Goleador del Betis, entrenador del Betis y además novelista. El único que puede escribir el guion, protagonizarlo y sufrirlo. Y encima nació el Día de Andalucía.",
      },
      en: {
        title: "Pepe Mel is born",
        description:
          "He scored for Betis, coached Betis and also writes novels. The only man able to write the plot, star in it and suffer it. Born on what is now Andalusia Day.",
      },
    },
  ],
  "02-29": [
    {
      year: 1792,
      category: "curiosidad",
      es: {
        title: "Nace Rossini, el de El barbero de Sevilla",
        description:
          "Nació un 29 de febrero, así que cumplía años cada cuatro. Le puso ópera a un barbero de Sevilla antes de que ninguno le contara quién tenía que jugar de lateral. De saberlo, le salen seis actos.",
      },
      en: {
        title: "Rossini is born, the man behind The Barber of Seville",
        description:
          "He was born on 29 February, so he had a birthday every four years. He wrote an opera about a barber in Seville before one could tell him who should play left-back. Otherwise it would have had six acts.",
      },
    },
  ],
  "03-01": [
    {
      year: 2025,
      category: "gol",
      es: {
        title: "Betis 2-1 Real Madrid",
        description:
          "Remontada con gol de Cardoso y penalti de Isco, que venía de ganarlo todo de blanco. El fútbol tiene estas ternuras.",
      },
      en: {
        title: "Betis 2-1 Real Madrid",
        description:
          "A comeback, with a goal from Cardoso and a penalty from Isco, who had won everything there was to win at Madrid. Football can be tender like that.",
      },
    },
  ],
  "03-02": [
    {
      year: 1904,
      category: "curiosidad",
      es: {
        title: "Nace el Dr. Seuss, el de los huevos verdes con jamón",
        description:
          "Un libro entero para convencer a un señor de que pruebe algo verde. Al final lo prueba y le encanta. Es, palabra por palabra, cómo hicimos socio a mi cuñado.",
      },
      en: {
        title: "Dr. Seuss is born, the green eggs and ham man",
        description:
          "A whole book spent trying to get a man to try something green. In the end he tries it and loves it. That is, word for word, how we signed up my brother-in-law.",
      },
    },
  ],
  "03-06": [
    {
      year: 2016,
      category: "anecdota",
      es: {
        title: "El día que fuimos verdirrosas",
        description:
          "El Betis juega contra el Granada con el rosa en la camiseta por el Día de la Mujer. Aquel día el verdiblanco tuvo competencia.",
      },
      en: {
        title: "The day we wore pink",
        description:
          "Betis play Granada in a green and pink shirt to mark International Women's Day. For one afternoon, green and white had a rival.",
      },
    },
  ],
  "03-07": [
    {
      year: 1986,
      category: "cumple",
      es: {
        title: "Nace Markus Steinhöfer",
        description:
          "Lateral alemán que pasó por Heliópolis. Un alemán puntual en un club donde el partido se decide en el 93: hubo que hacer terapia.",
      },
      en: {
        title: "Markus Steinhöfer is born",
        description:
          "A German full-back at a club that decides its matches in the 93rd minute. There was some cultural adjustment.",
      },
    },
  ],
  "03-08": [
    {
      year: 2020,
      category: "gol",
      es: {
        title: "Betis 2-1 Real Madrid",
        description:
          "Sidnei la clava por la escuadra y Tello pone el segundo. Sidnei, que era central, se quedó mirándose la bota como quien encuentra veinte euros en un abrigo.",
      },
      en: {
        title: "Betis 2-1 Real Madrid",
        description:
          "Sidnei puts it in the top corner and Tello adds the second. Sidnei, a centre-back, stood there looking at his boot like a man who has just found twenty euros in an old coat.",
      },
    },
  ],
  "03-09": [
    {
      year: 2025,
      category: "gol",
      es: {
        title: "Betis 1-0 Las Palmas",
        description:
          "Gol de Diego Llorente, central, y a guardar la ropa. Uno a cero con gol de defensa: poesía para entrenadores.",
      },
      en: {
        title: "Betis 1-0 Las Palmas",
        description:
          "Diego Llorente, a centre-back, gets the only goal. One-nil with a defender scoring: that is poetry for managers.",
      },
    },
  ],
  "03-10": [
    {
      year: 1981,
      category: "cumple",
      es: {
        title: "Nace Ángel López",
        description:
          "Lateral canario que pasó por el Betis. Todo equipo necesita alguien que cierre la puerta al salir.",
      },
      en: {
        title: "Ángel López is born",
        description:
          "A full-back from the Canary Islands who played for Betis. Every team needs someone to lock the door on the way out.",
      },
    },
  ],
  "03-11": [
    {
      year: 1994,
      category: "escocia",
      es: {
        title: "Nace Andy Robertson en Glasgow",
        description:
          "Capitán de Escocia. Lo descartó el Celtic de niño, trabajó cogiendo teléfonos y acabó campeón de Europa. Manque pierda, versión escocesa.",
      },
      en: {
        title: "Andy Robertson is born in Glasgow",
        description:
          "Captain of Scotland. Celtic let him go as a boy, he took jobs to get by, and he ended up champion of Europe. That is manque pierda with a Glasgow accent.",
      },
    },
  ],
  "03-12": [
    {
      year: 1950,
      category: "cumple",
      es: {
        title: "Nace Javier Clemente",
        description:
          "Vasco, entrenador del Betis una temporada, y con más titulares que puntos. Nunca hubo una rueda de prensa aburrida.",
      },
      en: {
        title: "Javier Clemente is born",
        description:
          "A Basque who coached Betis and collected more headlines than points. No press conference was ever dull.",
      },
    },
    {
      year: 1939,
      category: "anecdota",
      es: {
        title: "Reabre el estadio de Heliópolis",
        description:
          "El Betis recupera su campo después de tenerlo prestado unos años. Volvió como vuelven los táperes: tarde, rayado y sin tapa. Pero era nuestro táper.",
      },
      en: {
        title: "The Heliópolis stadium reopens",
        description:
          "Betis get their ground back after lending it out for a few years. It came back the way Tupperware does: late, scratched and missing its lid. But it was our Tupperware.",
      },
    },
  ],
  "03-13": [
    {
      year: 2014,
      category: "europa",
      es: {
        title: "Sevilla 0-2 Betis en Europa",
        description:
          "Colistas en Liga y ganando 0-2 en el Sánchez-Pizjuán en la Europa League. De la vuelta hoy no vamos a hablar, que es un día bonito.",
      },
      en: {
        title: "Sevilla 0-2 Betis, in Europe",
        description:
          "Bottom of the league and winning 2-0 at Sevilla in the Europa League. We will not be discussing the second leg today. It's a lovely day.",
      },
    },
  ],
  "03-14": [
    {
      year: 1879,
      category: "curiosidad",
      es: {
        title: "Nace Albert Einstein",
        description:
          "Demostró que el tiempo es relativo. Ejemplo práctico: tres minutos de descuento ganando por uno duran lo mismo que una mudanza. El peinado, por cierto, es de verlos.",
      },
      en: {
        title: "Albert Einstein is born",
        description:
          "He proved that time is relative. A practical example: three minutes of stoppage time when you are one goal up last as long as moving house. The hair, by the way, comes from watching them.",
      },
    },
  ],
  "03-15": [
    {
      year: 2015,
      category: "gol",
      es: {
        title: "Las Palmas 0-3 Betis",
        description:
          "Un golpe sobre la mesa camino del ascenso, con Jorge Molina y un chaval llamado Ceballos entre los goleadores.",
      },
      en: {
        title: "Las Palmas 0-3 Betis",
        description:
          "A statement on the way to promotion, with Jorge Molina and a kid called Ceballos on the scoresheet.",
      },
    },
  ],
  "03-16": [
    {
      year: 2025,
      category: "gol",
      es: {
        title: "Leganés 2-3 Betis",
        description:
          "Perdíamos 2-0 y ganamos 2-3, con goles de Isco, Bakambu y Cucho. Los cardiólogos de Sevilla no dan abasto.",
      },
      en: {
        title: "Leganés 2-3 Betis",
        description:
          "From 2-0 down to 3-2 up, with goals from Isco, Bakambu and Cucho. Seville's cardiologists have never been busier.",
      },
    },
  ],
  "03-17": [
    {
      year: 2019,
      category: "anecdota",
      es: {
        title: "El Villamarín ovaciona a Messi",
        description:
          "Messi la pica desde fuera del área, el balón sube, saluda a los vecinos y baja dentro. Y la grada bética, en pie, aplaudiendo al señor que venía a fastidiarnos la tarde. Educación no nos falta. Nos sobra.",
      },
      en: {
        title: "The Villamarín applauds Messi",
        description:
          "Messi chips it from outside the box, the ball goes up, says hello to the neighbours and comes down in the net. And the Betis fans stand up to applaud the man who came to spoil our afternoon. We don't lack manners. We have spares.",
      },
    },
  ],
  "03-18": [
    {
      year: 1984,
      category: "cumple",
      es: {
        title: "Nace Salva Sevilla",
        description:
          "Se llama Sevilla y jugó en el Betis. Este hombre firmaba autógrafos y provocaba crisis de identidad.",
      },
      en: {
        title: "Salva Sevilla is born",
        description:
          "His surname is Sevilla and he played for Betis. Every autograph he signed caused an identity crisis.",
      },
    },
  ],
  "03-19": [
    {
      year: 1995,
      category: "cumple",
      es: {
        title: "Nace Héctor Bellerín",
        description:
          "Bético por su padre y por su abuela, llegó cedido, ganó la Copa y ya no hubo manera de que se fuera. Normal.",
      },
      en: {
        title: "Héctor Bellerín is born",
        description:
          "A Betis fan thanks to his dad, he came on loan, won the cup and then found a way back for good. Quite right.",
      },
    },
  ],
  "03-20": [
    {
      year: 1965,
      category: "escocia",
      es: {
        title: "Nace el historiador William Dalrymple en Edimburgo",
        description:
          "Escribe sobre imperios que suben y bajan. Nosotros sabemos bastante de subir y bajar.",
      },
      en: {
        title: "Historian William Dalrymple is born in Edinburgh",
        description:
          "He writes about empires that rise and fall. We know a thing or two about going up and down.",
      },
    },
  ],
  "03-21": [
    {
      year: 1992,
      category: "cumple",
      es: {
        title: "Nace Jordi Amat",
        description:
          "Central catalán que jugó en el Betis y acabó siendo internacional con Indonesia. El mapa del beticismo no cabe en una hoja.",
      },
      en: {
        title: "Jordi Amat is born",
        description:
          "A Catalan centre-back who played for Betis and went on to play for Indonesia. The map of Betis people doesn't fit on one page.",
      },
    },
  ],
  "03-22": [
    {
      year: 1931,
      category: "curiosidad",
      es: {
        title: "Nace William Shatner, el capitán Kirk",
        description:
          "Mandaba una nave espacial entera y, cuando algo se rompía, llamaba al escocés. Año dos mil doscientos y pico, tecnología extraterrestre, y sigue bajando un tal Scotty con una llave inglesa. Orgullo nacional.",
      },
      en: {
        title: "William Shatner is born, Captain Kirk",
        description:
          "He ran an entire starship and, whenever something broke, he called the Scotsman. The twenty-third century, alien technology, and it's still a man called Scotty going down with a spanner. National pride.",
      },
    },
  ],
  "03-23": [
    {
      year: 1976,
      category: "escocia",
      es: {
        title: "Nace Chris Hoy en Edimburgo",
        description:
          "Seis oros olímpicos en ciclismo en pista. Un hombre que da vueltas a toda velocidad al mismo sitio: como nosotros con la clasificación.",
      },
      en: {
        title: "Chris Hoy is born in Edinburgh",
        description:
          "Six Olympic golds in track cycling. A man going round and round at full speed: like us with the league table.",
      },
    },
  ],
  "03-25": [
    {
      year: 1947,
      category: "curiosidad",
      es: {
        title: "Nace Elton John",
        description:
          "Estrella del rock, gafas del tamaño de un parabrisas y, además, presidente del Watford. Un hombre con ese armario, tragándose empates a cero bajo la lluvia. Eso es amor. O que con esas gafas no veía nada.",
      },
      en: {
        title: "Elton John is born",
        description:
          "A rock star with glasses the size of a windscreen who was also chairman of Watford. A man who owned a wardrobe like that sat through 0-0 draws in the rain. That is love. Or he couldn't see a thing.",
      },
    },
  ],
  "03-26": [
    {
      year: 1987,
      category: "escocia",
      es: {
        title: "Nace Steven Fletcher",
        description:
          "Delantero escocés que empezó en el Hibernian de Edimburgo y marcó dos goles en una final de copa. A pocas paradas de autobús del Polwarth.",
      },
      en: {
        title: "Steven Fletcher is born",
        description:
          "A Scottish striker who started at Hibernian, in Edinburgh, and scored a cup final brace for them. All a few bus stops from the Polwarth.",
      },
    },
  ],
  "03-27": [
    {
      year: 1971,
      category: "escocia",
      es: {
        title: "Nace David Coulthard",
        description:
          "Piloto escocés de Fórmula 1, trece grandes premios ganados y una mandíbula que llegaba antes a las curvas.",
      },
      en: {
        title: "David Coulthard is born",
        description:
          "A Scottish Formula 1 driver with thirteen Grand Prix wins and a jaw that reached the corners first.",
      },
    },
  ],
  "03-28": [
    {
      year: 2015,
      category: "gol",
      es: {
        title: "Recreativo 0-1 Betis",
        description:
          "Gol en Huelva en plena carrera hacia Primera. Ganar cerca de casa tiene premio doble: tres puntos y gambas.",
      },
      en: {
        title: "Recreativo 0-1 Betis",
        description:
          "A win in Huelva in the race for promotion. Winning close to home pays twice: three points and prawns.",
      },
    },
  ],
  "03-29": [
    {
      year: 1974,
      category: "cumple",
      es: {
        title: "Nace Iulian Filipescu",
        description:
          "Central rumano de los que marcaban al delantero, a su sombra y al recogepelotas por si acaso.",
      },
      en: {
        title: "Iulian Filipescu is born",
        description:
          "A Romanian centre-back who marked the striker, the striker's shadow and, to be safe, the ball boy.",
      },
    },
  ],
  "03-30": [
    {
      year: 2025,
      category: "gol",
      es: {
        title: "Betis 2-1 Sevilla",
        description:
          "Remontada con goles de Cardoso y Cucho Hernández. Derbi nuestro. Al día siguiente, en Sevilla, hubo compañeros de trabajo que pidieron teletrabajo.",
      },
      en: {
        title: "Betis 2-1 Sevilla",
        description:
          "A comeback win with goals from Cardoso and Cucho Hernández. The derby is ours. The next morning, some people in Seville asked to work from home.",
      },
    },
  ],
  "03-31": [
    {
      year: 1955,
      category: "escocia",
      es: {
        title: "Nace Angus Young en Glasgow",
        description:
          "Guitarrista de AC/DC, escocés de nacimiento, y toda la vida en uniforme de colegio. Hay quien madura y hay quien llena estadios.",
      },
      en: {
        title: "Angus Young is born in Glasgow",
        description:
          "The AC/DC guitarist, Scottish by birth, has spent his whole life in a school uniform. Some people grow up. Others fill stadiums.",
      },
    },
  ],
  "04-01": [
    {
      year: 1948,
      category: "cumple",
      es: {
        title: "Nace Javier Irureta",
        description:
          "Entrenó al Betis, y curiosamente en la final de Copa de 1977 la jugó en contra, con el Athletic. Se le perdona. Es su cumpleaños.",
      },
      en: {
        title: "Javier Irureta is born",
        description:
          "He coached Betis years after playing against us, for Athletic Club, in the 1977 cup final. All is forgiven. It's his birthday.",
      },
    },
  ],
  "04-02": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Getafe 0-1 Betis",
        description:
          "Gol de Sergio León y el equipo de Setién, lanzado hacia Europa. Un lunes. Hay lunes buenos, por lo visto.",
      },
      en: {
        title: "Getafe 0-1 Betis",
        description:
          "Sergio León scores and Setién's team keep charging towards Europe. On a Monday. Apparently there are good ones.",
      },
    },
  ],
  "04-03": [
    {
      year: 1932,
      category: "titulo",
      es: {
        title: "Campeones de Segunda y a Primera",
        description:
          "El Betis gana la Segunda División y se convierte en el primer equipo andaluz en llegar a Primera. Alguien tenía que ir a ver cómo era aquello.",
      },
      en: {
        title: "Second division champions",
        description:
          "Betis win the second division and become the first Andalusian team to reach the top flight. Someone had to go and see what it was like.",
      },
    },
  ],
  "04-04": [
    {
      year: 1986,
      category: "escocia",
      es: {
        title: "Nace Aiden McGeady cerca de Glasgow",
        description:
          "Le dio nombre a un regate: el «McGeady spin». La mayoría de los mortales solo le damos nombre a un dolor de rodilla.",
      },
      en: {
        title: "Aiden McGeady is born near Glasgow",
        description:
          "He gave his name to a trick: the McGeady spin. Most of us only ever give our name to a knee injury.",
      },
    },
  ],
  "04-05": [
    {
      year: 2025,
      category: "anecdota",
      es: {
        title: "Barcelona 1-1 Betis",
        description:
          "Natan marca de cabeza y nos traemos un punto de Montjuïc. Un punto fuera sabe a gloria, y con pan, más.",
      },
      en: {
        title: "Barcelona 1-1 Betis",
        description:
          "Natan heads one in and we bring a point home from Montjuïc. An away point tastes like glory, especially with bread.",
      },
    },
  ],
  "04-06": [
    {
      year: 1935,
      category: "cumple",
      es: {
        title: "Nace Luis del Sol",
        description:
          "Siete pulmones, le decían. Del Betis al Madrid, campeón de Europa, a la Juventus, y vuelta al Betis. Dio la vuelta al mundo para volver a casa.",
      },
      en: {
        title: "Luis del Sol is born",
        description:
          "They called him Seven Lungs. From Betis to Real Madrid, where he won the European Cup, to Juventus, and back to Betis. He went round the world to come home.",
      },
    },
  ],
  "04-07": [
    {
      year: 1992,
      category: "cumple",
      es: {
        title: "Nace William Carvalho",
        description:
          "El portugués que jugaba andando y llegaba antes que nadie. Hay gente que corre y gente que sabe.",
      },
      en: {
        title: "William Carvalho is born",
        description:
          "The Portuguese midfielder who strolled and still got there first. Some people run. Some people know.",
      },
    },
  ],
  "04-09": [
    {
      year: 1996,
      category: "cumple",
      es: {
        title: "Nace Giovani Lo Celso",
        description:
          "El argentino que se marchó, lo pensó mejor y volvió. Zurda de seda y cumpleaños en primavera. Todo en orden.",
      },
      en: {
        title: "Giovani Lo Celso is born",
        description:
          "The Argentine who left, thought better of it and came back. A silky left foot and a spring birthday. All is well.",
      },
    },
  ],
  "04-10": [
    {
      year: 1984,
      category: "cumple",
      es: {
        title: "Nace Damien Perquis",
        description:
          "Central nacido en Francia e internacional con Polonia que jugó en Heliópolis. En el control del aeropuerto siempre tardaba un poquito más.",
      },
      en: {
        title: "Damien Perquis is born",
        description:
          "A centre-back born in France who played for Poland and for Betis. Passport control always took him a wee bit longer.",
      },
    },
  ],
  "04-11": [
    {
      year: 2001,
      category: "gol",
      es: {
        title: "Australia 31, Samoa Americana 0",
        description:
          "Récord mundial. Archie Thompson metió trece. El del marcador se hizo un lío y puso 32. ¡Se le escapó uno de más! Con treinta y uno. Hombre, por favor, un poquito de seriedad.",
      },
      en: {
        title: "Australia 31, American Samoa 0",
        description:
          "A world record. Archie Thompson scored thirteen. The man on the scoreboard lost count and put up 32. One extra! On top of thirty-one. Come on, man, some respect.",
      },
    },
  ],
  "04-12": [
    {
      year: 1994,
      category: "cumple",
      es: {
        title: "Nace Guido Rodríguez",
        description:
          "Campeón del mundo, de América y de Copa con el Betis en dos años. No hacía ruido. Simplemente, el balón acababa siendo suyo.",
      },
      en: {
        title: "Guido Rodríguez is born",
        description:
          "World champion, Copa América winner and cup winner with Betis. He made no noise. The ball simply ended up being his.",
      },
    },
  ],
  "04-13": [
    {
      year: 1983,
      category: "cumple",
      es: {
        title: "Nace Claudio Bravo",
        description:
          "El portero de la Copa de 2022. Chileno, sereno y con mejores pies que muchos centrocampistas que hemos querido.",
      },
      en: {
        title: "Claudio Bravo is born",
        description:
          "The Betis goalkeeper of the 2022 cup-winning team. Chilean, calm, and better with his feet than several midfielders we have loved.",
      },
    },
  ],
  "04-14": [
    {
      year: 1961,
      category: "escocia",
      es: {
        title: "Nace Robert Carlyle en Glasgow",
        description:
          "El Begbie de Trainspotting. Hay béticos que en un derbi se ponen exactamente igual, pero sin la pinta.",
      },
      en: {
        title: "Robert Carlyle is born in Glasgow",
        description:
          "Begbie in Trainspotting. Some Betis fans go exactly like that during a derby, only without the glass.",
      },
    },
  ],
  "04-15": [
    {
      year: 1971,
      category: "cumple",
      es: {
        title: "Nace Finidi George",
        description:
          "Nigeriano, campeón de Europa con el Ajax y dueño de la banda derecha del Villamarín. Celebraba los goles con un sombrero. Un sombrero. Y le quedaba bien.",
      },
      en: {
        title: "Finidi George is born",
        description:
          "A Nigerian who won the Champions League with Ajax and then owned the right wing at the Villamarín. He celebrated goals by putting on a hat. A hat. And it suited him.",
      },
    },
  ],
  "04-16": [
    {
      year: 1889,
      category: "curiosidad",
      es: {
        title: "Nace Charlie Chaplin",
        description:
          "Bombín, bigotito, bastón y caerse de culo una y otra vez con muchísima dignidad. Hemos buscado su carné del Betis. No aparece. Seguimos buscando.",
      },
      en: {
        title: "Charlie Chaplin is born",
        description:
          "A bowler hat, a wee moustache, a cane, and falling on his backside again and again with enormous dignity. We have looked for his Betis membership card. No sign of it. We are still looking.",
      },
    },
    {
      year: 1746,
      category: "escocia",
      es: {
        title: "Batalla de Culloden",
        description:
          "Duró menos que una primera parte. El príncipe Carlos se fue antes del final, para no pillar atasco, y acabó escapando a la isla de Skye vestido de criada irlandesa. Betty, se hacía llamar. Betty. Con esas espaldas.",
      },
      en: {
        title: "The Battle of Culloden",
        description:
          "It was shorter than a first half. Bonnie Prince Charlie left before the end, to beat the traffic, and later escaped to Skye dressed as an Irish maid. He called himself Betty. Betty. With those shoulders.",
      },
    },
  ],
  "04-17": [
    {
      year: 1959,
      category: "escocia",
      es: {
        title: "Nace el pintor Peter Doig en Edimburgo",
        description:
          "Sus cuadros se venden por millones. Pinta paisajes, canoas y nieve. Si quiere una tarde de domingo en el Polwarth, posamos gratis.",
      },
      en: {
        title: "Painter Peter Doig is born in Edinburgh",
        description:
          "His paintings sell for millions. He does landscapes, canoes and snow. If he fancies a Sunday at the Polwarth, we'll pose for free.",
      },
    },
  ],
  "04-18": [
    {
      year: 1971,
      category: "escocia",
      es: {
        title: "Nace David Tennant",
        description:
          "Escocés, Doctor Who y dueño de una máquina del tiempo. Si nos la deja, vamos a 1935, a 1977, a 2005 y a 2022, y volvemos para la cena.",
      },
      en: {
        title: "David Tennant is born",
        description:
          "A Scot, a Doctor Who and the owner of a time machine. If he lends it to us: 1935, 1977, 2005, 2022, and home for dinner.",
      },
    },
  ],
  "04-19": [
    {
      year: 1958,
      category: "cumple",
      es: {
        title: "Nace López Ufarte",
        description:
          "«El pequeño diablo» de la Real Sociedad jugó también en el Betis. Extremo zurdo, bajito y con mucha maldad de la buena.",
      },
      en: {
        title: "López Ufarte is born",
        description:
          'Real Sociedad\'s "little devil" also played for Betis. A small left winger, full of the good kind of mischief.',
      },
    },
  ],
  "04-20": [
    {
      year: 1512,
      category: "escocia",
      es: {
        title: "Nace Jacobo V, rey de Escocia",
        description:
          "Cuenta la leyenda que se disfrazaba de campesino para pasear entre su gente. Hoy se pondría una bufanda y entraría en el pub.",
      },
      en: {
        title: "James V of Scotland is born",
        description:
          "Legend says he dressed as a farmer to walk among his people. Today he would put on a scarf and slip into the pub.",
      },
    },
  ],
  "04-21": [
    {
      year: 1992,
      category: "cumple",
      es: {
        title: "Nace Isco",
        description:
          "Lo ganó todo, lo dieron por acabado y en Heliópolis volvió a ser el mejor de la clase. El Betis como balneario: pronto con cita previa.",
      },
      en: {
        title: "Isco is born",
        description:
          "He won everything, was written off, and became the best in the class again at Betis. We are basically a health spa for artists.",
      },
    },
  ],
  "04-22": [
    {
      year: 1982,
      category: "cumple",
      es: {
        title: "Nace Jorge Molina",
        description:
          "Goles en Primera, goles en Segunda y goles a una edad a la que otros ya comentan los partidos por la radio. Un señor.",
      },
      en: {
        title: "Jorge Molina is born",
        description:
          "Goals in the first division, goals in the second, and goals at an age when others are commenting on the radio. A gentleman.",
      },
    },
  ],
  "04-24": [
    {
      year: 1969,
      category: "escocia",
      es: {
        title: "Nace Rory McCann en Glasgow",
        description:
          "El Perro de Juego de Tronos. Ceño fruncido, pocas palabras y buen corazón: el camarero escocés ideal.",
      },
      en: {
        title: "Rory McCann is born in Glasgow",
        description:
          "The Hound in Game of Thrones. A frown, few words and a good heart: the ideal Scottish barman.",
      },
    },
  ],
  "04-25": [
    {
      year: 1963,
      category: "escocia",
      es: {
        title: "Nace David Moyes en Glasgow",
        description:
          "Entrenador escocés de los de verdad. Pasó también por San Sebastián, así que algo de español y de sidra ya sabe.",
      },
      en: {
        title: "David Moyes is born in Glasgow",
        description:
          "A proper Scottish manager. He also coached in San Sebastián, so he knows some Spanish and some cider.",
      },
    },
  ],
  "04-26": [
    {
      year: 1989,
      category: "cumple",
      es: {
        title: "Nace Rubén Pérez",
        description:
          "Centrocampista de Écija que jugó en el Betis. En abril y de Écija: ese calor se lleva dentro.",
      },
      en: {
        title: "Rubén Pérez is born",
        description:
          "A midfielder from Écija, known as the frying pan of Andalusia, who played for Betis. That heat stays with you.",
      },
    },
  ],
  "04-27": [
    {
      year: 1865,
      category: "escocia",
      es: {
        title: "Nace Archibald Leitch en Glasgow",
        description:
          "El arquitecto de los estadios: Ibrox, Anfield, Goodison y Old Trafford llevan su firma. Sin él, los británicos habrían visto el fútbol de pie en un prado.",
      },
      en: {
        title: "Archibald Leitch is born in Glasgow",
        description:
          "The architect of football grounds: Ibrox, Anfield, Goodison Park and Old Trafford all had his touch. Without him, Britain would have watched football standing in a field.",
      },
    },
  ],
  "04-28": [
    {
      year: 1935,
      category: "titulo",
      es: {
        title: "EL BETIS, CAMPEÓN DE LIGA",
        description:
          "0-5 al Racing en Santander y campeones de Liga. Primera División. La buena. Era domingo de Feria y la noticia llegó escrita en las pizarras de las casetas. Imagina el rebujito de esa noche.",
      },
      en: {
        title: "BETIS WIN THE LEAGUE",
        description:
          "A 5-0 win at Racing Santander and Betis are champions of Spain. The first division. The real one. It was the Sunday of the Seville Fair, and the news reached the marquees on chalkboards. Imagine that party.",
      },
    },
  ],
  "04-29": [
    {
      year: 1667,
      category: "escocia",
      es: {
        title: "Nace John Arbuthnot, el padre de John Bull",
        description:
          "Un médico escocés inventó el personaje que representa a Inglaterra. Era una sátira, claro. Los ingleses se lo quedaron.",
      },
      en: {
        title: "John Arbuthnot, who created John Bull, is born",
        description:
          "A Scottish doctor invented the character who stands for England. It was satire, of course. The English kept it.",
      },
    },
  ],
  "04-30": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Betis 2-1 Málaga",
        description:
          "Goles de Fabián y Durmisi, y el Betis con Europa en la mano. De los sustos de otros años a buscar el pasaporte.",
      },
      en: {
        title: "Betis 2-1 Málaga",
        description:
          "Fabián and Durmisi score, and Europe is as good as booked. From the frights of other seasons to digging out the passport.",
      },
    },
  ],
  "05-01": [
    {
      year: 2025,
      category: "europa",
      es: {
        title: "Betis 2-1 Fiorentina",
        description:
          "Ida de la primera semifinal europea de nuestra historia. Marcan Abde y Antony. Fiesta del Trabajo y todo el mundo trabajando: los nervios, sobre todo.",
      },
      en: {
        title: "Betis 2-1 Fiorentina",
        description:
          "The first leg of the first European semi-final in our history, with goals from Abde and Antony. It was Labour Day, and our nerves did all the labour.",
      },
    },
  ],
  "05-02": [
    {
      year: 2012,
      category: "gol",
      es: {
        title: "Sevilla 1-2 Betis, dos faltas de Beñat",
        description:
          "Beñat marca dos goles de falta directa en el campo del vecino. Dos. En el mismo partido. El segundo, al final. La barrera pidió el cambio de sector laboral.",
      },
      en: {
        title: "Sevilla 1-2 Betis, two Beñat free kicks",
        description:
          "Beñat scores two direct free kicks at our neighbours' ground. Two. In one match. The wall is thought to have considered other careers.",
      },
    },
  ],
  "05-03": [
    {
      year: 1952,
      category: "escocia",
      es: {
        title: "Nace Allan Wells en Edimburgo",
        description:
          "Campeón olímpico de los 100 metros en Moscú 1980. En el descanso, de la mesa a la barra, hay béticos que le aguantarían el ritmo.",
      },
      en: {
        title: "Allan Wells is born in Edinburgh",
        description:
          "Olympic 100 metres champion at Moscow 1980. Some Betis fans could match him from the table to the bar at half-time.",
      },
    },
  ],
  "05-04": [
    {
      year: 2023,
      category: "gol",
      es: {
        title: "Athletic 0-1 Betis",
        description:
          "Victoria en San Mamés, por la mínima. Uno a cero fuera de casa: el marcador más elegante y el que más uñas cuesta.",
      },
      en: {
        title: "Athletic Club 0-1 Betis",
        description:
          "A win at San Mamés by the narrowest margin. One-nil away from home: the most elegant score, and the most expensive in fingernails.",
      },
    },
  ],
  "05-05": [
    {
      year: 1983,
      category: "cumple",
      es: {
        title: "Nace Joan Verdú",
        description:
          "Centrocampista fino que vino al Betis. Pase bueno, pelo mejor.",
      },
      en: {
        title: "Joan Verdú is born",
        description:
          "A stylish midfielder who came to Betis. Good passing, even better hair.",
      },
    },
  ],
  "05-06": [
    {
      year: 1980,
      category: "cumple",
      es: {
        title: "Nace Ricardo Oliveira",
        description:
          "El brasileño que marcó en la final de Copa de 2005 y dos goles en Mónaco para meternos en la Champions. Pocas veces ha estado un dinero mejor gastado.",
      },
      en: {
        title: "Ricardo Oliveira is born",
        description:
          "The Brazilian who scored in the 2005 cup final and twice in Monaco to take us into the Champions League. Money has rarely been better spent.",
      },
    },
  ],
  "05-07": [
    {
      year: 1711,
      category: "escocia",
      es: {
        title: "Nace David Hume en Edimburgo",
        description:
          "El filósofo que dudaba de que mañana fuera a salir el sol solo porque salió ayer. Lo mismo hacemos nosotros con el 1-0 en el minuto 85.",
      },
      en: {
        title: "David Hume is born in Edinburgh",
        description:
          "The philosopher who questioned whether the sun must rise tomorrow just because it rose today. We feel the same about being 1-0 up in the 85th minute.",
      },
    },
  ],
  "05-08": [
    {
      year: 2025,
      category: "europa",
      es: {
        title: "El Betis, a una final europea",
        description:
          "Empate a dos en Florencia tras la prórroga, gol de Abde, y a la primera final europea de nuestra historia. Esto sí pasó. Lo hemos comprobado varias veces.",
      },
      en: {
        title: "Betis reach a European final",
        description:
          "A 2-2 draw in Florence after extra time, with Abde scoring, and Betis are in the first European final of their history. This really happened. We have checked several times.",
      },
    },
  ],
  "05-09": [
    {
      year: 1860,
      category: "escocia",
      es: {
        title: "Nace J. M. Barrie, el padre de Peter Pan",
        description:
          "El escocés que imaginó a un niño que no quería crecer. Luego nació Joaquín y lo dejó en aficionado.",
      },
      en: {
        title: "J. M. Barrie, creator of Peter Pan, is born",
        description:
          "The Scot who imagined a boy who wouldn't grow up. Then Joaquín came along and made it look easy.",
      },
    },
  ],
  "05-10": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Valencia 0-3 Betis",
        description:
          "Diecisiete días después de ganarles la Copa, otros tres en Mestalla. Ya parecía personal, pero no: era Willian José.",
      },
      en: {
        title: "Valencia 0-3 Betis",
        description:
          "Seventeen days after beating them in the cup final, another three at the Mestalla. It looked personal, but no: it was just Willian José and friends.",
      },
    },
  ],
  "05-11": [
    {
      year: 1983,
      category: "escocia",
      es: {
        title: "El Aberdeen tumba al Real Madrid",
        description:
          "Final de la Recopa en Gotemburgo: Aberdeen 2-1 Real Madrid, con Alex Ferguson en el banquillo. Escoceses ganando al Madrid bajo la lluvia. Precioso.",
      },
      en: {
        title: "Aberdeen beat Real Madrid",
        description:
          "The Cup Winners' Cup final in Gothenburg: Aberdeen 2-1 Real Madrid, with Alex Ferguson in charge. Scots beating Madrid in the rain. Beautiful.",
      },
    },
  ],
  "05-12": [
    {
      year: 1987,
      category: "cumple",
      es: {
        title: "Nace Jonathan Pereira",
        description:
          "Delantero gallego, pequeño y eléctrico, clave en el ascenso de 2011. Los centrales lo buscaban y él ya se había ido.",
      },
      en: {
        title: "Jonathan Pereira is born",
        description:
          "A small, electric striker from Galicia who helped win promotion in 2011. Defenders looked for him, but he had already left.",
      },
    },
  ],
  "05-13": [
    {
      year: 1987,
      category: "cumple",
      es: {
        title: "Nace Antonio Adán",
        description:
          "El portero de los años de volver a Primera y quedarse. Paraba penaltis, uno contra uno y conatos de infarto.",
      },
      en: {
        title: "Antonio Adán is born",
        description:
          "Our goalkeeper in the years of going up and staying up. He saved penalties, one-on-ones and several heart attacks.",
      },
    },
  ],
  "05-14": [
    {
      year: 1952,
      category: "escocia",
      es: {
        title: "Nace David Byrne en Dumbarton",
        description:
          "El de Talking Heads y el traje gigante. «¿Cómo he llegado hasta aquí?», canta. Lo mismo se pregunta cada bético en Edimburgo un martes de enero.",
      },
      en: {
        title: "David Byrne is born in Dumbarton",
        description:
          'Talking Heads and that giant suit. "How did I get here?", he sings. So does every Sevillian in Edinburgh on a Tuesday in January.',
      },
    },
  ],
  "05-15": [
    {
      year: 2011,
      category: "titulo",
      es: {
        title: "Ascenso... perdiendo",
        description:
          "El Betis sube a Primera después de perder 3-1 en Tarragona, porque el Granada tampoco ganó. Subir de categoría perdiendo: el club ha entendido su propio lema mejor que nadie.",
      },
      en: {
        title: "Promoted... by losing",
        description:
          "Betis go up to the first division after losing 3-1 at Tarragona, because Granada lost too. Winning promotion with a defeat: no club has ever understood its own motto so well.",
      },
    },
  ],
  "05-16": [
    {
      year: 1929,
      category: "curiosidad",
      es: {
        title: "Primera gala de los Óscar",
        description:
          "La entrega duró unos quince minutos. Quince. Hoy, en quince minutos, el primer premiado todavía está dando las gracias a su dentista. Mi tía da discursos más largos para pedir la sal.",
      },
      en: {
        title: "The first Oscars ceremony",
        description:
          "Handing out the awards took about fifteen minutes. Fifteen. These days, after fifteen minutes, the first winner is still thanking his dentist. My aunt makes longer speeches to ask for the salt.",
      },
    },
  ],
  "05-17": [
    {
      year: 1985,
      category: "cumple",
      es: {
        title: "Nace Javi Chica",
        description:
          "Lateral que cruzó España para jugar en el Betis. Corría la banda como si se hubiera dejado el fuego encendido.",
      },
      en: {
        title: "Javi Chica is born",
        description:
          "A full-back who crossed Spain to play for Betis. He ran the wing as if he'd left the cooker on.",
      },
    },
  ],
  "05-18": [
    {
      year: 1975,
      category: "escocia",
      es: {
        title: "Nace John Higgins",
        description:
          "Escocés, cuatro veces campeón del mundo de snooker y especialista en remontar cuando todos se iban a casa. Bético en potencia.",
      },
      en: {
        title: "John Higgins is born",
        description:
          "A Scot, four times world snooker champion and a specialist in comebacks when everyone was heading home. Potential Betis material.",
      },
    },
  ],
  "05-19": [
    {
      year: 2019,
      category: "gol",
      es: {
        title: "Real Madrid 0-2 Betis",
        description:
          "Loren y Jesé en el Bernabéu, a las doce de la mañana. El desayuno de los campeones, aunque ese año no ganáramos nada.",
      },
      en: {
        title: "Real Madrid 0-2 Betis",
        description:
          "Loren and Jesé score at the Bernabéu, at noon. Breakfast of champions, even if we won nothing that year.",
      },
    },
  ],
  "05-20": [
    {
      year: 1993,
      category: "cumple",
      es: {
        title: "Nace Juanmi",
        description:
          "El malagueño que marcó el gol del triunfo en el Camp Nou en 2021, en una temporada en la que marcaba hasta en los entrenamientos de otros.",
      },
      en: {
        title: "Juanmi is born",
        description:
          "The man from Málaga who scored the winner at the Camp Nou in 2021, in a season when he couldn't stop scoring.",
      },
    },
  ],
  "05-21": [
    {
      year: 1904,
      category: "fundacion",
      es: {
        title: "Se funda la FIFA en París",
        description:
          "Siete países se reúnen para poner orden en el fútbol. Los inventores, los británicos, no fueron: dijeron que aquello no iba a durar. Lo mismo que dijo mi padre de la freidora de aire.",
      },
      en: {
        title: "FIFA is founded in Paris",
        description:
          "Seven countries meet to bring some order to football. The British, who invented it, didn't turn up: it didn't look like it would last. My dad said the same about the air fryer.",
      },
    },
  ],
  "05-23": [
    {
      year: 2019,
      category: "anecdota",
      es: {
        title: "DC United 2-5 Betis",
        description:
          "Gira por Estados Unidos y cinco goles en Washington. Marcó hasta Bartra. La conquista de América, versión Heliópolis.",
      },
      en: {
        title: "D.C. United 2-5 Betis",
        description:
          "A post-season trip to the United States and five goals in Washington. Even Bartra scored. The conquest of America, Heliópolis edition.",
      },
    },
  ],
  "05-24": [
    {
      year: 2015,
      category: "titulo",
      es: {
        title: "Campeones de Segunda y vuelta a Primera",
        description:
          "3-0 al Alcorcón, ascenso y título con dos jornadas de sobra. La Segunda fue como un Erasmus: se aprende, se sufre y se vuelve con ganas de comida de casa.",
      },
      en: {
        title: "Second division champions, and back up",
        description:
          "Alcorcón beaten 3-0, promoted as champions with two games to spare. The second division was like a year abroad: you learn, you suffer, and you come back craving home cooking.",
      },
    },
  ],
  "05-25": [
    {
      year: 1967,
      category: "escocia",
      es: {
        title: "Los Leones de Lisboa",
        description:
          "El Celtic gana la Copa de Europa al Inter, 2-1, con un equipo de chavales nacidos todos cerca de Glasgow. El primer club británico en lograrlo. Algunos dejaron la dentadura postiza en la gorra del portero.",
      },
      en: {
        title: "The Lisbon Lions",
        description:
          "Celtic beat Inter 2-1 to win the European Cup with a team born within 30 miles of Glasgow, the first British club to do it. Some of them left their false teeth in the goalkeeper's cap.",
      },
    },
  ],
  "05-26": [
    {
      year: 2017,
      category: "fichaje",
      es: {
        title: "Quique Setién, entrenador del Betis",
        description:
          "Llega el hombre que juega al fútbol como si fuera ajedrez. Posesión, toque, posesión, toque. En su primer año, sextos y a Europa.",
      },
      en: {
        title: "Quique Setién takes over",
        description:
          "In comes the man who plays football as if it were chess. Possession, pass, possession, pass. In his first year: sixth place and Europe.",
      },
    },
  ],
  "05-27": [
    {
      year: 1934,
      category: "anecdota",
      es: {
        title: "Primer internacional del Betis",
        description:
          "Simón Lecue debuta con España, nada menos que en un Mundial. El primer bético en la selección. Tardaron lo suyo en darse cuenta.",
      },
      en: {
        title: "Our first international",
        description:
          "Simón Lecue plays for Spain, at a World Cup no less, and becomes the first Betis international. It took them long enough to notice.",
      },
    },
  ],
  "05-28": [
    {
      year: 2025,
      category: "europa",
      es: {
        title: "La primera final europea",
        description:
          "Breslavia. Marca Abde a los nueve minutos y durante una hora el Betis va ganando una final europea. Una hora. Hay gente que aprovechó para llamar a su ex. Lo que pasó después no lo apuntamos: se acabó el boli.",
      },
      en: {
        title: "Our first European final",
        description:
          "Wrocław. Abde scores after nine minutes and for almost an hour Betis are winning a European final. Almost an hour. Some people used the time to ring their ex. We have no notes on what happened next: the pen ran out.",
      },
    },
  ],
  "05-29": [
    {
      year: 1953,
      category: "curiosidad",
      es: {
        title: "Hillary y Tenzing coronan el Everest",
        description:
          "Llegaron arriba, estuvieron un cuarto de hora, se comieron unos dulces y para abajo. Ocho mil ochocientos metros para un picnic. Y luego uno se queja de las escaleras de Gol Norte.",
      },
      en: {
        title: "Hillary and Tenzing reach the top of Everest",
        description:
          "They got to the top, stayed a quarter of an hour, had some sweets and went back down. Nearly nine kilometres up for a picnic. And I complain about carrying the shopping to a top-floor flat in Marchmont.",
      },
    },
  ],
  "05-30": [
    {
      year: 1908,
      category: "curiosidad",
      es: {
        title: "Nace Mel Blanc, la voz de Bugs Bunny",
        description:
          "También era el Pato Lucas, Porky y Piolín. Discutían los cuatro y era él solo, en una habitación, a gritos. Lo mismo que hago yo viendo el fútbol, y a mí no me paga nadie.",
      },
      en: {
        title: "Mel Blanc is born, the voice of Bugs Bunny",
        description:
          "He was also Daffy Duck, Porky Pig and Tweety. The four of them would argue and it was just him, alone in a room, shouting. I do exactly that during the football, and nobody pays me.",
      },
    },
  ],
  "05-31": [
    {
      year: 1910,
      category: "cumple",
      es: {
        title: "Nace Ferdinand Daučík",
        description:
          "Entrenador trotamundos que pasó dos veces por el Betis y era cuñado de Kubala. Tuvo más equipos que maletas.",
      },
      en: {
        title: "Ferdinand Daučík is born",
        description:
          "A globetrotting coach who managed Betis twice and was also Kubala's brother-in-law. He had more clubs than suitcases.",
      },
    },
  ],
  "06-01": [
    {
      year: 1946,
      category: "escocia",
      es: {
        title: "Nace Brian Cox en Dundee",
        description:
          "Logan Roy en Succession. Escocés, y con un insulto listo para cualquier ocasión, incluida la felicitación de hoy.",
      },
      en: {
        title: "Brian Cox is born in Dundee",
        description:
          "Logan Roy in Succession. A Scot with an insult ready for any occasion, including today's birthday wishes.",
      },
    },
  ],
  "06-02": [
    {
      year: 1988,
      category: "cumple",
      es: {
        title: "Nace Takashi Inui",
        description:
          "El japonés de la sonrisa y del regate. Estuvo poco en el Betis, pero en Kioto seguro que algún niño duerme en verdiblanco.",
      },
      en: {
        title: "Takashi Inui is born",
        description:
          "The Japanese winger with the smile and the dribble. He wasn't at Betis long, but some child in Japan surely sleeps in green and white.",
      },
    },
  ],
  "06-03": [
    {
      year: 1986,
      category: "curiosidad",
      es: {
        title: "Nace Rafa Nadal",
        description:
          "Catorce Roland Garros. Antes de cada saque se tocaba el pantalón, la nariz, una oreja, la otra, y colocaba las botellas. Mi abuelo hace lo mismo antes de sentarse a ver al Betis y no le dan copa ninguna.",
      },
      en: {
        title: "Rafa Nadal is born",
        description:
          "Fourteen French Opens. Before every serve he adjusted his shorts, his nose, one ear, the other, and lined up his bottles. My grandad does the same before he sits down to watch Betis, and nobody gives him a cup.",
      },
    },
  ],
  "06-04": [
    {
      year: 2023,
      category: "anecdota",
      es: {
        title: "El último partido de Joaquín",
        description:
          "Contra el Valencia, con 41 años y las piernas de un chaval. De un chaval de 41 años. Se despidió, contó un chiste, se volvió a despedir y contó otro. Creemos que todavía sigue allí.",
      },
      en: {
        title: "Joaquín's last match",
        description:
          "Against Valencia, aged 41, with the legs of a young lad. A young lad of 41. He said goodbye, told a joke, said goodbye again and told another. We think he is still there.",
      },
    },
  ],
  "06-05": [
    {
      year: 1982,
      category: "cumple",
      es: {
        title: "Nace Achille Emana",
        description:
          "Camerunés, potente y con gol. Cuando arrancaba, lo sensato era apartarse y aplaudir.",
      },
      en: {
        title: "Achille Emana is born",
        description:
          "A powerful Cameroonian with goals in him. Once he got going, the sensible thing was to step aside and clap.",
      },
    },
  ],
  "06-06": [
    {
      year: 1959,
      category: "anecdota",
      es: {
        title: "Se hizo la luz",
        description:
          "Se inaugura la iluminación eléctrica del estadio. Desde entonces también podemos sufrir de noche.",
      },
      en: {
        title: "Let there be light",
        description:
          "The stadium's floodlights are switched on for the first time. Since then we have been able to suffer at night as well.",
      },
    },
  ],
  "06-07": [
    {
      year: 1868,
      category: "escocia",
      es: {
        title: "Nace Charles Rennie Mackintosh en Glasgow",
        description:
          "Arquitecto y diseñador. Sus sillas son preciosas y nadie ha aguantado una prórroga sentado en ellas.",
      },
      en: {
        title: "Charles Rennie Mackintosh is born in Glasgow",
        description:
          "Architect and designer. His chairs are beautiful, and nobody has ever sat through extra time in one.",
      },
    },
  ],
  "06-08": [
    {
      year: 1993,
      category: "cumple",
      es: {
        title: "Nace Álex Moreno",
        description:
          "Lateral izquierdo con motor de moto y campeón de Copa en 2022. Hacía la banda entera mientras los demás leíamos la alineación.",
      },
      en: {
        title: "Álex Moreno is born",
        description:
          "A left-back with a motorbike engine and a cup winner in 2022. He could cover the whole wing while the rest of us were reading the line-up.",
      },
    },
  ],
  "06-09": [
    {
      year: 1983,
      category: "cumple",
      es: {
        title: "Nace Sergio García",
        description:
          "Campeón de Europa con España en 2008 siendo jugador de Segunda poco después con el Betis. El fútbol y sus ascensores.",
      },
      en: {
        title: "Sergio García is born",
        description:
          "A European champion with Spain in 2008, and soon a second-division striker with Betis. Football and its lifts.",
      },
    },
  ],
  "06-10": [
    {
      year: 2002,
      category: "escocia",
      es: {
        title: "Nace Aaron Hickey en Glasgow",
        description:
          "Lateral escocés que salió del Hearts de Edimburgo siendo un crío y se marchó a Italia. Cambió la lluvia por el sol: camino contrario al nuestro.",
      },
      en: {
        title: "Aaron Hickey is born in Glasgow",
        description:
          "A Scotland full-back who left Hearts as a teenager and moved to Italy. He swapped rain for sunshine: exactly the opposite of us.",
      },
    },
  ],
  "06-11": [
    {
      year: 2005,
      category: "titulo",
      es: {
        title: "BETIS CAMPEÓN DE COPA",
        description:
          "Betis 2-1 Osasuna en el Calderón. Marca Oliveira, empata Aloisi y en la prórroga aparece Dani, canterano, para hacernos llorar a todos. Copa y Champions el mismo año. Nadie durmió.",
      },
      en: {
        title: "BETIS WIN THE COPA DEL REY",
        description:
          "Betis 2-1 Osasuna at the Calderón. Oliveira scores, Aloisi equalises, and in extra time Dani, one of our own, makes everybody cry. The cup and a Champions League place in the same year. Nobody slept.",
      },
    },
  ],
  "06-12": [
    {
      year: 1973,
      category: "cumple",
      es: {
        title: "Nace Victor Ikpeba",
        description:
          "«El príncipe de Mónaco», nigeriano y Balón de Oro africano. También vino al Betis. Por la corona de nuestro escudo, seguramente.",
      },
      en: {
        title: "Victor Ikpeba is born",
        description:
          'The Nigerian "Prince of Monaco" and African Footballer of the Year. He also came to Betis. It was probably the crown on our badge.',
      },
    },
  ],
  "06-13": [
    {
      year: 1831,
      category: "escocia",
      es: {
        title: "Nace James Clerk Maxwell en Edimburgo",
        description:
          "Unió la electricidad, el magnetismo y la luz en unas pocas ecuaciones. El penalti por mano sigue sin explicarlo nadie.",
      },
      en: {
        title: "James Clerk Maxwell is born in Edinburgh",
        description:
          "He united electricity, magnetism and light in a few equations. Nobody has yet done the same for the handball rule.",
      },
    },
  ],
  "06-14": [
    {
      year: 1726,
      category: "escocia",
      es: {
        title: "Nace James Hutton en Edimburgo",
        description:
          "El padre de la geología se dio cuenta de que la Tierra es viejísima mirando piedras. A nosotros nos pasa mirando la fecha de nuestra única Liga.",
      },
      en: {
        title: "James Hutton is born in Edinburgh",
        description:
          "The father of modern geology worked out how old the Earth is by looking at rocks. We get the same feeling looking at the date of our only league title.",
      },
    },
  ],
  "06-15": [
    {
      year: 2009,
      category: "anecdota",
      es: {
        title: "Yo voy, Betis",
        description:
          "Más de 60.000 béticos salen a pasear por Sevilla a la vez, en junio, con la bufanda puesta. En junio. En Sevilla. Eso no es afición: eso es un baño turco con himno.",
      },
      en: {
        title: "Sixty thousand in the street",
        description:
          "More than 60,000 Betis fans go for a walk through Seville at the same time, in June, wearing scarves. In June. In Seville. That is not a fan base. That is a Turkish bath with an anthem.",
      },
    },
  ],
  "06-16": [
    {
      year: 1890,
      category: "escocia",
      es: {
        title: "Nace Stan Laurel, el Flaco",
        description:
          "El flaco de El Gordo y el Flaco debutó de chaval en un teatro de Glasgow, con el traje de su padre. Su padre se enteró esa misma noche. No se conoce regañina mejor aprovechada en la historia del espectáculo.",
      },
      en: {
        title: "Stan Laurel is born",
        description:
          "The thin half of Laurel and Hardy made his stage debut as a lad in a Glasgow music hall, wearing his father's suit. His father found out that same night. No telling-off in show business has ever paid off better.",
      },
    },
  ],
  "06-17": [
    {
      year: 1985,
      category: "cumple",
      es: {
        title: "Nace Rafael Sóbis",
        description:
          "Campeón de la Libertadores antes de venir a Heliópolis. Otro brasileño de verdiblanco: a estas alturas, es una tradición.",
      },
      en: {
        title: "Rafael Sóbis is born",
        description:
          "He won the Copa Libertadores before joining us. Another Brazilian in green and white: at this point it is a tradition.",
      },
    },
  ],
  "06-18": [
    {
      year: 1986,
      category: "escocia",
      es: {
        title: "Nace Richard Madden",
        description:
          "Escocés y Robb Stark en Juego de Tronos. Fue a una boda y salió mal. Por eso a las bodas en día de derbi no se va.",
      },
      en: {
        title: "Richard Madden is born",
        description:
          "A Scot, and Robb Stark in Game of Thrones. He went to a wedding and it ended badly. That is why you never accept invitations on derby day.",
      },
    },
  ],
  "06-19": [
    {
      year: 2016,
      category: "titulo",
      es: {
        title: "Las chicas, a Primera",
        description:
          "El Betis femenino gana la fase final y sube a Primera División. Mismo escudo, mismos nervios, mismo manque pierda.",
      },
      en: {
        title: "The women's team go up",
        description:
          "Betis Féminas win the play-off and are promoted to the first division. Same badge, same nerves, same manque pierda.",
      },
    },
  ],
  "06-20": [
    {
      year: 1975,
      category: "curiosidad",
      es: {
        title: "Se estrena Tiburón",
        description:
          "El tiburón mecánico se averiaba tanto que Spielberg tuvo que rodar media película sin él. Un delantero que no aparece en todo el partido y aun así todo el mundo le tiene miedo. Hemos fichado a tres así.",
      },
      en: {
        title: "Jaws opens in cinemas",
        description:
          "The mechanical shark broke down so often that Spielberg had to shoot half the film without it. A striker who doesn't show up all match and still terrifies everyone. We have signed three of those.",
      },
    },
  ],
  "06-21": [
    {
      year: 1931,
      category: "anecdota",
      es: {
        title: "Primera final de Copa",
        description:
          "El Betis, primer equipo andaluz en jugar una final de Copa. Gana el Athletic, 3-1. Nos la guardamos 46 años y se la devolvimos en 1977.",
      },
      en: {
        title: "Our first cup final",
        description:
          "Betis become the first Andalusian team in a Spanish cup final. Athletic Club win 3-1. We kept the receipt for 46 years and settled up in 1977.",
      },
    },
  ],
  "06-22": [
    {
      year: 1961,
      category: "escocia",
      es: {
        title: "Nace Jimmy Somerville en Glasgow",
        description:
          "El falsete más famoso de los ochenta. Esa nota de «Smalltown Boy» solo la alcanza él, y cualquier bético cuando el VAR anula un gol.",
      },
      en: {
        title: "Jimmy Somerville is born in Glasgow",
        description:
          "The most famous falsetto of the eighties. Only he can hit that note in Smalltown Boy. Well, he and any Betis fan when VAR rules out a goal.",
      },
    },
  ],
  "06-23": [
    {
      year: 1975,
      category: "escocia",
      es: {
        title: "Nace KT Tunstall en Edimburgo",
        description:
          "Cantante y maestra del pedal de bucle: ella sola suena como una banda. Como el que canta solo el himno en la parada del autobús.",
      },
      en: {
        title: "KT Tunstall is born in Edinburgh",
        description:
          "Singer and queen of the loop pedal: one woman who sounds like a whole band. Like that one fan singing the anthem alone at the bus stop.",
      },
    },
  ],
  "06-24": [
    {
      year: 1987,
      category: "curiosidad",
      es: {
        title: "Nace Leo Messi",
        description:
          "En 2019 nos metió tres en el Villamarín y lo aplaudimos de pie. Nos robó la cartera con tanto arte que le dimos también el reloj.",
      },
      en: {
        title: "Leo Messi is born",
        description:
          "In 2019 he put three past us at the Villamarín and we gave him a standing ovation. He picked our pocket so beautifully that we handed him the watch as well.",
      },
    },
    {
      year: 1314,
      category: "escocia",
      es: {
        title: "Batalla de Bannockburn",
        description:
          "Escocia gana en casa contra todo pronóstico. La víspera, Robert the Bruce le partió el casco a un caballero inglés de un hachazo, y cuentan que solo se quejó de una cosa: que se le había roto el hacha. Era la buena.",
      },
      en: {
        title: "The Battle of Bannockburn",
        description:
          "Scotland win at home against all the odds. The day before, Robert the Bruce split an English knight's helmet with one swing of his axe, and they say he had only one complaint: he had broken the axe. It was the good one.",
      },
    },
  ],
  "06-25": [
    {
      year: 1977,
      category: "titulo",
      es: {
        title: "20 penaltis para una Copa",
        description:
          "Primera Copa del Rey de la historia, y del Betis. 2-2 con el Athletic y una tanda de 20 penaltis: 8-7. Esnaola, el portero, marcó el suyo y paró el último, el de Iribar, el otro portero. Nadie ha escrito un final mejor.",
      },
      en: {
        title: "20 penalties for a cup",
        description:
          "The first ever Copa del Rey, and it is ours. 2-2 with Athletic Club, then a 20-penalty shoot-out: 8-7. Our goalkeeper Esnaola scored his and then saved the last one, taken by the other goalkeeper, Iribar. Nobody has written a better ending.",
      },
    },
  ],
  "06-26": [
    {
      year: 1992,
      category: "cumple",
      es: {
        title: "Nace Joel Campbell",
        description:
          "El costarricense que nos trajo goles y regates en 2013. Buena sonrisa y mejor zancada.",
      },
      en: {
        title: "Joel Campbell is born",
        description:
          "The Costa Rican who dribbled his way through a season at Betis. A great smile and an even better stride.",
      },
    },
  ],
  "06-27": [
    {
      year: 1981,
      category: "cumple",
      es: {
        title: "Nace Rubén Castro",
        description:
          "Máximo goleador de la historia del Betis, con 147 goles. Canario. Aparecía poco en la foto y mucho en el marcador.",
      },
      en: {
        title: "Rubén Castro is born",
        description:
          "The top scorer in Betis history, with 147 goals. A quiet man from Gran Canaria who let the scoreboard do the talking.",
      },
    },
  ],
  "06-28": [
    {
      year: 1926,
      category: "curiosidad",
      es: {
        title: "Nace Mel Brooks",
        description:
          "El de El jovencito Frankenstein. Un doctor junta trozos de varios señores, le da a una palanca y sale uno que baila claqué. Es un mercado de invierno. Con mejor resultado, pero es un mercado de invierno.",
      },
      en: {
        title: "Mel Brooks is born",
        description:
          "The man behind Young Frankenstein. A doctor stitches together bits of several gentlemen, pulls a lever and gets one who can tap dance. That is a January transfer window. A successful one, but a January transfer window.",
      },
    },
  ],
  "06-29": [
    {
      year: 1920,
      category: "cumple",
      es: {
        title: "Nace César Rodríguez",
        description:
          "Leyenda del Barcelona con cientos de goles, que luego se sentó en el banquillo del Betis. Aquí aprendió lo que era sufrir.",
      },
      en: {
        title: "César Rodríguez is born",
        description:
          "A Barcelona legend with hundreds of goals who later coached Betis. That is where he learned about suffering.",
      },
    },
  ],
  "06-30": [
    {
      year: 1992,
      category: "anecdota",
      es: {
        title: "Los béticos salvan al Betis",
        description:
          "Último día para reunir 1.175 millones de pesetas y convertirse en sociedad anónima. La gente puso lo que tenía. Huchas rotas por toda Sevilla.",
      },
      en: {
        title: "The fans save the club",
        description:
          "The last day to raise 1,175 million pesetas and become a public company. People gave what they had. All over Seville, piggy banks met their end.",
      },
    },
  ],
  "07-01": [
    {
      year: 1979,
      category: "curiosidad",
      es: {
        title: "Sale a la venta el Walkman",
        description:
          "Por primera vez se podía andar por la calle cantando a gritos sin oírse uno mismo. Los demás sí nos oían. Desde aquí, perdón a la señora del autobús número 10.",
      },
      en: {
        title: "The Walkman goes on sale",
        description:
          "For the first time you could walk down the street singing at the top of your voice without hearing yourself. Everyone else could hear. We would like to apologise to the lady on the number 10 bus.",
      },
    },
  ],
  "07-02": [
    {
      year: 1900,
      category: "curiosidad",
      es: {
        title: "Primer vuelo de un zepelín",
        description:
          "Ciento veintiocho metros de globo, dieciocho minutos de vuelo y al agua. Grande, caro, lento de giro y duró dieciocho minutos. No vamos a decir nombres. Llevaba el nueve.",
      },
      en: {
        title: "The first zeppelin takes off",
        description:
          "A hundred and twenty-eight metres of balloon, about eighteen minutes in the air and down onto the lake. Big, expensive, slow to turn and gone after eighteen minutes. We won't name names. He wore number nine.",
      },
    },
  ],
  "07-03": [
    {
      year: 1728,
      category: "escocia",
      es: {
        title: "Nace el arquitecto Robert Adam",
        description:
          "Escocés de Kirkcaldy, diseñó Charlotte Square en Edimburgo. Todo simetría y calma. Nunca vio un partido nuestro.",
      },
      en: {
        title: "Architect Robert Adam is born",
        description:
          "Born in Kirkcaldy, he designed Charlotte Square in Edinburgh. All symmetry and calm. He never watched one of our matches.",
      },
    },
  ],
  "07-04": [
    {
      year: 1862,
      category: "curiosidad",
      es: {
        title:
          "A Lewis Carroll se le ocurre Alicia en el País de las Maravillas",
        description:
          "Se lo inventó sobre la marcha, en una barca, para entretener a unas niñas. Un conejo con prisa, un gato que desaparece y una reina dando gritos. O sea, llegar tarde al Villamarín.",
      },
      en: {
        title: "Lewis Carroll comes up with Alice in Wonderland",
        description:
          "He made it up as he went along, in a rowing boat, to entertain some children. A rabbit in a hurry, a cat that vanishes and a queen shouting at everybody. In other words, any queue at Edinburgh Airport.",
      },
    },
  ],
  "07-06": [
    {
      year: 1925,
      category: "anecdota",
      es: {
        title: "Un pasodoble para el Betis",
        description:
          "El maestro Manuel López Farfán, el de las marchas de Semana Santa, compone con Andrés Egea el pasodoble «Real Betis Balompié». El club cumplía la mayoría de edad y ya tenía banda sonora.",
      },
      en: {
        title: "A pasodoble for Betis",
        description:
          'Manuel López Farfán, famous for his Holy Week marches, writes the pasodoble "Real Betis Balompié" with Andrés Egea. The club was just coming of age and already had a soundtrack.',
      },
    },
  ],
  "07-07": [
    {
      year: 2013,
      category: "escocia",
      es: {
        title: "Andy Murray gana Wimbledon",
        description:
          "Un escocés de Dunblane acaba con 77 años de sequía británica. Setenta y siete. Los béticos entendemos de esperar y de llorar cuando llega.",
      },
      en: {
        title: "Andy Murray wins Wimbledon",
        description:
          "A Scot from Dunblane ends a 77-year British wait. Seventy-seven. Betis fans know all about waiting, and about crying when it finally comes.",
      },
    },
  ],
  "07-08": [
    {
      year: 1988,
      category: "cumple",
      es: {
        title: "Nace Miki Roqué",
        description:
          "Central, valiente y bético para siempre. Hoy es su cumpleaños y lo celebramos con su número: el 26. Un aplauso, y que se oiga en Nervión.",
      },
      en: {
        title: "Miki Roqué is born",
        description:
          "A centre-back, brave and Bético for ever. Today is his birthday and we celebrate with his number: 26. A round of applause, and make sure they hear it across town.",
      },
    },
  ],
  "07-09": [
    {
      year: 2020,
      category: "fichaje",
      es: {
        title: "Llega Pellegrini, el Ingeniero",
        description:
          "Manuel Pellegrini firma por el Betis. El hombre tenía un plan, una carrera de ingeniero y cara de no haber celebrado nada nunca. Dos años después, campeones de Copa.",
      },
      en: {
        title: "Pellegrini, the Engineer, arrives",
        description:
          "Manuel Pellegrini signs for Betis. The man had a plan, an engineering degree and the face of someone who has never celebrated anything. Two years later: cup winners.",
      },
    },
  ],
  "07-10": [
    {
      year: 1996,
      category: "fichaje",
      es: {
        title: "Finidi ficha por el Betis",
        description:
          "El Betis ficha a un campeón de Europa del Ajax. La gente preguntó si era una errata. No lo era. Y encima traía sombrero.",
      },
      en: {
        title: "Betis sign Finidi George",
        description:
          "Betis sign a European champion from Ajax. People asked if it was a misprint. It wasn't. And he brought a hat.",
      },
    },
  ],
  "07-11": [
    {
      year: 1994,
      category: "escocia",
      es: {
        title: "Nace Nina Nesbitt en Edimburgo",
        description:
          "Cantautora. Letras de desamor con guitarra: justo lo que hace falta un domingo de derrota.",
      },
      en: {
        title: "Nina Nesbitt is born in Edinburgh",
        description:
          "A singer-songwriter. Heartbreak and a guitar: exactly what a Sunday defeat calls for.",
      },
    },
  ],
  "07-12": [
    {
      year: 1986,
      category: "cumple",
      es: {
        title: "Nace Didier Digard",
        description:
          "Centrocampista francés de los que rascan y reparten. Luego se hizo entrenador, así que ahora rasca y reparte desde la banda.",
      },
      en: {
        title: "Didier Digard is born",
        description:
          "A tough French midfielder who later became a coach, so now he does the tackling from the touchline.",
      },
    },
  ],
  "07-13": [
    {
      year: 1996,
      category: "escocia",
      es: {
        title: "Nace Ché Adams",
        description:
          "Delantero de Escocia nacido en Inglaterra. Uno es de donde quiere el corazón. Lo sabe cualquier bético nacido en Nervión.",
      },
      en: {
        title: "Ché Adams is born",
        description:
          "A Scotland striker born in England. You are from wherever your heart says. Ask any Betis fan born in Nervión.",
      },
    },
  ],
  "07-14": [
    {
      year: 1910,
      category: "curiosidad",
      es: {
        title: "Nace William Hanna, el de Hanna-Barbera",
        description:
          "Con su amigo Barbera creó a Tom y Jerry: un gato que lleva desde 1940 intentándolo y no lo consigue, y al día siguiente vuelve. Que alguien le mande ya el carné a ese gato.",
      },
      en: {
        title: "William Hanna is born, half of Hanna-Barbera",
        description:
          "With his friend Barbera he created Tom and Jerry: a cat who has been trying since 1940, never manages it and is back the next day. Somebody please send that cat a membership card.",
      },
    },
  ],
  "07-15": [
    {
      year: 1934,
      category: "cumple",
      es: {
        title: "Nace Enrique Mateos",
        description:
          "Ganó varias Copas de Europa con el Madrid y también jugó en el Betis. Se conoce que le faltaba emoción.",
      },
      en: {
        title: "Enrique Mateos is born",
        description:
          "He won several European Cups with Real Madrid and also played for Betis. Presumably he was missing the excitement.",
      },
    },
  ],
  "07-16": [
    {
      year: 1936,
      category: "fundacion",
      es: {
        title: "El Betis, inquilino en Heliópolis",
        description:
          "Firma con el Ayuntamiento del alquiler del estadio de la Exposición. Diez años de contrato. Noventa después, ahí sigue el sentimiento, y los muebles.",
      },
      en: {
        title: "Betis move to Heliópolis",
        description:
          "The club signs a ten-year lease on the Exhibition stadium with the city council. Ninety years on, our hearts are still there, and so is the furniture.",
      },
    },
  ],
  "07-17": [
    {
      year: 2021,
      category: "anecdota",
      es: {
        title: "Winterthur 0-4 Betis",
        description:
          "Pretemporada en Suiza, cuatro goles y uno de Yassin Fekir, el hermano. Julio es el mes en que todo el mundo es titular.",
      },
      en: {
        title: "Winterthur 0-4 Betis",
        description:
          "Pre-season in Switzerland: four goals, one of them from Yassin Fekir, the brother. In July, everybody is in the starting eleven.",
      },
    },
  ],
  "07-18": [
    {
      year: 1938,
      category: "escocia",
      es: {
        title: "Nace Ian Stewart, el sexto Rolling Stone",
        description:
          "Pianista escocés y fundador de los Stones, al que apartaron de la foto por no dar la imagen. Siguió con ellos toda la vida. Eso es ser de los tuyos manque pierda.",
      },
      en: {
        title: "Ian Stewart, the sixth Rolling Stone, is born",
        description:
          "A Scottish pianist and founder member, dropped from the photos for not looking the part. He stayed with them all his life anyway. That is loyalty, manque pierda.",
      },
    },
  ],
  "07-19": [
    {
      year: 1945,
      category: "escocia",
      es: {
        title: "Nace Richard Henderson en Edimburgo",
        description:
          "Nobel de Química por ver moléculas congeladas. Congelado en Edimburgo se ve todo clarísimo.",
      },
      en: {
        title: "Richard Henderson is born in Edinburgh",
        description:
          "Nobel Prize in Chemistry for looking at frozen molecules. Everything is very clear when you're frozen in Edinburgh.",
      },
    },
  ],
  "07-20": [
    {
      year: 2024,
      category: "anecdota",
      es: {
        title: "Salzburgo 1-5 Betis",
        description:
          "Cinco goles en Austria en pretemporada. Mozart nació en Salzburgo, pero aquella tarde la música la pusimos nosotros.",
      },
      en: {
        title: "Salzburg 1-5 Betis",
        description:
          "Five pre-season goals in Austria. Mozart was born in Salzburg, but that afternoon the music was ours.",
      },
    },
  ],
  "07-21": [
    {
      year: 1981,
      category: "cumple",
      es: {
        title: "NACE JOAQUÍN",
        description:
          "El Puerto de Santa María. Nace el capitán, el del regate y el del chiste. 622 partidos en Primera, tres Copas en total y ni un solo minuto aburrido. Hoy es fiesta en nuestro calendario.",
      },
      en: {
        title: "JOAQUÍN IS BORN",
        description:
          "El Puerto de Santa María. The captain is born: the dribbler, the joker. 622 matches in the first division, three cups in all and not one dull minute. In our calendar, today is a holiday.",
      },
    },
  ],
  "07-22": [
    {
      year: 2019,
      category: "fichaje",
      es: {
        title: "Fekir ficha por el Betis",
        description:
          "Campeón del mundo con Francia y firma en Heliópolis. Vino con su hermano, con su zurda y con ganas. Medio mundo preguntó por qué. Nosotros, por la camiseta.",
      },
      en: {
        title: "Nabil Fekir signs for Betis",
        description:
          "A World Cup winner with France signs for Betis. He brought his brother, his left foot and plenty of appetite. Half the world asked why. We asked where to buy the shirt.",
      },
    },
  ],
  "07-23": [
    {
      year: 1976,
      category: "cumple",
      es: {
        title: "Nace Juanito, el central",
        description:
          "Diez años de verdiblanco, campeón de Copa en 2005 y de Europa con España en 2008. Marcaba goles de cabeza y ponía orden.",
      },
      en: {
        title: "Juanito, the centre-back, is born",
        description:
          "A decade in green and white, cup winner in 2005 and European champion with Spain in 2008. He scored headers and kept order.",
      },
    },
  ],
  "07-24": [
    {
      year: 1958,
      category: "escocia",
      es: {
        title: "Nace Jim Leighton",
        description:
          "Portero de Escocia en varios Mundiales y del Aberdeen que ganó al Real Madrid en 1983. Sin dientes delanteros y sin miedo.",
      },
      en: {
        title: "Jim Leighton is born",
        description:
          "Scotland's goalkeeper at World Cups and in the Aberdeen side that beat Real Madrid in 1983. Missing front teeth, no missing nerve.",
      },
    },
  ],
  "07-25": [
    {
      year: 1976,
      category: "cumple",
      es: {
        title: "Nace Marcos Assunção",
        description:
          "Brasileño. Falta al borde del área y el portero ya iba andando a por el balón. Pegarle así debería necesitar licencia.",
      },
      en: {
        title: "Marcos Assunção is born",
        description:
          "A Brazilian. Give him a free kick near the box and the goalkeeper would already be walking to fetch the ball. That right foot should have needed a licence.",
      },
    },
  ],
  "07-26": [
    {
      year: 1943,
      category: "curiosidad",
      es: {
        title: "Nace Mick Jagger",
        description:
          "Con más de ochenta años corre por el escenario más que muchos por la banda. Lleva desde los sesenta cantando que no consigue satisfacción. Mick, primo, tú tranquilo. Aquí tienes un sitio.",
      },
      en: {
        title: "Mick Jagger is born",
        description:
          "Past eighty, he still covers more ground on stage than some wingers do on grass. He has been singing since the sixties that he can't get no satisfaction. Mick, pal, relax. We have kept you a seat.",
      },
    },
  ],
  "07-27": [
    {
      year: 1965,
      category: "cumple",
      es: {
        title: "Nace Trifon Ivanov",
        description:
          "El Lobo Búlgaro: barba, melena y chuts desde donde nadie chutaba. Asustaba a los delanteros, a los árbitros y a las cámaras. Lo adorábamos.",
      },
      en: {
        title: "Trifon Ivanov is born",
        description:
          "The Bulgarian Wolf: beard, mullet and shots from places nobody shoots from. He frightened strikers, referees and cameras. We adored him.",
      },
    },
  ],
  "07-28": [
    {
      year: 1866,
      category: "escocia",
      es: {
        title: "Nace Beatrix Potter, la de Perico el conejo",
        description:
          "Perico nació en una carta que ella escribió desde Dunkeld, en Escocia. Un conejo con chaqueta azul y sin pantalones, en Perthshire, con el fresco que hace. De ahí la prisa que lleva siempre.",
      },
      en: {
        title: "Beatrix Potter is born, Peter Rabbit's mum",
        description:
          "Peter began in a letter she wrote from Dunkeld, in Scotland. A rabbit in a blue jacket and no trousers, in Perthshire, with that wind. No wonder he is always running.",
      },
    },
  ],
  "07-29": [
    {
      year: 1993,
      category: "cumple",
      es: {
        title: "Nace Ayoze Pérez",
        description:
          "Canario que volvió de Inglaterra por el Betis. Del frío de Newcastle a Heliópolis: el camino correcto.",
      },
      en: {
        title: "Ayoze Pérez is born",
        description:
          "A Canary Islander who came back from England via Betis. From the cold of Newcastle to the sun of Seville: the right direction.",
      },
    },
  ],
  "07-30": [
    {
      year: 1957,
      category: "cumple",
      es: {
        title: "Nace Nery Pumpido",
        description:
          "Portero campeón del mundo con Argentina en 1986. Lo había visto todo. O eso creía él: luego fichó por el Betis y descubrió los domingos.",
      },
      en: {
        title: "Nery Pumpido is born",
        description:
          "A World Cup-winning goalkeeper with Argentina in 1986. He had seen it all. Or so he thought: then he signed for Betis and discovered Sundays.",
      },
    },
  ],
  "07-31": [
    {
      year: 2021,
      category: "anecdota",
      es: {
        title: "Leeds 2-3 Betis",
        description:
          "Amistoso de verano contra un equipo inglés y triunfo. Amistoso, dijeron. Contra los ingleses, en Escocia no se conoce esa palabra.",
      },
      en: {
        title: "Leeds United 2-3 Betis",
        description:
          "A summer friendly against an English side, and a win. A friendly, they said. In Scotland nobody uses that word about England.",
      },
    },
  ],
  "08-02": [
    {
      year: 1394,
      category: "escocia",
      es: {
        title: "Nace Jacobo I de Escocia",
        description:
          "El rey que prohibió el fútbol por ley en 1424: «que ningún hombre juegue al fútbol». Seis siglos después, aquí seguimos, desobedeciendo.",
      },
      en: {
        title: "James I of Scotland is born",
        description:
          'The king who banned football by law in 1424: "that na man play at the fut ball". Six centuries later, here we are, still disobeying.',
      },
    },
  ],
  "08-03": [
    {
      year: 2024,
      category: "anecdota",
      es: {
        title: "Betis 4-1 Al-Ittihad",
        description:
          "Cuatro goles en agosto. Que conste que el calor era el mismo para los dos.",
      },
      en: {
        title: "Betis 4-1 Al-Ittihad",
        description:
          "Four goals in August. For the record, it was equally hot for both teams.",
      },
    },
  ],
  "08-04": [
    {
      year: 1957,
      category: "escocia",
      es: {
        title: "Nace John Wark en Glasgow",
        description:
          "Centrocampista goleador... y actor en Evasión o victoria. Le doblaron la voz porque nadie entendía su acento. Bienvenido a nuestro primer mes en Escocia.",
      },
      en: {
        title: "John Wark is born in Glasgow",
        description:
          "A goalscoring midfielder who also acted in Escape to Victory, where his voice was dubbed because of his accent. Welcome to our first month in Scotland.",
      },
    },
  ],
  "08-05": [
    {
      year: 1980,
      category: "cumple",
      es: {
        title: "Nace Toni Doblas",
        description:
          "Portero de casa y campeón de Copa en 2005. Nacer en agosto y ponerse guantes: vocación.",
      },
      en: {
        title: "Toni Doblas is born",
        description:
          "A home-grown goalkeeper and cup winner in 2005. Born near Seville in August and still chose to wear gloves: a true calling.",
      },
    },
  ],
  "08-06": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Betis 3-1 Fiorentina de amistoso",
        description:
          "Agosto, amistoso y tres goles. La época del año en la que siempre vamos a ganar la Liga.",
      },
      en: {
        title: "Betis 3-1 Fiorentina in a friendly",
        description:
          "August, a friendly and three goals. The time of year when we are always going to win the league.",
      },
    },
  ],
  "08-07": [
    {
      year: 1996,
      category: "cumple",
      es: {
        title: "Nace Dani Ceballos",
        description:
          "En Utrera nace un niño que de mayor haría cosas con el balón que deberían estar prohibidas por bonitas. El Sevilla lo dejó marchar de pequeño. Gracias, vecinos.",
      },
      en: {
        title: "Dani Ceballos is born",
        description:
          "In Utrera a boy is born who would do things with a ball that ought to be banned for being too pretty. Sevilla let him go as a child. Thank you, neighbours.",
      },
    },
  ],
  "08-08": [
    {
      year: 1987,
      category: "escocia",
      es: {
        title: "Nace Katie Leung",
        description:
          "Escocesa y Cho Chang en Harry Potter. Magia, castillos y niebla: en Edimburgo lo llamamos ir a comprar el pan.",
      },
      en: {
        title: "Katie Leung is born",
        description:
          "A Scot, and Cho Chang in the Harry Potter films. Magic, castles and fog: in Edinburgh we call that going for a pint of milk.",
      },
    },
  ],
  "08-09": [
    {
      year: 2005,
      category: "europa",
      es: {
        title: "El Betis debuta en la Champions",
        description:
          "Previa contra el Mónaco y gol de Edu en el último minuto: 1-0. Dos años después, el mismo día, ganamos también al Milan en el partido del centenario. El 9 de agosto es bético.",
      },
      en: {
        title: "Betis make their Champions League debut",
        description:
          "A qualifier against Monaco and a last-minute goal from Edu: 1-0. Two years later, on the same date, we beat Milan in the centenary match. The 9th of August belongs to Betis.",
      },
    },
  ],
  "08-10": [
    {
      year: 1947,
      category: "escocia",
      es: {
        title: "Nace Ian Anderson, el de Jethro Tull",
        description:
          "Escocés que toca la flauta a la pata coja en un grupo de rock. Si alguien te dice que algo no se puede hacer, enséñale una foto.",
      },
      en: {
        title: "Ian Anderson of Jethro Tull is born",
        description:
          "A Scot who plays the flute in a rock band standing on one leg. If anyone tells you something can't be done, show them a photo.",
      },
    },
  ],
  "08-11": [
    {
      year: 1991,
      category: "cumple",
      es: {
        title: "Nace Cristian Tello",
        description:
          "Velocidad con botas. Marcó el quinto en el 3-5 del Sánchez-Pizjuán y metió su penalti en la final de Copa de 2022.",
      },
      en: {
        title: "Cristian Tello is born",
        description:
          "Speed in football boots. He scored the fifth in the 5-3 win at Sevilla and put away his penalty in the 2022 cup final.",
      },
    },
  ],
  "08-12": [
    {
      year: 1961,
      category: "fundacion",
      es: {
        title: "El Betis compra su casa",
        description:
          "El club adquiere el estadio por 14.036.550 pesetas, unos 84.000 euros. Hoy en Edimburgo con eso te da para el trastero.",
      },
      en: {
        title: "Betis buy their home",
        description:
          "The club buys the stadium for 14,036,550 pesetas, about 84,000 euros. In Edinburgh today that might get you the cupboard.",
      },
    },
  ],
  "08-13": [
    {
      year: 1888,
      category: "escocia",
      es: {
        title: "Nace John Logie Baird en Helensburgh",
        description:
          "El inventor escocés de la televisión. El primer famoso de la tele fue la cabeza de un muñeco de ventrílocuo llamado Stooky Bill. El nivel no siempre ha mejorado.",
      },
      en: {
        title: "John Logie Baird is born in Helensburgh",
        description:
          "The Scottish television pioneer. The first face he ever transmitted properly was a ventriloquist's dummy called Stooky Bill. Standards have not always improved.",
      },
    },
  ],
  "08-14": [
    {
      year: 2019,
      category: "fichaje",
      es: {
        title: "Borja Iglesias ficha por el Betis",
        description:
          "Llega el Panda. Delantero grande, uñas pintadas y corazón enorme. El animal más querido de Heliópolis.",
      },
      en: {
        title: "Borja Iglesias signs for Betis",
        description:
          "The Panda arrives. A big striker with painted nails and an enormous heart. The best-loved animal in Heliópolis.",
      },
    },
  ],
  "08-15": [
    {
      year: 1771,
      category: "escocia",
      es: {
        title: "Nace Walter Scott en Edimburgo",
        description:
          "Escribió novelas de caballeros, amores imposibles y causas perdidas. Tiene un monumento enorme en Princes Street. Lo nuestro también da para novela.",
      },
      en: {
        title: "Walter Scott is born in Edinburgh",
        description:
          "He wrote about knights, impossible loves and lost causes, and has an enormous monument on Princes Street. Our story would make a decent novel too.",
      },
    },
  ],
  "08-16": [
    {
      year: 1993,
      category: "cumple",
      es: {
        title: "Nace Diego Llorente",
        description:
          "Central que lee el partido como quien lee el periódico: con calma y viendo venir las malas noticias.",
      },
      en: {
        title: "Diego Llorente is born",
        description:
          "A centre-back who reads the game like a newspaper: calmly, and seeing the bad news coming.",
      },
    },
  ],
  "08-17": [
    {
      year: 1914,
      category: "fundacion",
      es: {
        title: "El Betis ya es Real",
        description:
          "Alfonso XIII concede el título de Real al Betis. Corona en el escudo desde entonces. Majestad, pero con las medias caídas.",
      },
      en: {
        title: "Betis become Royal",
        description:
          'King Alfonso XIII grants Betis the title "Real", or Royal. There has been a crown on the badge ever since. Majestic, but with its socks down.',
      },
    },
  ],
  "08-18": [
    {
      year: 1983,
      category: "escocia",
      es: {
        title: "Nace Kris Boyd",
        description:
          "Uno de los máximos goleadores de la liga escocesa. Correr, lo justo. Meterlas, todas.",
      },
      en: {
        title: "Kris Boyd is born",
        description:
          "One of the highest scorers in Scottish league history. Running: only when necessary. Scoring: always.",
      },
    },
  ],
  "08-19": [
    {
      year: 1808,
      category: "escocia",
      es: {
        title: "Nace James Nasmyth en Edimburgo",
        description:
          "Inventor del martillo de vapor. Un aparato que golpea fuerte y sin descanso, como el vecino que hace obra durante los partidos.",
      },
      en: {
        title: "James Nasmyth is born in Edinburgh",
        description:
          "Inventor of the steam hammer: a device that hits hard and never rests, like the neighbour doing DIY during the match.",
      },
    },
  ],
  "08-20": [
    {
      year: 2005,
      category: "gol",
      es: {
        title: "Dani, dos goles en el Camp Nou",
        description:
          "En la vuelta de la Supercopa el Betis gana 1-2 al Barça con dos goles de Dani. La Supercopa se quedó allí. El gusto, no.",
      },
      en: {
        title: "Dani scores twice at the Camp Nou",
        description:
          "In the second leg of the Super Cup, Betis win 2-1 at Barcelona with two goals from Dani. The trophy stayed there. The satisfaction didn't.",
      },
    },
  ],
  "08-21": [
    {
      year: 1754,
      category: "escocia",
      es: {
        title: "Nace William Murdoch, el del gas",
        description:
          "El escocés que iluminó su casa con gas antes que nadie. Con el recibo de la luz de Edimburgo en enero, le entendemos.",
      },
      en: {
        title: "William Murdoch, the gaslight man, is born",
        description:
          "The Scot who lit his house with gas before anyone else. Anyone who has seen an Edinburgh energy bill in January will understand.",
      },
    },
  ],
  "08-22": [
    {
      year: 2024,
      category: "europa",
      es: {
        title: "Kryvbas 0-2 Betis",
        description:
          "Chimy Ávila y Rodri encarrilan la previa de la Conference League. Nadie lo sabía, pero aquel camino acababa en una final.",
      },
      en: {
        title: "Kryvbas 0-2 Betis",
        description:
          "Chimy Ávila and Rodri score in the Conference League play-off. Nobody knew it yet, but that road ended in a final.",
      },
    },
  ],
  "08-23": [
    {
      year: 2005,
      category: "europa",
      es: {
        title: "Mónaco 2-2 Betis: ¡a la Champions!",
        description:
          "Dos goles de Ricardo Oliveira en Mónaco y el Betis entra en la fase de grupos. Rodeados de yates y cantando por Heliópolis.",
      },
      en: {
        title: "Monaco 2-2 Betis: into the Champions League",
        description:
          "Two goals from Ricardo Oliveira in Monaco take Betis into the group stage. Surrounded by yachts, singing about Heliópolis.",
      },
    },
  ],
  "08-24": [
    {
      year: 1977,
      category: "cumple",
      es: {
        title: "Nace Denilson",
        description:
          "El fichaje más caro del mundo en 1998 lo hizo el Betis. Sí, el Betis. Sus bicicletas todavía están en trámite de aparcamiento.",
      },
      en: {
        title: "Denilson is born",
        description:
          "The most expensive signing in the world in 1998 was made by Betis. Yes, Betis. Some of his stepovers are still in progress.",
      },
    },
  ],
  "08-25": [
    {
      year: 2017,
      category: "fundacion",
      es: {
        title: "Se estrena el nuevo Gol Sur",
        description:
          "El Villamarín crece hasta los 60.721 asientos. Más sitio para sufrir cómodamente.",
      },
      en: {
        title: "The new south stand opens",
        description:
          "The Villamarín grows to 60,721 seats. More room to suffer in comfort.",
      },
    },
  ],
  "08-26": [
    {
      year: 1966,
      category: "escocia",
      es: {
        title: "Nace Shirley Manson en Edimburgo",
        description:
          "La voz de Garbage. «Only happy when it rains»: feliz solo cuando llueve. Escrito por alguien que sabía dónde había nacido.",
      },
      en: {
        title: "Shirley Manson is born in Edinburgh",
        description:
          'The voice of Garbage. "Only happy when it rains": sung by someone who knew exactly where she was from.',
      },
    },
  ],
  "08-27": [
    {
      year: 1955,
      category: "curiosidad",
      es: {
        title: "Sale de imprenta el primer Libro Guinness",
        description:
          "Todo empezó porque el jefe de la cerveza Guinness discutió sobre qué pájaro volaba más rápido y nadie supo contestar. Una discusión de bar que acabó en libro. Nosotros llevamos ya para doce tomos.",
      },
      en: {
        title: "The first Guinness Book of Records comes off the press",
        description:
          "It all began because the boss of Guinness got into an argument about which bird flew fastest and nobody knew. A pub argument that turned into a book. By our count, we have enough for twelve volumes.",
      },
    },
  ],
  "08-28": [
    {
      year: 1968,
      category: "escocia",
      es: {
        title: "Nace Billy Boyd en Glasgow",
        description:
          "Pippin en El Señor de los Anillos. El hobbit que preguntaba por el segundo desayuno: ese es del bar, seguro.",
      },
      en: {
        title: "Billy Boyd is born in Glasgow",
        description:
          "Pippin in The Lord of the Rings. The hobbit who asked about second breakfast would fit in very well at the pub.",
      },
    },
  ],
  "08-29": [
    {
      year: 1998,
      category: "gol",
      es: {
        title: "Debuta Denilson",
        description:
          "El jugador más caro del mundo debuta en Liga con el Betis: 0-0 en Vitoria contra el Alavés. Una superproducción con final abierto.",
      },
      en: {
        title: "Denilson makes his debut",
        description:
          "The world's most expensive player makes his league debut for Betis: 0-0 away to Alavés. A blockbuster with an open ending.",
      },
    },
  ],
  "08-30": [
    {
      year: 1991,
      category: "escocia",
      es: {
        title: "Nace Liam Cooper",
        description:
          "Central y capitán del Leeds, internacional con Escocia. De los que despejan primero y preguntan después.",
      },
      en: {
        title: "Liam Cooper is born",
        description:
          "A Scotland international and long-time Leeds captain. The kind of defender who clears first and asks questions later.",
      },
    },
  ],
  "08-31": [
    {
      year: 2015,
      category: "fichaje",
      es: {
        title: "Joaquín vuelve a casa",
        description:
          "Nueve años después, Joaquín regresa al Betis en el último día de mercado, y miles de béticos van al estadio a recibirlo. Hay bodas con menos gente y menos lágrimas.",
      },
      en: {
        title: "Joaquín comes home",
        description:
          "Nine years on, Joaquín returns to Betis on deadline day, and thousands of fans go to the stadium to welcome him. Some weddings have fewer guests and fewer tears.",
      },
    },
  ],
  "09-02": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Joaquín gana el derbi",
        description:
          "Sale del banquillo y marca de cabeza en el 80. Betis 1-0 Sevilla. De cabeza. Joaquín. Que llevaba años diciendo que la cabeza era para el flequillo.",
      },
      en: {
        title: "Joaquín wins the derby",
        description:
          "Joaquín scores in the 80th minute. Betis 1-0 Sevilla. With his head, of all things. The man had always kept that part for the jokes.",
      },
    },
  ],
  "09-03": [
    {
      year: 1967,
      category: "curiosidad",
      es: {
        title: "Suecia cambia de carril",
        description:
          "A las cinco de la mañana, todo el país pasó de conducir por la izquierda a hacerlo por la derecha. A la vez. Sin gritar. Yo, el primer mes en Edimburgo, hice lo contrario y gritó todo el mundo.",
      },
      en: {
        title: "Sweden switches sides",
        description:
          "At five in the morning, the whole country went from driving on the left to driving on the right. All at once. Nobody shouted. In my first month in Edinburgh I tried it the other way round and everybody shouted.",
      },
    },
  ],
  "09-05": [
    {
      year: 1945,
      category: "escocia",
      es: {
        title: "Nace Al Stewart en Glasgow",
        description:
          "El de Year of the Cat. En el Betis llevamos esperando el año del gato desde 1935.",
      },
      en: {
        title: "Al Stewart is born in Glasgow",
        description:
          "He gave us Year of the Cat. At Betis we've been waiting for the year of something since 1935.",
      },
    },
  ],
  "09-06": [
    {
      year: 1876,
      category: "escocia",
      es: {
        title: "Nace John Macleod, un Nobel que compartía",
        description:
          "Médico escocés, Nobel por la insulina, y repartió su parte del premio con un compañero. Un escocés invitando, y ante testigos. Medio Edimburgo todavía pide ver el recibo.",
      },
      en: {
        title: "John Macleod is born, a Nobel winner who shared",
        description:
          "A Scottish doctor, he won the Nobel for insulin and split his share of the prize with a colleague. A Scotsman getting the round in, with witnesses. Half of Edinburgh still wants to see the receipt.",
      },
    },
  ],
  "09-07": [
    {
      year: 2005,
      category: "cumple",
      es: {
        title: "Nace Assane Diao",
        description:
          "Canterano que le empató al Barcelona en el 94 con el Villamarín en pie. Nació el año de la Copa. Se nota.",
      },
      en: {
        title: "Assane Diao is born",
        description:
          "The academy lad who equalised against Barcelona in the 94th minute. Born in the year of the cup, and it shows.",
      },
    },
  ],
  "09-08": [
    {
      year: 2022,
      category: "europa",
      es: {
        title: "HJK 0-2 Betis en Helsinki",
        description:
          "Dos goles de Willian José. Un brasileño resolviendo en Finlandia para un equipo de Sevilla. Esto es la Europa que nos gusta.",
      },
      en: {
        title: "HJK 0-2 Betis in Helsinki",
        description:
          "Willian José scores twice. A Brazilian winning a match in Finland for a team from Seville. This is our kind of Europe.",
      },
    },
  ],
  "09-09": [
    {
      year: 1985,
      category: "curiosidad",
      es: {
        title: "Nace Luka Modrić",
        description:
          "Con cuarenta años seguía jugando y dando pases con el exterior. Yo con cuarenta años me levanté del sofá con el interior y estuve una semana de baja.",
      },
      en: {
        title: "Luka Modrić is born",
        description:
          "At forty he was still playing and passing with the outside of his boot. At forty I got up off the inside of my sofa and missed a week of work.",
      },
    },
    {
      year: 1513,
      category: "escocia",
      es: {
        title: "Batalla de Flodden",
        description:
          "Jacobo IV, que era un caballero, avisó a los ingleses con un mes de antelación de que iba a invadirlos. Un mes. Los ingleses, claro, estaban en casa. Es como mandarle la alineación al Sevilla por WhatsApp con un «¿os viene bien el jueves?».",
      },
      en: {
        title: "The Battle of Flodden",
        description:
          "James IV, a true gentleman, gave the English a month's notice that he was going to invade. A month. The English, naturally, were in. It's like texting Sevilla your line-up with 'does Thursday work for you?'",
      },
    },
  ],
  "09-10": [
    {
      year: 2014,
      category: "gol",
      es: {
        title: "Betis 2-0 Llagostera en Copa",
        description:
          "Copa, miércoles y septiembre. Si estuviste, eres de los que van siempre. Te queremos.",
      },
      en: {
        title: "Betis 2-0 Llagostera in the cup",
        description:
          "The cup, midweek, in September. If you were there, you're one of those who always go. We love you.",
      },
    },
  ],
  "09-11": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Betis 1-0 Villarreal",
        description:
          "Gol de Rodri, canterano, y victoria. Pequeño, zurdo y listo como el hambre.",
      },
      en: {
        title: "Betis 1-0 Villarreal",
        description:
          "Rodri, from the academy, gets the goal and the win. Small, left-footed and sharp as a tack.",
      },
    },
  ],
  "09-12": [
    {
      year: 1885,
      category: "escocia",
      es: {
        title: "Arbroath 36-0 Bon Accord",
        description:
          "La mayor goleada de la historia del fútbol británico, en la Copa de Escocia. Treinta y seis. Y dicen que se anularon varios goles más. La próxima vez que perdamos 0-5, a repasar esta ficha.",
      },
      en: {
        title: "Arbroath 36-0 Bon Accord",
        description:
          "The biggest win in British senior football, in the Scottish Cup. Thirty-six. And several more were disallowed. Next time we lose 5-0, read this again.",
      },
    },
  ],
  "09-13": [
    {
      year: 2021,
      category: "gol",
      es: {
        title: "Granada 1-2 Betis",
        description:
          "Rodri y Canales, con el gol del triunfo en el tramo final. Ganar en Granada con la Alhambra mirando.",
      },
      en: {
        title: "Granada 1-2 Betis",
        description:
          "Rodri and then Canales score for the win. Victory in Granada, with the Alhambra looking on.",
      },
    },
  ],
  "09-14": [
    {
      year: 1977,
      category: "europa",
      es: {
        title: "Betis 2-0 Milan",
        description:
          "Estreno en la Recopa y dos goles al Milan, de García Soriano y Eulate. Luego los eliminamos en San Siro. Sí, al Milan. Repítelo despacio.",
      },
      en: {
        title: "Betis 2-0 Milan",
        description:
          "First round of the Cup Winners' Cup and two goals against Milan, from García Soriano and Eulate. We then knocked them out at San Siro. Yes, Milan. Say it slowly.",
      },
    },
  ],
  "09-15": [
    {
      year: 2022,
      category: "europa",
      es: {
        title: "Joaquín, goleador a los 41",
        description:
          "Betis 3-2 Ludogorets y Joaquín se convierte en el goleador más veterano de la Europa League: 41 años y 56 días. A esa edad otros se lesionan atándose los zapatos.",
      },
      en: {
        title: "Joaquín scores at 41",
        description:
          "Betis 3-2 Ludogorets, and Joaquín becomes the oldest scorer in Europa League history at 41 years and 56 days. Others that age get injured tying their shoes.",
      },
    },
  ],
  "09-16": [
    {
      year: 2021,
      category: "europa",
      es: {
        title: "Betis 4-3 Celtic",
        description:
          "0-2 abajo y remontada con goles de Miranda, Juanmi por partida doble y Borja Iglesias. Siete goles entre las dos patrias de esta peña. Sufrimos por los dos lados.",
      },
      en: {
        title: "Betis 4-3 Celtic",
        description:
          "From 2-0 down, a comeback with goals from Miranda, Borja Iglesias and two from Juanmi. Seven goals between this club's two homelands. We suffered from both sides.",
      },
    },
  ],
  "09-17": [
    {
      year: 1683,
      category: "curiosidad",
      es: {
        title: "Un señor mira la porquería de los dientes y encuentra bichos",
        description:
          "Leeuwenhoek puso sarro en el microscopio, vio un gentío moviéndose y lo contó por carta. También miró el de un viejo que no se había lavado la boca en su vida. Aquello era la Feria de Abril.",
      },
      en: {
        title: "A man looks at the muck on teeth and finds wee beasties",
        description:
          "Leeuwenhoek put some plaque under his microscope, saw a crowd moving about and wrote a letter about it. He also tried an old man who had never cleaned his teeth. That one was the Royal Mile in August.",
      },
    },
  ],
  "09-18": [
    {
      year: 1709,
      category: "curiosidad",
      es: {
        title: "Nace Samuel Johnson, el del diccionario",
        description:
          "Definió la avena como un cereal que en Inglaterra se da a los caballos y en Escocia a las personas. Le contestaron que por eso Inglaterra tiene tan buenos caballos y Escocia tan buena gente. Zasca viejuno. De los que llevan peluca.",
      },
      en: {
        title: "Samuel Johnson is born, the dictionary man",
        description:
          "He defined oats as a grain given to horses in England and to people in Scotland. The reply: that is why England has such fine horses, and Scotland such fine people. An antique burn. The kind that wears a wig.",
      },
    },
    {
      year: 2014,
      category: "escocia",
      es: {
        title: "Referéndum de independencia de Escocia",
        description:
          "Votó casi el 85 % de Escocia. El 85 %. En mi comunidad de vecinos hubo que votar una bombilla y fuimos tres y un perro. Ganó el perro. Seguimos a oscuras.",
      },
      en: {
        title: "The Scottish independence referendum",
        description:
          "Almost 85% of Scotland turned out to vote. 85%. In my building we held a vote about a light bulb, and three of us came, plus a dog. The dog won. We are still in the dark.",
      },
    },
  ],
  "09-19": [
    {
      year: 1933,
      category: "escocia",
      es: {
        title: "Nace David McCallum en Glasgow",
        description:
          "Fue espía con jersey de cuello alto en El agente de CIPOL y luego el doctor Ducky, con pajarita, en Navy. Sesenta años en la tele y ni una tarde en chándal. Escocés, pero planchado.",
      },
      en: {
        title: "David McCallum is born in Glasgow",
        description:
          "He was a spy in a polo neck in The Man from U.N.C.L.E. and later Ducky, in a bow tie, in NCIS. Decades on the telly and not one afternoon in a tracksuit. A Scot, but ironed.",
      },
    },
  ],
  "09-20": [
    {
      year: 2017,
      category: "gol",
      es: {
        title: "Real Madrid 0-1 Betis, en el 94",
        description:
          "Sanabria, de cabeza, en el último suspiro del Bernabéu. Hay silencios que se deberían poder grabar para dormir bien.",
      },
      en: {
        title: "Real Madrid 0-1 Betis, in the 94th",
        description:
          "Sanabria heads in the winner with the last breath of the match at the Bernabéu. Some silences should be recorded and sold as sleep aids.",
      },
    },
  ],
  "09-21": [
    {
      year: 2023,
      category: "escocia",
      es: {
        title: "El Betis juega en Glasgow",
        description:
          "El Betis en Ibrox. Llovía o iba a llover, que en Glasgow es lo mismo pero con más ilusión. Los béticos de Escocia fuimos en casa por una vez en la vida. El resultado se lo llevó el viento.",
      },
      en: {
        title: "Betis play in Glasgow",
        description:
          "Betis at Ibrox. It was raining or about to, which in Glasgow is the same thing but with more hope. For once in our lives, Betis fans in Scotland were at home. The wind took the score away.",
      },
    },
  ],
  "09-22": [
    {
      year: 1700,
      category: "escocia",
      es: {
        title: "Nace James Thomson, autor de Rule, Britannia!",
        description:
          "Resulta que la letra más inglesa de todas la escribió un escocés. A esto en Sevilla lo llamamos tener arte.",
      },
      en: {
        title: "James Thomson, who wrote Rule, Britannia!, is born",
        description:
          "It turns out the most English-sounding song of all has words by a Scot. In Seville we'd call that having style.",
      },
    },
  ],
  "09-23": [
    {
      year: 1756,
      category: "escocia",
      es: {
        title: "Nace John Loudon McAdam, el del macadán",
        description:
          "El escocés que cambió las carreteras del mundo. Los baches de Edimburgo no son culpa suya: él lo dejó bien.",
      },
      en: {
        title: "John Loudon McAdam, the road builder, is born",
        description:
          "The Scot who changed the world's roads. Edinburgh's potholes are not his fault. He left everything in good order.",
      },
    },
  ],
  "09-24": [
    {
      year: 1962,
      category: "escocia",
      es: {
        title: "Nace Ally McCoist",
        description:
          "Máximo goleador de los Rangers, comentarista y la risa más contagiosa del fútbol británico. Con él, hasta un 0-0 es un planazo.",
      },
      en: {
        title: "Ally McCoist is born",
        description:
          "Rangers' record goalscorer, commentator and owner of the most infectious laugh in British football. He could make a 0-0 fun.",
      },
    },
  ],
  "09-25": [
    {
      year: 1954,
      category: "cumple",
      es: {
        title: "Nace Juande Ramos",
        description:
          "Entrenó al Betis y luego al vecino. Hoy, por ser su cumpleaños, no diremos nada más.",
      },
      en: {
        title: "Juande Ramos is born",
        description:
          "He coached Betis and later our neighbours. As it's his birthday, we will say no more.",
      },
    },
  ],
  "09-26": [
    {
      year: 1972,
      category: "cumple",
      es: {
        title: "Nace Alfonso Pérez",
        description:
          "Botas blancas, control de seda y goles en el Betis de los noventa. Nadie bajaba un balón del cielo así.",
      },
      en: {
        title: "Alfonso Pérez is born",
        description:
          "White boots, a silken touch and goals for the Betis of the nineties. Nobody brought a ball down from the sky like him.",
      },
    },
  ],
  "09-27": [
    {
      year: 1958,
      category: "escocia",
      es: {
        title: "Nace Irvine Welsh en Edimburgo",
        description:
          "El autor de Trainspotting, y del Hibs. Elige la vida, elige un trabajo, elige un equipo. Nosotros elegimos el Betis. ¿Quién necesita razones?",
      },
      en: {
        title: "Irvine Welsh is born in Edinburgh",
        description:
          "Author of Trainspotting, and a Hibs fan. Choose life. Choose a job. Choose a team. We chose Betis. Who needs reasons?",
      },
    },
  ],
  "09-28": [
    {
      year: 1986,
      category: "cumple",
      es: {
        title: "Nace Andrés Guardado",
        description:
          "«El Principito»: cinco Mundiales con México y una Copa con el Betis. Metió su penalti en la final de 2022 y siguió pidiendo la hora.",
      },
      en: {
        title: "Andrés Guardado is born",
        description:
          '"The Little Prince": five World Cups with Mexico and a cup with Betis. He scored his penalty in the 2022 final as if ordering a coffee.',
      },
    },
  ],
  "09-29": [
    {
      year: 2024,
      category: "gol",
      es: {
        title: "Betis 1-0 Espanyol",
        description:
          "Gol de Lo Celso, que acababa de volver a casa. Las reconciliaciones, si es con goles, mejor.",
      },
      en: {
        title: "Betis 1-0 Espanyol",
        description:
          "Lo Celso, only just back home, gets the winner. Reconciliations are better with goals.",
      },
    },
  ],
  "09-30": [
    {
      year: 1944,
      category: "escocia",
      es: {
        title: "Nace Jimmy Johnstone, «Jinky»",
        description:
          "El extremo pelirrojo del Celtic campeón de Europa. Una noche salió a remar solo, sin remos, y hubo que rescatarlo. Genio en todo.",
      },
      en: {
        title: 'Jimmy Johnstone, "Jinky", is born',
        description:
          "The red-haired winger of Celtic's European champions. He once drifted out to sea in a rowing boat with no oars and had to be rescued. A genius in everything.",
      },
    },
  ],
  "10-01": [
    {
      year: 1908,
      category: "curiosidad",
      es: {
        title: "Sale el Ford T",
        description:
          "Henry Ford acabó diciendo que podías tenerlo del color que quisieras, siempre que fuera negro. Así perdió a la afición del Betis entera. Un bote de pintura verde, Henry. Uno.",
      },
      en: {
        title: "The Ford Model T goes on sale",
        description:
          "Henry Ford ended up saying you could have it in any colour you wanted, as long as it was black. That is how he lost every Betis fan at once. One tin of green paint, Henry. One.",
      },
    },
  ],
  "10-02": [
    {
      year: 1925,
      category: "escocia",
      es: {
        title: "El primer famoso de la tele es un muñeco",
        description:
          "John Logie Baird consigue transmitir la primera imagen de televisión con matices de gris: la cabeza de Stooky Bill, un muñeco de ventrílocuo. Aguantó los focos mejor que muchos tertulianos.",
      },
      en: {
        title: "The first TV star is a dummy",
        description:
          "John Logie Baird transmits the first television picture with shades of grey: the head of Stooky Bill, a ventriloquist's dummy. He coped with the lights better than many pundits.",
      },
    },
  ],
  "10-03": [
    {
      year: 1981,
      category: "curiosidad",
      es: {
        title: "Nace Zlatan Ibrahimović",
        description:
          "Habla de sí mismo en tercera persona y se compara con los leones. Lo probé en casa: «Paco no friega. Paco es un león». El león cenó un yogur y durmió en el sofá.",
      },
      en: {
        title: "Zlatan Ibrahimović is born",
        description:
          "He talks about himself in the third person and compares himself to a lion. I tried it at home: 'Paco does not wash up. Paco is a lion.' The lion had a yoghurt for dinner and slept on the sofa.",
      },
    },
  ],
  "10-04": [
    {
      year: 1716,
      category: "escocia",
      es: {
        title: "Nace James Lind en Edimburgo",
        description:
          "El médico que demostró que los cítricos curan el escorbuto. La naranja, señores. Sevilla lleva siglos avisando.",
      },
      en: {
        title: "James Lind is born in Edinburgh",
        description:
          "The doctor who showed that citrus fruit cures scurvy. Oranges, ladies and gentlemen. Seville had been hinting for centuries.",
      },
    },
  ],
  "10-05": [
    {
      year: 1983,
      category: "cumple",
      es: {
        title: "Nace Juan Manuel Vargas",
        description:
          "«El Loco» Vargas, peruano, con un obús por pierna izquierda. Con ese apodo, el Betis era cuestión de tiempo.",
      },
      en: {
        title: "Juan Manuel Vargas is born",
        description:
          '"El Loco" Vargas, a Peruvian with a howitzer for a left leg. With that nickname, Betis was only a matter of time.',
      },
    },
  ],
  "10-06": [
    {
      year: 2022,
      category: "europa",
      es: {
        title: "Roma 1-2 Betis",
        description:
          "Guido empata y Luiz Henrique gana de cabeza en el 88, en el Olímpico, contra la Roma de Mourinho. Todos los caminos llevaban a Heliópolis.",
      },
      en: {
        title: "Roma 1-2 Betis",
        description:
          "Guido equalises and Luiz Henrique heads the winner in the 88th minute at the Olimpico, against Mourinho's Roma. All roads led to Heliópolis.",
      },
    },
  ],
  "10-07": [
    {
      year: 1928,
      category: "gol",
      es: {
        title: "Aguafiestas en Nervión",
        description:
          "El vecino inaugura su campo de Nervión e invita al Betis. Ganamos 1-2. Hay que tener cuidado con a quién se invita a la inauguración del piso.",
      },
      en: {
        title: "Spoiling the housewarming",
        description:
          "Our neighbours open their new Nervión ground and invite Betis. We win 2-1. Be careful whom you ask to your housewarming.",
      },
    },
  ],
  "10-08": [
    {
      year: 1915,
      category: "anecdota",
      es: {
        title: "Uno de los primeros derbis",
        description:
          "Según las crónicas, 4-3 para el Sevilla. Más de un siglo después todavía hay quien dice que el cuarto fue en fuera de juego.",
      },
      en: {
        title: "One of the very first derbies",
        description:
          "A 4-3 win for Sevilla. More than a century later, somebody somewhere still says the fourth was offside.",
      },
    },
  ],
  "10-10": [
    {
      year: 1953,
      category: "escocia",
      es: {
        title: "Nace Midge Ure",
        description:
          "El escocés de Ultravox que compuso con Bob Geldof «Do They Know It's Christmas?». En octubre ya estaba pensando en la Navidad, como los supermercados.",
      },
      en: {
        title: "Midge Ure is born",
        description:
          "The Scot from Ultravox who wrote Do They Know It's Christmas? with Bob Geldof. Born in October and already thinking about Christmas, like the supermarkets.",
      },
    },
  ],
  "10-11": [
    {
      year: 1937,
      category: "curiosidad",
      es: {
        title: "Nace Bobby Charlton",
        description:
          "Campeón del mundo, campeón de Europa y dueño de la cortinilla más valiente del fútbol. Cuatro pelos cruzando el campo de banda a banda. Eso es un cambio de juego y lo demás son tonterías.",
      },
      en: {
        title: "Bobby Charlton is born",
        description:
          "World champion, European champion and owner of the bravest comb-over in football. Four hairs crossing the pitch from touchline to touchline. Now that is what you call switching the play.",
      },
    },
  ],
  "10-12": [
    {
      year: 1935,
      category: "curiosidad",
      es: {
        title: "Nace Luciano Pavarotti",
        description:
          "De joven quiso ser portero. Al final se hizo tenor y puso a medio mundo a llorar de gusto en Italia 90 con el Nessun dorma. Mejor así. Aunque una portería con Pavarotti dentro no la bate nadie.",
      },
      en: {
        title: "Luciano Pavarotti is born",
        description:
          "As a young man he dreamed of being a goalkeeper. He became a tenor instead and gave us goosebumps at Italia 90 with Nessun dorma. Just as well. Although good luck finding a gap in a goal with Pavarotti in it.",
      },
    },
  ],
  "10-13": [
    {
      year: 1927,
      category: "fundacion",
      es: {
        title: "Nace la peña más antigua",
        description:
          "Se funda en Sevilla la peña bética Puerta de la Carne, la más antigua del fútbol español. Todas las demás, incluida la que se reúne en un pub de Edimburgo, somos sus nietas.",
      },
      en: {
        title: "The oldest peña is born",
        description:
          "The Puerta de la Carne supporters club is founded in Seville, the oldest in Spanish football. All the others, including one that meets in an Edinburgh pub, are its grandchildren.",
      },
    },
  ],
  "10-14": [
    {
      year: 1926,
      category: "curiosidad",
      es: {
        title: "Se publica Winnie the Pooh",
        description:
          "Un oso con camiseta, sin pantalones, que solo piensa en comer y se queda atascado en la puerta por glotón. No es un cuento para niños. Es un documental sobre el día de la barbacoa.",
      },
      en: {
        title: "Winnie-the-Pooh is published",
        description:
          "A bear who thinks only about food and gets stuck in the door because he ate too much. That is not a children's story. That is a documentary about our barbecue.",
      },
    },
  ],
  "10-16": [
    {
      year: 2010,
      category: "fundacion",
      es: {
        title: "El Villamarín recupera su nombre",
        description:
          "Los socios votan y el estadio vuelve a llamarse Benito Villamarín. Ese mes de diciembre nacería esta peña. Buen año para poner nombres.",
      },
      en: {
        title: "The Villamarín gets its name back",
        description:
          "The members vote, and the stadium is called Benito Villamarín again. That December our own peña was born. A good year for names.",
      },
    },
  ],
  "10-17": [
    {
      year: 1918,
      category: "curiosidad",
      es: {
        title: "Nace Rita Hayworth",
        description:
          "Se llamaba Margarita Cansino y tenía un abuelo sevillano. Gilda. La que se quitó un guante y paró el mundo. Un guante. Yo me quité el abrigo, la bufanda y dos jerséis en la Polwarth y nadie levantó la vista.",
      },
      en: {
        title: "Rita Hayworth is born",
        description:
          "Her real name was Margarita Cansino and she had a grandfather from Seville. Gilda. She took off one glove and the world stopped. One glove. I took off a coat, a scarf and two jumpers in the Polwarth and nobody looked up.",
      },
    },
  ],
  "10-18": [
    {
      year: 1994,
      category: "escocia",
      es: {
        title: "Nace John McGinn en Glasgow",
        description:
          "Centrocampista de Escocia que protege el balón con la parte trasera. Técnica difícil de explicar en una pizarra e imposible de defender.",
      },
      en: {
        title: "John McGinn is born in Glasgow",
        description:
          "The Scotland midfielder who shields the ball with his backside. Hard to explain on a tactics board, impossible to defend.",
      },
    },
  ],
  "10-19": [
    {
      year: 2024,
      category: "gol",
      es: {
        title: "Osasuna 1-2 Betis",
        description:
          "Ganar en Pamplona siempre cuenta doble en el alma, aunque en la tabla sigan siendo tres puntos.",
      },
      en: {
        title: "Osasuna 1-2 Betis",
        description:
          "A win in Pamplona always counts double in the soul, even if the table insists on three points.",
      },
    },
  ],
  "10-20": [
    {
      year: 1973,
      category: "curiosidad",
      es: {
        title: "Se inaugura la Ópera de Sídney",
        description:
          "Diez años tarde y catorce veces más cara de lo previsto. Con ese currículum, en Edimburgo el arquitecto habría hecho el tranvía. Eso sí: la cubierta, preciosa. Parece un paso de cebra con viento.",
      },
      en: {
        title: "The Sydney Opera House opens",
        description:
          "Ten years late and fourteen times over budget. With that CV, the architect could have done the Edinburgh trams. Lovely roof, though. It looks like someone left the washing-up to dry.",
      },
    },
  ],
  "10-21": [
    {
      year: 2017,
      category: "gol",
      es: {
        title: "Betis 2-0 Alavés",
        description:
          "Sanabria y un gol en propia de Alexis. Cuando el rival se llama Alexis y marca para ti, hay que dar las gracias.",
      },
      en: {
        title: "Betis 2-0 Alavés",
        description:
          "Sanabria and an own goal from Alexis. When the other team chips in, it's only polite to say thank you.",
      },
    },
  ],
  "10-22": [
    {
      year: 1991,
      category: "cumple",
      es: {
        title: "Nace Aïssa Mandi",
        description:
          "Central argelino, serio y fiable. El tipo de persona a la que le dejarías las llaves de casa y el área pequeña.",
      },
      en: {
        title: "Aïssa Mandi is born",
        description:
          "A serious, reliable Algerian defender. The sort of person you'd trust with your house keys and your six-yard box.",
      },
    },
  ],
  "10-23": [
    {
      year: 1940,
      category: "curiosidad",
      es: {
        title: "Nace Pelé",
        description:
          "Tres Mundiales. Tres. Uno de ellos con diecisiete años. Yo con diecisiete años perdí un autobús, lo volví a coger, y era en sentido contrario.",
      },
      en: {
        title: "Pelé is born",
        description:
          "Three World Cups. Three. One of them at seventeen. When I was seventeen I missed a bus, caught the next one, and it was going the other way.",
      },
    },
  ],
  "10-24": [
    {
      year: 2021,
      category: "gol",
      es: {
        title: "Betis 3-2 Rayo, sufriendo",
        description:
          "Álex Moreno, Juanmi y Willian José. Íbamos ganando fácil, así que lo complicamos. Es la marca de la casa.",
      },
      en: {
        title: "Betis 3-2 Rayo, the hard way",
        description:
          "Álex Moreno, Juanmi and Willian José. It was going well, so we made it difficult. House style.",
      },
    },
  ],
  "10-25": [
    {
      year: 2018,
      category: "europa",
      es: {
        title: "Milan 1-2 Betis en San Siro",
        description:
          "Sanabria y Lo Celso. Miles de béticos en Milán y once jugadores tocándola como si el campo fuera suyo. Aquella noche, lo fue.",
      },
      en: {
        title: "Milan 1-2 Betis at the San Siro",
        description:
          "Sanabria and Lo Celso score. Thousands of Betis fans in Milan, and eleven players passing the ball as if they owned the place. That night, they did.",
      },
    },
  ],
  "10-26": [
    {
      year: 1968,
      category: "cumple",
      es: {
        title: "Nace Robert Jarni",
        description:
          "Croata, zurdo y una bala. En 1998 fue tercero del mundo. En el Betis ya era primero.",
      },
      en: {
        title: "Robert Jarni is born",
        description:
          "A Croatian left-sided rocket. Third in the world in 1998. At Betis he was already first.",
      },
    },
  ],
  "10-27": [
    {
      year: 1949,
      category: "cumple",
      es: {
        title: "Nace Julio Cardeñosa",
        description:
          "«El Flaco». Pocos kilos y todo el fútbol del mundo. Media España recuerda un gol que falló. Nosotros, los diez años que nos hizo felices.",
      },
      en: {
        title: "Julio Cardeñosa is born",
        description:
          '"The Thin One". Not much weight and all the football in the world. Half of Spain remembers one miss. We remember the decade he made us happy.',
      },
    },
  ],
  "10-29": [
    {
      year: 1974,
      category: "cumple",
      es: {
        title: "Nace Albert Nađ",
        description:
          "Centrocampista serbio, zurdo y de los de trabajo. Su apellido llevaba una letra que ningún teclado de Sevilla encontró jamás.",
      },
      en: {
        title: "Albert Nađ is born",
        description:
          "A hard-working Serbian midfielder whose surname had a letter that no keyboard in Seville ever found.",
      },
    },
  ],
  "10-30": [
    {
      year: 2022,
      category: "gol",
      es: {
        title: "Real Sociedad 0-2 Betis",
        description:
          "Victoria en San Sebastián en víspera de Halloween. Truco o trato: nos llevamos los tres puntos.",
      },
      en: {
        title: "Real Sociedad 0-2 Betis",
        description:
          "A win in San Sebastián on the eve of Halloween. Trick or treat: we took the three points.",
      },
    },
  ],
  "11-01": [
    {
      year: 2005,
      category: "europa",
      es: {
        title: "BETIS 1-0 CHELSEA",
        description:
          "El Chelsea de Mourinho, en el Villamarín, y gol de Dani. Todos los Santos y ninguno pudo pararlo. La noche en que el Betis le ganó al dinero.",
      },
      en: {
        title: "BETIS 1-0 CHELSEA",
        description:
          "Mourinho's Chelsea come to the Villamarín, and Dani scores. It was All Saints' Day, and not one of them could stop it. The night Betis beat the money.",
      },
    },
  ],
  "11-02": [
    {
      year: 1959,
      category: "escocia",
      es: {
        title: "Nace el actor Peter Mullan",
        description:
          "El «Madre Superiora» de Trainspotting. Escocés, director premiado en Venecia y con cara de no aceptar excusas.",
      },
      en: {
        title: "Actor Peter Mullan is born",
        description:
          "Swanney, also known as Mother Superior, in Trainspotting. A Scot, a prize-winning director and a face that accepts no excuses.",
      },
    },
  ],
  "11-03": [
    {
      year: 1948,
      category: "escocia",
      es: {
        title: "Nace Lulu en Glasgow",
        description:
          "Con quince años gritó «Shout!» y ganó Eurovisión en 1969, el año del cuádruple empate en Madrid. Ni con prórroga lo resolvieron.",
      },
      en: {
        title: "Lulu is born in Glasgow",
        description:
          "She sang Shout! at fifteen and won Eurovision in 1969 in Madrid, the year four countries tied. Not even extra time would have settled it.",
      },
    },
  ],
  "11-04": [
    {
      year: 1972,
      category: "curiosidad",
      es: {
        title: "Nace Luís Figo",
        description:
          "Se fue del Barça al Madrid y, cuando volvió al Camp Nou, le tiraron una cabeza de cochinillo. En Sevilla eso no pasa. Aquí un cochinillo no llega entero al descanso.",
      },
      en: {
        title: "Luís Figo is born",
        description:
          "He left Barça for Madrid and, when he went back to the Camp Nou, someone threw a pig's head at him. That would never happen in Seville. No roast pig there would make it to half-time.",
      },
    },
  ],
  "11-05": [
    {
      year: 1605,
      category: "curiosidad",
      es: {
        title: "Pillan a Guy Fawkes en el sótano",
        description:
          "Estaba debajo del Parlamento, de madrugada, con treinta y seis barriles de pólvora. Le preguntaron cómo se llamaba y dijo que John Johnson. John Johnson. Con treinta y seis barriles y no preparó el nombre.",
      },
      en: {
        title: "Guy Fawkes is caught in the cellar",
        description:
          "He was under Parliament, in the middle of the night, with thirty-six barrels of gunpowder. They asked for his name and he said John Johnson. John Johnson. Thirty-six barrels and he hadn't prepared a name.",
      },
    },
  ],
  "11-06": [
    {
      year: 1861,
      category: "curiosidad",
      es: {
        title: "Nace James Naismith, inventor del baloncesto",
        description:
          "Colgó dos cestas de melocotones y a jugar. Pero no les quitó el fondo. Cada canasta, un señor subía por una escalera a por la pelota. El mejor en ataque era el de la escalera.",
      },
      en: {
        title: "James Naismith is born, inventor of basketball",
        description:
          "He hung up two peach baskets and off they went. But he left the bottoms in. After every basket, a man had to climb a ladder to fetch the ball. The man with the ladder was the fittest on the team.",
      },
    },
  ],
  "11-07": [
    {
      year: 1973,
      category: "cumple",
      es: {
        title: "Nace Martín Palermo",
        description:
          "El Titán. Falló tres penaltis en un mismo partido con Argentina y años después marcó en un Mundial. Entre medias pasó por el Betis. Todo encaja.",
      },
      en: {
        title: "Martín Palermo is born",
        description:
          "El Titán. He missed three penalties in one match for Argentina and, years later, scored at a World Cup. In between he played for Betis. It all makes sense.",
      },
    },
  ],
  "11-08": [
    {
      year: 1975,
      category: "cumple",
      es: {
        title: "Nace José Manuel Pinto",
        description:
          "Portero de trenzas, cantera del Betis y luego productor musical. De los guantes a la mesa de mezclas.",
      },
      en: {
        title: "José Manuel Pinto is born",
        description:
          "A goalkeeper with braids who came through at Betis and later became a music producer. From gloves to the mixing desk.",
      },
    },
  ],
  "11-09": [
    {
      year: 1989,
      category: "curiosidad",
      es: {
        title: "Cae el Muro de Berlín por un papel mal leído",
        description:
          "A un portavoz le preguntan desde cuándo se puede cruzar. Rebusca entre los papeles, duda y dice: «Desde ya». No era desde ya. Pero media ciudad estaba ya en la puerta con el abrigo puesto. Bendito despiste.",
      },
      en: {
        title: "The Berlin Wall opens because someone misread a note",
        description:
          "A spokesman is asked when people can cross. He shuffles his papers, hesitates and says: 'Immediately.' It wasn't immediately. But half the city was already at the gate with its coat on. The best mistake ever made.",
      },
    },
  ],
  "11-10": [
    {
      year: 1969,
      category: "curiosidad",
      es: {
        title: "Se estrena Barrio Sésamo en Estados Unidos",
        description:
          "Un monstruo que se come las galletas, un gruñón que vive en un cubo de basura y dos compañeros de piso que no se aguantan. Lo llaman programa infantil. Es un piso compartido en Leith.",
      },
      en: {
        title: "Sesame Street is on for the first time",
        description:
          "A monster who eats all the biscuits, a grump who lives in a bin and two flatmates who can't stand each other. They call it a children's programme. It's a shared flat in Leith.",
      },
    },
  ],
  "11-11": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Barcelona 3-4 Betis",
        description:
          "Junior, Joaquín, Lo Celso y Canales en el Camp Nou. Cuatro. Messi volvía de una lesión, marcó dos y dio igual. Una obra de arte con un final de película de miedo.",
      },
      en: {
        title: "Barcelona 3-4 Betis",
        description:
          "Junior, Joaquín, Lo Celso and Canales score at the Camp Nou. Four of them. Messi got two and it didn't matter. A work of art with the ending of a horror film.",
      },
    },
  ],
  "11-12": [
    {
      year: 1774,
      category: "escocia",
      es: {
        title: "Nace Charles Bell en Edimburgo",
        description:
          "El médico que explicó cómo van los nervios por el cuerpo. Los localizó todos. Un bético los tiene en el mismo sitio, pero a partir del minuto 85 se le juntan en la barriga.",
      },
      en: {
        title: "Charles Bell is born in Edinburgh",
        description:
          "The doctor who explained how nerves run through the body. He found them all. A Bético has them in the same places, but after the 85th minute they all meet up in the stomach.",
      },
    },
  ],
  "11-13": [
    {
      year: 1850,
      category: "escocia",
      es: {
        title: "Nace Robert Louis Stevenson en Edimburgo",
        description:
          "La isla del tesoro y Doctor Jekyll y Mr. Hyde. Este último lo escribió, sin duda, tras ver a un bético antes y después de un partido.",
      },
      en: {
        title: "Robert Louis Stevenson is born in Edinburgh",
        description:
          "Treasure Island, and Jekyll and Hyde. He surely wrote the second after watching a Betis fan before and after a match.",
      },
    },
  ],
  "11-14": [
    {
      year: 1934,
      category: "escocia",
      es: {
        title: "Nace Dave Mackay en Edimburgo",
        description:
          "Hierro puro del Hearts y del Tottenham. Hay una foto suya agarrando a Billy Bremner por la camiseta que asusta aunque esté colgada en la pared.",
      },
      en: {
        title: "Dave Mackay is born in Edinburgh",
        description:
          "Pure iron at Hearts and Tottenham. There is a photo of him holding Billy Bremner by the shirt that is still frightening when framed on a wall.",
      },
    },
  ],
  "11-15": [
    {
      year: 1967,
      category: "cumple",
      es: {
        title: "Nace Gus Poyet",
        description:
          "Uruguayo y entrenador del Betis durante un ratito de 2016. Le dio tiempo a deshacer la maleta. Casi.",
      },
      en: {
        title: "Gus Poyet is born",
        description:
          "A Uruguayan who coached Betis for a short while in 2016. He nearly had time to unpack.",
      },
    },
  ],
  "11-16": [
    {
      year: 1952,
      category: "curiosidad",
      es: {
        title: "Nace Shigeru Miyamoto, el padre de Super Mario",
        description:
          "Inventó a un fontanero que come setas, se mete por las tuberías y salva a una princesa. El nuestro vino, miró la caldera, dijo «uy» y no lo hemos vuelto a ver. Ni ha salvado a nadie.",
      },
      en: {
        title: "Shigeru Miyamoto is born, the father of Super Mario",
        description:
          "He invented a plumber who eats mushrooms, travels by pipe and rescues a princess. Ours came round, looked at the boiler, said 'ooh' and was never seen again. No princesses were rescued.",
      },
    },
  ],
  "11-17": [
    {
      year: 1970,
      category: "curiosidad",
      es: {
        title: "Se patenta el ratón de ordenador",
        description:
          "El primero era una caja de madera con dos ruedas. Lo llamaron ratón porque tenía cola. Horas y horas de ingeniería punta y el nombre se lo puso, por lo visto, un gato.",
      },
      en: {
        title: "The computer mouse is patented",
        description:
          "The first one was a wooden box with two wheels. They called it a mouse because it had a tail. Years of cutting-edge engineering and the name, apparently, was left to the cat.",
      },
    },
  ],
  "11-18": [
    {
      year: 2025,
      category: "escocia",
      es: {
        title: "Escocia, al Mundial 28 años después",
        description:
          "Escocia 4-2 Dinamarca en Hampden, con dos goles en el descuento, y al Mundial por primera vez desde 1998. En Edimburgo se abrazó gente que no se había saludado en la vida.",
      },
      en: {
        title: "Scotland reach the World Cup after 28 years",
        description:
          "Scotland 4-2 Denmark at Hampden, with two goals in stoppage time, and a first World Cup since 1998. In Edinburgh, people hugged who had never even said hello.",
      },
    },
  ],
  "11-19": [
    {
      year: 2001,
      category: "escocia",
      es: {
        title: "Primer Día Mundial del Retrete",
        description:
          "Existe y es hoy. Recordemos a Alexander Cumming, relojero de Edimburgo, que patentó en 1775 el váter de cisterna con su curvita para el olor. Relojero. Por eso siempre hay alguien aporreando la puerta y preguntando cuánto te queda.",
      },
      en: {
        title: "The first World Toilet Day",
        description:
          "It exists and it is today. Let us remember Alexander Cumming, an Edinburgh watchmaker who patented a flushing toilet in 1775, bend in the pipe and all. A watchmaker. That is why there is always someone at the door asking how long you'll be.",
      },
    },
  ],
  "11-20": [
    {
      year: 1991,
      category: "escocia",
      es: {
        title: "Nace Grant Hanley en Dumfries",
        description:
          "Central escocés con hombros de armario empotrado. Los delanteros no lo regatean: lo rodean, como a una montaña.",
      },
      en: {
        title: "Grant Hanley is born in Dumfries",
        description:
          "A Scotland centre-back with the shoulders of a wardrobe. Strikers don't dribble past him. They go round, as with a mountain.",
      },
    },
  ],
  "11-21": [
    {
      year: 2021,
      category: "gol",
      es: {
        title: "Elche 0-3 Betis",
        description:
          "Juanmi, Willian José y Fekir. Tres goles en el Martínez Valero, al ladito de las palmeras y sin despeinarse.",
      },
      en: {
        title: "Elche 0-3 Betis",
        description:
          "Juanmi, Willian José and Fekir. Three goals by the palm trees, and not a hair out of place.",
      },
    },
  ],
  "11-22": [
    {
      year: 1996,
      category: "cumple",
      es: {
        title: "Nace Matías Nahuel",
        description:
          "Extremo rápido que pasó por el Betis. Pestañeabas y ya estaba en la otra banda.",
      },
      en: {
        title: "Matías Nahuel is born",
        description:
          "A quick winger who spent time at Betis. Blink and he was on the other side.",
      },
    },
  ],
  "11-23": [
    {
      year: 1991,
      category: "cumple",
      es: {
        title: "Nace Willian José",
        description:
          "Brasileño alto, tranquilo y campeón de Copa en 2022. Remataba sin despeinarse.",
      },
      en: {
        title: "Willian José is born",
        description:
          "A tall, calm Brazilian and a cup winner in 2022. He finished chances without moving a hair.",
      },
    },
  ],
  "11-24": [
    {
      year: 1942,
      category: "escocia",
      es: {
        title: "Nace Billy Connolly en Glasgow",
        description:
          "El gran cómico escocés, antiguo soldador de los astilleros. Dijo que no existe el mal tiempo, sino la ropa equivocada. Se nota que no vino en agosto a Sevilla.",
      },
      en: {
        title: "Billy Connolly is born in Glasgow",
        description:
          "The great Scottish comedian, once a welder in the shipyards. He said there is no such thing as bad weather, only the wrong clothes. Clearly not a man who had tried Seville in August.",
      },
    },
  ],
  "11-25": [
    {
      year: 1835,
      category: "escocia",
      es: {
        title: "Nace Andrew Carnegie en Dunfermline",
        description:
          "Se fue pobre de Escocia, se hizo el hombre más rico del mundo y pagó más de 2.500 bibliotecas. No se le ocurrió fichar un delantero. Nadie es perfecto.",
      },
      en: {
        title: "Andrew Carnegie is born in Dunfermline",
        description:
          "He left Scotland poor, became one of the richest people in the world and paid for more than 2,500 libraries. It never occurred to him to sign a striker. Nobody's perfect.",
      },
    },
  ],
  "11-26": [
    {
      year: 1981,
      category: "cumple",
      es: {
        title: "Nace Stephan Andersen",
        description:
          "Portero danés que defendió la portería del Betis. Venir de Dinamarca a Sevilla con guantes: el aeropuerto tuvo preguntas.",
      },
      en: {
        title: "Stephan Andersen is born",
        description:
          "A Danish goalkeeper who played for Betis. Arriving in Seville with gloves in your luggage: customs had questions.",
      },
    },
  ],
  "11-27": [
    {
      year: 1940,
      category: "curiosidad",
      es: {
        title: "Nace Bruce Lee",
        description:
          "Decía: «Sé agua, amigo mío». En Escocia no hace falta esforzarse: sales a la calle y en cuatro minutos ya eres agua.",
      },
      en: {
        title: "Bruce Lee is born",
        description:
          "He used to say: 'Be water, my friend.' In Scotland it takes no effort: you step outside and in four minutes you are water.",
      },
    },
  ],
  "11-28": [
    {
      year: 1960,
      category: "cumple",
      es: {
        title: "Nace Víctor Fernández",
        description:
          "El entrenador que ganó una Recopa con el Zaragoza dirigió también al Betis. Fútbol bonito y corazones a prueba.",
      },
      en: {
        title: "Víctor Fernández is born",
        description:
          "The coach who won the Cup Winners' Cup with Zaragoza also managed Betis. Pretty football and tested hearts.",
      },
    },
  ],
  "11-29": [
    {
      year: 2018,
      category: "europa",
      es: {
        title: "Betis 1-0 Olympiacos",
        description:
          "Gol de Canales y el Betis líder de un grupo de Europa League con el Milan dentro. Captura de pantalla de la tabla, y enmarcada.",
      },
      en: {
        title: "Betis 1-0 Olympiacos",
        description:
          "Canales scores, and Betis are top of a Europa League group with Milan in it. We took a screenshot of that table and framed it.",
      },
    },
  ],
  "12-01": [
    {
      year: 1923,
      category: "cumple",
      es: {
        title: "Nace Ferenc Szusza",
        description:
          "Leyenda húngara del Újpest y entrenador del Betis en los setenta. Puso los cimientos del equipo que ganaría la Copa del 77.",
      },
      en: {
        title: "Ferenc Szusza is born",
        description:
          "A Hungarian legend of Újpest and Betis coach in the seventies. He laid the foundations of the team that won the cup in 1977.",
      },
    },
  ],
  "12-02": [
    {
      year: 1837,
      category: "escocia",
      es: {
        title: "Nace Joseph Bell, el verdadero Sherlock",
        description:
          "El médico de Edimburgo que adivinaba la vida de sus pacientes con mirarlos. Conan Doyle fue su alumno y tomó nota. A un bético en lunes lo habría calado al instante.",
      },
      en: {
        title: "Joseph Bell, the real Sherlock, is born",
        description:
          "The Edinburgh doctor who could read a patient's life at a glance. Conan Doyle was his student, and took notes. He'd have spotted a Betis fan on a Monday instantly.",
      },
    },
  ],
  "12-03": [
    {
      year: 1992,
      category: "curiosidad",
      es: {
        title: "Se envía el primer SMS",
        description:
          "Decía «Feliz Navidad». Un 3 de diciembre. El primer mensaje de la historia y ya era de un pesado que se adelantaba. Ese hombre hoy administra el grupo de WhatsApp de tu familia.",
      },
      en: {
        title: "The first text message is sent",
        description:
          "It said 'Merry Christmas'. On 3 December. The first text in history and it already came from someone who couldn't wait. That man now runs your family WhatsApp group.",
      },
    },
  ],
  "12-04": [
    {
      year: 2010,
      category: "fundacion",
      es: {
        title: "NACE LA PEÑA BÉTICA ESCOCESA",
        description:
          "Edimburgo, nieve, y unos béticos que deciden que esto hay que hacerlo en serio. Hoy es nuestro cumpleaños. Pásate por el Polwarth y nos invitas, o al revés.",
      },
      en: {
        title: "OUR PEÑA IS BORN",
        description:
          "Edinburgh, snow, and a few Betis fans who decide to do this properly. Today is our birthday. Come to the Polwarth and buy us a drink, or the other way round.",
      },
    },
    {
      year: 2021,
      category: "gol",
      es: {
        title: "Barcelona 0-1 Betis",
        description:
          "Contra de manual y gol de Juanmi en el 79. Ganar en el Camp Nou el día del cumpleaños de la peña: eso es tener detalle.",
      },
      en: {
        title: "Barcelona 0-1 Betis",
        description:
          "A textbook counter-attack, and Juanmi scores in the 79th minute. Winning at the Camp Nou on our peña's birthday: now that is thoughtful.",
      },
    },
  ],
  "12-05": [
    {
      year: 1983,
      category: "cumple",
      es: {
        title: "Nace Foued Kadir",
        description:
          "Centrocampista argelino del Betis que volvió a Primera en 2015. Cumplía justo antes del puente: buena organización.",
      },
      en: {
        title: "Foued Kadir is born",
        description:
          "An Algerian midfielder in the Betis side that won promotion in 2015. A birthday just before Spain's December long weekend: good planning.",
      },
    },
  ],
  "12-06": [
    {
      year: 1914,
      category: "fundacion",
      es: {
        title: "Balompié y Betis dicen «sí, quiero»",
        description:
          "El Sevilla Balompié aprueba la unión con el Real Betis Foot-ball Club. De esa boda nace el Real Betis Balompié. Seguimos casados.",
      },
      en: {
        title: 'Balompié and Betis say "I do"',
        description:
          "Sevilla Balompié approves its merger with Real Betis Foot-ball Club. Out of that wedding comes Real Betis Balompié. We are still married.",
      },
    },
  ],
  "12-07": [
    {
      year: 2024,
      category: "gol",
      es: {
        title: "Betis 2-2 Barcelona, en el 94",
        description:
          "Assane Diao empata en el descuento y el Villamarín se cae. Un canterano de 19 años contra el líder. Así empiezan las películas buenas.",
      },
      en: {
        title: "Betis 2-2 Barcelona, in the 94th",
        description:
          "Assane Diao equalises in stoppage time and the Villamarín explodes. A 19-year-old from the academy against Barcelona. Good films start like this.",
      },
    },
  ],
  "12-08": [
    {
      year: 2019,
      category: "gol",
      es: {
        title: "Joaquín, tres goles con 38 años",
        description:
          "Tres goles al Athletic en veinte minutos, con 38 años y 140 días: el hat-trick de más edad en la historia de la Liga. Le quitó el récord a Di Stéfano. Y era el primero de su vida. Sin prisa.",
      },
      en: {
        title: "Joaquín, a hat-trick at 38",
        description:
          "Three goals against Athletic Club inside 20 minutes, at 38 years and 140 days: the oldest hat-trick scorer in La Liga history, taking the record from Di Stéfano. It was also his first ever. No rush.",
      },
    },
  ],
  "12-09": [
    {
      year: 2021,
      category: "escocia",
      es: {
        title: "El Betis en Celtic Park",
        description:
          "Cinco goles, noche de Glasgow y el Betis ya clasificado. Navidad por adelantado: luces, cánticos y un señor de verde y blanco abrazándote. No sabías si era de los tuyos o de los suyos. Daba igual.",
      },
      en: {
        title: "Betis at Celtic Park",
        description:
          "Five goals, a Glasgow night and Betis already through. Christmas came early: lights, singing and a man in green and white hugging you. You couldn't tell if he was one of ours or one of theirs. It didn't matter.",
      },
    },
  ],
  "12-10": [
    {
      year: 2022,
      category: "anecdota",
      es: {
        title: "Betis 1-0 Manchester United",
        description:
          "Amistoso en pleno Mundial, y gol de Fekir. No cuenta para nada. Lo hemos apuntado igualmente.",
      },
      en: {
        title: "Betis 1-0 Manchester United",
        description:
          "A friendly in the middle of the World Cup, and Fekir scores. It counts for nothing. We have written it down anyway.",
      },
    },
  ],
  "12-11": [
    {
      year: 1781,
      category: "escocia",
      es: {
        title: "Nace David Brewster, inventor del caleidoscopio",
        description:
          "Un escocés metió espejos y cristalitos en un tubo e hipnotizó a Europa. Mira uno en verde y blanco y ya no vuelves a ser del todo de otro equipo.",
      },
      en: {
        title: "David Brewster, inventor of the kaleidoscope, is born",
        description:
          "A Scot put mirrors and bits of glass in a tube and hypnotised Europe. Look into a green and white one and you'll never fully support anyone else.",
      },
    },
  ],
  "12-12": [
    {
      year: 2021,
      category: "anecdota",
      es: {
        title: "Llueven peluches en el Villamarín",
        description:
          "Betis 4-0 Real Sociedad, y en el descanso la grada lanza miles de peluches al césped para niños que los necesitan. El mejor gol de la jornada tenía orejas de felpa.",
      },
      en: {
        title: "It rains teddy bears at the Villamarín",
        description:
          "Betis 4-0 Real Sociedad, and at half-time the crowd throws thousands of soft toys onto the pitch for children who need them. The best goal of the day had fluffy ears.",
      },
    },
  ],
  "12-13": [
    {
      year: 1994,
      category: "cumple",
      es: {
        title: "Nace Pau López",
        description:
          "Portero del Betis que jugaba tan bien con los pies que a veces parecía que nos sobraba un delantero.",
      },
      en: {
        title: "Pau López is born",
        description:
          "A Betis goalkeeper so good with his feet that it sometimes felt like having an extra midfielder, and a shorter life expectancy.",
      },
    },
  ],
  "12-14": [
    {
      year: 2023,
      category: "escocia",
      es: {
        title: "Betis 2-3 Rangers",
        description:
          "Ganaron los escoceses en el Villamarín. Al día siguiente, en una oficina de Edimburgo, un compañero que llevaba seis años sin hablar entró silbando. Seis años. Ni sabíamos que tenía boca.",
      },
      en: {
        title: "Betis 2-3 Rangers",
        description:
          "The Scots won at the Villamarín. The next day, in an Edinburgh office, a colleague who had not spoken for six years walked in whistling. Six years. We didn't even know he had a mouth.",
      },
    },
  ],
  "12-15": [
    {
      year: 1977,
      category: "cumple",
      es: {
        title: "Nace Mehmet Aurélio",
        description:
          "Nacido en Río, internacional con Turquía y jugador del Betis. Tres maneras distintas de vivir el fútbol a voces.",
      },
      en: {
        title: "Mehmet Aurélio is born",
        description:
          "Born in Brazil, a Turkey international and a Betis player. Three different schools of shouting about football.",
      },
    },
  ],
  "12-16": [
    {
      year: 2018,
      category: "gol",
      es: {
        title: "Espanyol 1-3 Betis",
        description:
          "Lo Celso, Tello y otro en propia puerta. Tres puntos a Sevilla para poner junto al belén.",
      },
      en: {
        title: "Espanyol 1-3 Betis",
        description:
          "Lo Celso, Tello and an own goal. Three points to take back to Seville and place beside the nativity scene.",
      },
    },
  ],
  "12-17": [
    {
      year: 2001,
      category: "cumple",
      es: {
        title: "Nace Abde",
        description:
          "Marroquí, criado en Elche y con el regate más nervioso de Heliópolis. Marcó en la final europea de 2025. Los laterales piden que cambien de banda.",
      },
      en: {
        title: "Abde is born",
        description:
          "Moroccan, raised in Spain, and the most electric dribbler in Heliópolis. He scored in the 2025 European final. Full-backs ask politely to swap sides.",
      },
    },
  ],
  "12-18": [
    {
      year: 2022,
      category: "titulo",
      es: {
        title: "Dos béticos, campeones del mundo",
        description:
          "Argentina gana el Mundial con Guido Rodríguez y Germán Pezzella, los dos del Betis. Ochenta y tantos millones de argentinos y los demás, celebrándolo. Bueno, y los de Heliópolis, que técnicamente también lo ganamos. Hemos hecho las cuentas. Sale.",
      },
      en: {
        title: "Two Betis players are world champions",
        description:
          "Argentina win the World Cup with Guido Rodríguez and Germán Pezzella, both of them Betis players. So, technically, Betis won the World Cup. We have done the sums. We used a pencil and everything. It works out.",
      },
    },
  ],
  "12-19": [
    {
      year: 1986,
      category: "cumple",
      es: {
        title: "Nace Miguel Lopes",
        description:
          "Lateral portugués que pasó por el Betis. Una vida con maleta, y un tramo por la mejor orilla del Guadalquivir.",
      },
      en: {
        title: "Miguel Lopes is born",
        description:
          "A Portuguese full-back who played for Betis. A life lived out of a suitcase, with one stop on the right side of the Guadalquivir.",
      },
    },
  ],
  "12-20": [
    {
      year: 1805,
      category: "escocia",
      es: {
        title: "Nace Thomas Graham en Glasgow",
        description:
          "El químico que estudió cómo se mezclan los gases. Aplíquese a lo que pasa cuando entra un sevillista en el bar.",
      },
      en: {
        title: "Thomas Graham is born in Glasgow",
        description:
          "The chemist who studied how gases mix. See also: what happens when a Sevilla fan walks into the pub.",
      },
    },
  ],
  "12-21": [
    {
      year: 2014,
      category: "gol",
      es: {
        title: "Betis 2-0 Racing",
        description:
          "Ceballos y Jorge Molina: el que empezaba y el que nunca acababa. Dos goles de Navidad camino de Primera.",
      },
      en: {
        title: "Betis 2-0 Racing Santander",
        description:
          "Ceballos and Jorge Molina: the one just starting and the one who never stopped. Two Christmas goals on the road to promotion.",
      },
    },
  ],
  "12-22": [
    {
      year: 2011,
      category: "curiosidad",
      es: {
        title: "A Sodeto le toca el Gordo. A todos menos a uno",
        description:
          "El pueblo entero llevaba participaciones, menos Costis, un cineasta griego al que nadie llamó a la puerta. ¿Qué hizo? Grabar cómo lo celebraban los demás. Costis, hermano: eso es ser del Betis y no lo sabes.",
      },
      en: {
        title: "A whole village wins the Christmas lottery. Except one man",
        description:
          "Everyone in Sodeto had a share of the winning number, apart from Costis, a Greek film-maker whose door nobody had knocked on. What did he do? He filmed the others celebrating. Costis, brother: you are a Betis fan and you don't know it.",
      },
    },
  ],
  "12-23": [
    {
      year: 1914,
      category: "fundacion",
      es: {
        title: "El Real Betis Balompié ya tiene nombre",
        description:
          "La Casa Real da el visto bueno a la fusión y al nuevo nombre. Cuatro días después, primer partido. Regalo de Navidad para siempre.",
      },
      en: {
        title: "Real Betis Balompié gets its name",
        description:
          "The Royal Household approves the merger and the new name. Four days later came the first match. A Christmas present for life.",
      },
    },
  ],
  "12-24": [
    {
      year: 1818,
      category: "curiosidad",
      es: {
        title: "Se canta por primera vez Noche de paz",
        description:
          "En un pueblito de Austria, con una guitarra. Cuentan que el órgano estaba estropeado. Dos señores, una guitarra y todo el mundo callado. En nuestra peña hay guitarra. Lo de callarse lo seguimos ensayando.",
      },
      en: {
        title: "Silent Night is sung for the first time",
        description:
          "In a small Austrian village, with a guitar. They say the organ was broken. Two men, one guitar and everybody quiet. Our peña has a guitar. We are still rehearsing the quiet part.",
      },
    },
  ],
  "12-25": [
    {
      year: 1950,
      category: "escocia",
      es: {
        title: "Cuatro estudiantes roban la Piedra del Destino",
        description:
          "El día de Navidad, cuatro jóvenes escoceses se llevan de Westminster la piedra de coronar reyes, y se les parte en dos. Unos 150 kilos. De repente, la cena con tu cuñado no parece para tanto.",
      },
      en: {
        title: "Four students take the Stone of Destiny",
        description:
          "On Christmas Day four young Scots remove the coronation stone from Westminster Abbey, and it breaks in two on the way. It weighed about 150 kilos. Suddenly your family Christmas seems quite calm.",
      },
    },
  ],
  "12-26": [
    {
      year: 1780,
      category: "escocia",
      es: {
        title: "Nace Mary Somerville en Jedburgh",
        description:
          "Científica escocesa autodidacta. Para describirla, un reseñista usó en 1834 una palabra nueva: «scientist». Hoy sale en los billetes escoceses de diez libras.",
      },
      en: {
        title: "Mary Somerville is born in Jedburgh",
        description:
          'A self-taught Scottish scientist. A review of her work in 1834 introduced a new word: "scientist". Today she is on a Scottish ten-pound note.',
      },
    },
  ],
  "12-27": [
    {
      year: 1914,
      category: "anecdota",
      es: {
        title: "El primer partido del Real Betis Balompié",
        description:
          "Recién fusionados, en el hipódromo de Tablada, jugamos el primer partido con el nombre completo. Un hipódromo: sitio perfecto para empezar a correr sin saber si vas a ganar.",
      },
      en: {
        title: "Real Betis Balompié's first match",
        description:
          "Freshly merged, we play our first match under the full name at the Tablada racecourse. A racecourse: the perfect place to start running with no idea whether you'll win.",
      },
    },
  ],
  "12-28": [
    {
      year: 1895,
      category: "curiosidad",
      es: {
        title: "Los Lumière cobran entrada por ver a gente salir",
        description:
          "Primera sesión de cine de pago de los hermanos Lumière, en París. La película: unos obreros saliendo de la fábrica. Ya está. Eso era. El público, loco. En el Betis pagamos por lo contrario: por ver entrar una.",
      },
      en: {
        title: "The Lumières charge people to watch people leave",
        description:
          "The Lumière brothers' first paid film show, in Paris. The film: some workers leaving a factory. That was it. The crowd went wild. Betis fans pay for the opposite: to see one go in.",
      },
    },
    {
      year: 1938,
      category: "cumple",
      es: {
        title: "Nace Pachín",
        description:
          "Campeón de Europa con el Madrid y luego jugador del Betis. Nació el Día de los Inocentes. Cuando contó en casa que se iba a Heliópolis, su madre le miró la espalda por si llevaba un monigote.",
      },
      en: {
        title: "Pachín is born",
        description:
          "A European champion with Real Madrid, then a Betis player. He was born on 28 December, Spain's April Fools' Day. When he told them at home where he was going, his mother checked his back for a paper doll.",
      },
    },
  ],
  "12-29": [
    {
      year: 1800,
      category: "curiosidad",
      es: {
        title: "Nace Charles Goodyear, el señor que hizo botar las cosas",
        description:
          "Mezcló caucho con azufre, se le cayó en la estufa y aquello empezó a botar. Eso dicen. Gracias a él hay ruedas, hay balones y hay centrales que la mandan a la autopista. Sobre ruedas, todo.",
      },
      en: {
        title: "Charles Goodyear is born, the man who made things bounce",
        description:
          "He mixed rubber with sulphur, dropped it on the stove and it came out bouncy. So they say. Thanks to him we have tyres, footballs and centre-backs who hoof one onto the motorway to meet the other.",
      },
    },
  ],
  "12-30": [
    {
      year: 1975,
      category: "curiosidad",
      es: {
        title: "Nace Tiger Woods",
        description:
          "El golf lo inventaron los escoceses: un señor le pega a una bola, la pierde y se pasa cuatro horas buscándola bajo la lluvia. Un plan redondo. Luego llegó Tiger, empezó a meterlas todas y se cargó el paseo.",
      },
      en: {
        title: "Tiger Woods is born",
        description:
          "The Scots invented golf: a man hits a ball, loses it and spends four hours looking for it in the rain. A perfect day out. Then Tiger came along, started putting them all in the hole and ruined the walk.",
      },
    },
  ],
  "12-31": [
    {
      year: 1941,
      category: "escocia",
      es: {
        title: "Nace Alex Ferguson en Glasgow",
        description:
          "Nació en Nochevieja. A las doce miró el reloj, se puso rojo y pidió cinco minutos más de 1941. Se los dieron.",
      },
      en: {
        title: "Alex Ferguson is born in Glasgow",
        description:
          "He was born on Hogmanay. At midnight he looked at his watch, went red and demanded five more minutes of 1941. He got them.",
      },
    },
  ],
};
