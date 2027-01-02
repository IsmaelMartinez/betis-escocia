/**
 * «Tal día como hoy»: birthdays, matches and curiosities about Betis and
 * Scotland, by "MM-DD". Only the server imports this file (the
 * /api/efemerides route), so the year of jokes stays out of the browser.
 *
 * Dates and scores were checked in December 2026 against Wikidata,
 * Wikipedia and UEFA. Add new entries here, in both languages, and check
 * the date first: the joke can be made up, the fact can't.
 *
 * Only happy, silly or football things, never disasters or sadness. A battle
 * or a beheaded queen is fine, but only if the joke is funny enough.
 * The voice is La Hora Chanante: a very serious narrator saying nonsense.
 */

import type { Efemeride } from "@/lib/efemerides";
import type { Locale } from "@/lib/i18n/locale";

type EfemerideText = Pick<Efemeride, "title" | "description">;

/** One entry with both languages side by side, so they can't drift apart. */
export interface BilingualEfemeride extends Pick<
  Efemeride,
  "year" | "category"
> {
  es: EfemerideText;
  en: EfemerideText;
}

export const EFEMERIDES: Record<string, BilingualEfemeride[]> = {
  "01-01": [
    {
      year: 2023,
      category: "titulo",
      es: {
        title: "Año nuevo, vida bética",
        description:
          "Nos comimos las uvas siendo campeones de Copa. Doce campanadas y en cada una un «campeones, campeones». Nadie llegó a la número doce con la boca cerrada. Precioso y pegajoso.",
      },
      en: {
        title: "New year, Betis life",
        description:
          "In Spain you eat twelve grapes at midnight, one per chime. That year we were cup holders, so we sang 'campeones' with each one. Nobody got to number twelve with their mouth shut. Beautiful, and sticky.",
      },
    },
  ],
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
          "Fabián marca en el primer minuto y Tello en el 95. En medio pasaron cosas. Cinco goles en casa del vecino el día de Reyes. Hubo niños que devolvieron la bici: ya tenían de todo.",
      },
      en: {
        title: "Sevilla 3-5 Betis",
        description:
          "Fabián scores in the first minute and Tello in the 95th. Things happened in between. Five goals at our neighbours' place on Three Kings' Day. Some children gave the bicycle back: they already had everything.",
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
          "José María Rodríguez dibuja trece barras, un triángulo y una corona, y Benito Villamarín dice que sí. Una reunión de trabajo que terminó bien. Una. Debería haber una placa.",
      },
      en: {
        title: "The badge is approved",
        description:
          "José María Rodríguez draws thirteen stripes, a triangle and a crown, and Benito Villamarín says yes. A meeting that ended well. One. There should be a plaque.",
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
          "Luís Eduardo Schmidt. Se llamaba Schmidt, venía de Brasil y le decíamos Edu. En 2005 marcó en el último minuto nuestro primer gol en la Champions. En el último. Antes no, que se notaba mucho.",
      },
      en: {
        title: "Edu is born",
        description:
          "Luís Eduardo Schmidt. His name was Schmidt, he came from Brazil and we called him Edu. In 2005 he scored our first Champions League goal in the last minute. The last one. Any earlier would have looked keen.",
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
          "Joaquín, con 38 años, marca en un campo de Copa de los de toda la vida: olor a chorizo y un señor viéndolo desde su balcón. El señor del balcón pidió el cambio de camiseta. Desde el balcón.",
      },
      en: {
        title: "Portugalete 0-3 Betis",
        description:
          "Joaquín, aged 38, scores at a proper old cup ground: smell of chorizo and a man watching from his balcony. The man asked to swap shirts. From the balcony.",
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
          "Empezó el 15, se paró y acabó el 16 con la grada vacía. Betis 2-1, y Fekir marcó de córner directo. Un derbi en dos días, como las bodas buenas, y sin tener que darle conversación a nadie.",
      },
      en: {
        title: "A derby that took two days",
        description:
          "It started on the 15th, stopped and finished on the 16th with empty stands. Betis won 2-1 and Fekir scored straight from a corner. A derby spread over two days, like a good wedding, and no small talk with anybody's uncle.",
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
          "Dos de Borja Iglesias, uno de Canales y otro de Juanmi, dos días después de terminar un derbi que duró dos días. Aquella semana tuvo cuatro lunes y los ganamos todos.",
      },
      en: {
        title: "Betis 4-0 Alavés",
        description:
          "Two from Borja Iglesias, one from Canales and one from Juanmi, two days after finishing a derby that lasted two days. That week had four Mondays and we won them all.",
      },
    },
  ],
  "01-19": [
    {
      year: 1736,
      category: "escocia",
      es: {
        title: "Nace James Watt en Greenock",
        description:
          "Cuentan que un escocés se quedó mirando una tetera y le salió la Revolución Industrial. Yo me quedé mirando una tetera el otro día y lo que me salió fue que llegué tarde al partido.",
      },
      en: {
        title: "James Watt is born in Greenock",
        description:
          "They say a Scotsman stared at a kettle and out came the Industrial Revolution. I stared at a kettle the other day and what came out was that I missed kick-off.",
      },
    },
    {
      year: 2020,
      category: "gol",
      es: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Borja Iglesias, Joaquín y Canales, a la hora del vermú. Tres goles y tres aceitunas. Mi suegra preguntó si siempre era así. Se le dijo que sí. Mal hecho.",
      },
      en: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Borja Iglesias, Joaquín and Canales, just before lunch. Three goals and three olives. My mother-in-law asked if it was always like this. We said yes. That was wrong of us.",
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
          "Canales, en el descuento. El de al lado me abrazó, me besó en la frente y me llamó Antonio. No me llamo Antonio. Desde aquel día, un poco sí.",
      },
      en: {
        title: "Betis 3-2 Girona, at the death",
        description:
          "Canales, in stoppage time. The man next to me hugged me, kissed my forehead and called me Antonio. My name is not Antonio. Since that day, it is a little.",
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
          "Su padre, portero de Escocia. Él, portero de Escocia. En esa casa se cae un vaso y no llega al suelo jamás.",
      },
      en: {
        title: "Angus Gunn, Scotland goalkeeper, is born",
        description:
          "His father, a Scotland goalkeeper. He, a Scotland goalkeeper. In that house, when a glass falls off the table, it never reaches the floor.",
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
          "Edimburgués. Su entrevista de trabajo en Trainspotting consiste en hablar muy deprisa, sonreír mucho y que no te cojan. Yo hice la misma en 2014 y me cogieron. Todavía no sé qué dije.",
      },
      en: {
        title: "Ewen Bremner, Trainspotting's Spud, is born",
        description:
          "An Edinburgh man. His job interview in Trainspotting consists of talking very fast, smiling a lot and not getting the job. I did the same one in 2014 and got it. I still don't know what I said.",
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
  "01-25": [
    {
      year: 1759,
      category: "escocia",
      es: {
        title: "Nace Robert Burns, el poeta que le escribió a un embutido",
        description:
          "Cada 25 de enero, Escocia entera se pone falda, saca la gaita, le recita un poema a un haggis y luego se lo come mirándolo a los ojos. Y el raro soy yo por hablarle a la tele.",
      },
      en: {
        title: "Robert Burns is born, the poet who wrote to a pudding",
        description:
          "Every 25 January, all of Scotland puts on a kilt, gets the pipes out, recites a poem to a haggis and then eats it while looking it in the eye. And I'm the strange one for talking to the telly.",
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
          "John Logie Baird, de Helensburgh, enseña al mundo la televisión. Todos aplaudieron. Luego uno preguntó dónde estaba el mando, y ahí se acabó la paz en los hogares.",
      },
      en: {
        title: "A Scot shows the world television",
        description:
          "John Logie Baird, from Helensburgh, shows television to the world. Everyone clapped. Then somebody asked where the remote was, and that was the end of peace in the home.",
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
          "Van Wolfswinkel. Catorce letras. En la grada se quedó en «el Ricky». El señor que ponía los nombres en las camisetas pidió el día libre.",
      },
      en: {
        title: "Ricky van Wolfswinkel is born",
        description:
          "Van Wolfswinkel. In the stands he became 'Ricky' by the second syllable. The man who printed the names on the shirts asked for the day off. And for a longer shirt.",
      },
    },
  ],
  "01-28": [
    {
      year: 2017,
      category: "anecdota",
      es: {
        title: "Joaquín cumple 600 partidos oficiales",
        description:
          "Seiscientos partidos. Si los pones seguidos, son treinta y siete días y medio de Joaquín sin parar. Hay quien lo ha propuesto como tratamiento.",
      },
      en: {
        title: "Joaquín reaches 600 official matches",
        description:
          "Six hundred matches. Played back to back, that is thirty-seven and a half days of non-stop Joaquín. Some people have suggested it as a treatment.",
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
          "El Betis gana el Campeonato de Andalucía. Fue un título precioso, con su copa y su foto. Al vecino se le avisó por carta, por telegrama y pasando por delante de su casa muy despacio.",
      },
      en: {
        title: "Champions of Andalusia",
        description:
          "Betis win the championship of Andalusia. A lovely title, with its cup and its photo. The neighbours were informed by letter, by telegram and by walking past their house very slowly.",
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
          "Lo Celso, Sergio León y Mandi. Semifinales de Copa y la final era en nuestro campo. Salimos calculando cuántas tortillas hacían falta. Cuarenta. El dato sigue siendo válido.",
      },
      en: {
        title: "Betis 3-1 Espanyol, and into the semis",
        description:
          "Lo Celso, Sergio León and Mandi. Cup semi-finals, and the final was at our own ground. We walked out working out how many tortillas we would need. Forty. The figure still stands.",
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
          "El Sevilla Balompié queda inscrito en el Gobierno Civil. Llevaba dos años existiendo sin papeles. El funcionario miró la carpeta, miró el reloj y dijo: «Falta una fotocopia». Todavía no existían.",
      },
      en: {
        title: "Official at last",
        description:
          "Sevilla Balompié is officially registered. It had been going for two years without papers. The clerk looked at the folder, looked at the clock and said: 'You're missing a photocopy.' They hadn't been invented.",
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
          "En pleno Bernabéu se puso a darle toquecitos al balón, él solo, tan a gusto. Como el que espera el autobús. Luego fichó por el Betis, que es donde acaban todos los que juegan así.",
      },
      en: {
        title: "Gerrie Mühren is born",
        description:
          "In the middle of the Bernabéu he started juggling the ball, all by himself, perfectly happy. Like a man waiting for a bus. Then he signed for Betis, where people who play like that belong.",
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
          "Cuatro goles en San Sebastián y a semifinales de Copa. Se quedó buena noche para mirar vuelos «por si acaso». La mitad de la grada reservó hotel antes que el propio Betis.",
      },
      en: {
        title: "Real Sociedad 0-4 Betis",
        description:
          "Four goals in San Sebastián and into the cup semi-finals. A lovely night for looking at flights 'just in case'. Half the fans had booked a hotel before the team did.",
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
          "Dublinés. Llegó a Sevilla en verano, le dijeron «hoy refresca» y había treinta y ocho grados. Se fue a comprar una chaqueta, por educación.",
      },
      en: {
        title: "Troy Parrott is born",
        description:
          "A Dubliner. If you ever hear a man in Seville say 'nice and fresh today' when it's thirty-eight degrees, and an Irish centre-forward nodding politely, that is him.",
      },
    },
  ],
  "02-05": [
    {
      year: 2023,
      category: "europa",
      es: {
        title: "Betis en Europa desafiando las estadísticas",
        description:
          "Jueves europeo. Medio beticismo pide el día libre «por motivos familiares». El jefe pregunta cuántos primos se nos pueden casar en jueves. Once. Y siete en el banquillo.",
      },
      en: {
        title: "Betis in Europe, defying the statistics",
        description:
          "A European Thursday. Half the fan base asks for the day off 'for family reasons'. The boss asks how many cousins can possibly get married on a Thursday. Eleven. Plus seven on the bench.",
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
          "Central brasileño. Está el balón ardiendo, la grada de pie, tres rivales encima, y él la para, la mira y la pasa. Qué tranquilidad. Este hombre desactiva la alarma del horno sin levantarse.",
      },
      en: {
        title: "Natan is born",
        description:
          "A Brazilian centre-back. The ball is on fire, the crowd is on its feet, three men are on top of him, and he stops it, looks at it and passes it. So calm. This man could change a fitted sheet on his own.",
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
          "Argentino, zurdo y subcampeón del mundo en 1990. Jugó en el Betis, se marchó y volvió de entrenador. A Heliópolis se vuelve siempre: unos por amor y otros porque se dejaron un cargador.",
      },
      en: {
        title: "Gabriel Calderón is born",
        description:
          "An Argentinian left-footer and a World Cup runner-up in 1990. He played for Betis, left and came back as manager. Everyone comes back: some for love, others because they left a charger.",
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
  "02-10": [
    {
      year: 2007,
      category: "gol",
      es: {
        title: "Betis 3-2 Celta en el Villamarín",
        description:
          "Ganamos 3-2 y rugió el campo entero. Un señor de Nervión llamó para quejarse del ruido. Se le dijo que bajara la tele. Contestó que no era la tele, que éramos nosotros. Pues eso.",
      },
      en: {
        title: "Betis 3-2 Celta at the Villamarín",
        description:
          "We won 3-2 and the whole ground roared. A gentleman across town rang to complain about the noise. We told him to turn his telly down. He said it wasn't the telly, it was us. Well, exactly.",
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
          "Del Madrid al Tottenham, del Tottenham al Hamburgo y del Hamburgo al Betis. Una carrera en la que cada vez hacía más sol o más frío. Acertó al final, como en los exámenes tipo test.",
      },
      en: {
        title: "Rafael van der Vaart is born",
        description:
          "From Madrid to Tottenham, from Tottenham to Hamburg and from Hamburg to Betis. He tried the rain twice to be sure. Then he picked the sun, like any sensible person.",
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
          "Loren, recién subido del filial, marca otra vez. Dos semanas antes hacía cola en el comedor. Aquel día se coló y nadie dijo nada.",
      },
      en: {
        title: "Deportivo 0-1 Betis",
        description:
          "Loren, fresh from the reserves, scores again. Two weeks earlier he was queuing in the canteen. That day he jumped the queue and nobody said a word.",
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
          "Dos de Fekir y cuatro en total. Fekir jugaba con el balón pegado al pie, pegado de verdad. En el descanso el árbitro se lo pidió y no salía.",
      },
      en: {
        title: "Levante 2-4 Betis",
        description:
          "Two from Fekir and four in all. Fekir played with the ball stuck to his foot. Properly stuck. At half-time the referee asked for it back and it wouldn't come off.",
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
          "Tres goles dos días después de San Valentín. Hay quien regala flores el 14 y hay quien llega tarde, pero con tres goles. Yo probé lo segundo en casa. No es convalidable.",
      },
      en: {
        title: "Betis 3-0 Real Sociedad",
        description:
          "Three goals two days after Valentine's Day. Some people bring flowers on the 14th and some turn up late, but with three goals. I tried the second option at home. It is not accepted.",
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
          "Primer partido de Liga de nuestra historia. En Segunda. Entramos por la cocina, como los artistas, y ya que estábamos probamos lo que había en el fuego.",
      },
      en: {
        title: "Betis make their league debut",
        description:
          "The first league match in our history. In the second division. We came in through the kitchen, like musicians, and while we were there we tasted what was on the stove.",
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
          "Canales y Juanmi. Tres puntos de los de diario, sin salsa, para llevar. Nadie los recuerda, pero en mayo abres la nevera, ahí están, y cenas en Europa.",
      },
      en: {
        title: "Betis 2-1 Valladolid",
        description:
          "Canales and Juanmi. Three everyday points, no sauce, to take away. Nobody remembers them, but in May you open the fridge, there they are, and you dine in Europe.",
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
          "Primer derbi sevillano de Copa, según las crónicas. Ese día se inventaron dos cosas: la rivalidad oficial y el «mejor no hablamos de fútbol» en las comidas de los domingos.",
      },
      en: {
        title: "The first cup derby",
        description:
          "The first Seville derby in the Spanish cup, according to the papers of the day. Two things were invented: the official rivalry and the phrase 'let's not talk about football' at Sunday lunch.",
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
          "Argentino, delantero, mundialista y campeón con Boca. También jugó en el Betis. En su currículum venía al final, en «otros datos de interés». Como el que tiene un tigre y lo pone en aficiones.",
      },
      en: {
        title: "Alfredo Rojas is born",
        description:
          "An Argentinian striker who played at a World Cup and won titles with Boca. He also played for Betis. On his CV it came last, under 'other information'. Like a man who owns a tiger and lists it under hobbies.",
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
          "Corría tanto que llegaba antes que el balón y se quedaba esperándolo, mirando el reloj. Una vez centró, salió corriendo y casi remata él.",
      },
      en: {
        title: "David Odonkor is born",
        description:
          "He ran so fast that he got there before the ball and stood waiting for it, looking at his watch. He once put in a cross, set off and very nearly headed it himself.",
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
          "De Inverness. Metió a Escocia en una Eurocopa y rompió a llorar en plena entrevista. El periodista le dio el micrófono para secarse. Un bético, vamos, pero con frío.",
      },
      en: {
        title: "Ryan Christie is born in Inverness",
        description:
          "From Inverness. He got Scotland to the Euros and burst into tears in the middle of the interview. The whole country handed him a hanky. A Betis fan in all but the weather.",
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
          "De Trainspotting a ser la voz de Mérida, una princesa pelirroja con arco que se niega a casarse con quien le digan. Tres clanes fueron a pedirle la mano. A mi prima le pasó igual, pero en Dos Hermanas.",
      },
      en: {
        title: "Kelly Macdonald is born in Glasgow",
        description:
          "From Trainspotting to the voice of Merida, a red-haired princess with a bow who refuses to marry whoever she is told to. Three clans came to ask for her hand. The same thing happened to my cousin, but in a bus station.",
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
          "Subía la banda, bajaba la banda y las medias, por los tobillos, haciendo su vida. Jugador, capitán y presidente. Cuentan que le regalaron unas ligas. Las usó para atar los tomates.",
      },
      en: {
        title: "Rafael Gordillo is born",
        description:
          "Up the wing, down the wing, and his socks round his ankles, living their own lives. Player, captain and president. We like to think someone once gave him garters and he used them to tie up his tomatoes.",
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
          "Escocés, hijo de un pastor, acabó de primer ministro de Australia. Cruzó el mundo para mandar. Yo crucé Europa y no mando ni en el termostato.",
      },
      en: {
        title:
          "George Reid, Scottish-born prime minister of Australia, is born",
        description:
          "A Scottish minister's son who ended up as Prime Minister of Australia. He crossed the world to be in charge. I crossed Europe and I'm not even in charge of the thermostat.",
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
          "Un gol de Sergio León y otro de Chema, que era del Levante. Tremendo detalle por su parte. Aquí se le recuerda en las cenas y se le guarda una silla.",
      },
      en: {
        title: "Levante 0-2 Betis",
        description:
          "One goal from Sergio León and one from Chema, who played for Levante. A lovely gesture on his part. We still toast him at dinner and keep him a chair.",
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
          "Vino cedido del PSV, gustó y se quedó. Así entró también en mi casa una fuente de mi vecina. Va para once años. Es una fuente buenísima.",
      },
      en: {
        title: "Robert is born",
        description:
          "He came on loan from PSV, everybody liked him and he stayed. My neighbour's casserole dish entered our house the same way. Eleven years now. It is a very good dish.",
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
          "Goleador, entrenador y novelista. El único que ha metido el gol, ha puesto la alineación y luego lo ha contado en tapa blanda. Nació el Día de Andalucía, para no desperdiciar ni la fecha.",
      },
      en: {
        title: "Pepe Mel is born",
        description:
          "Goalscorer, manager and novelist. The only man to score the goal, pick the team and then publish it in paperback. He was born on Andalusia Day, so as not to waste the date either.",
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
          "Marcó Isco, de penalti, a los que lo habían visto ganar cinco Copas de Europa. Antes, Cardoso de cabeza. Hubo abrazos, reencuentros y tres puntos que no se devolvieron.",
      },
      en: {
        title: "Betis 2-1 Real Madrid",
        description:
          "Isco scored from the spot against the club where he had won five European Cups. Before that, Cardoso with his head. There were hugs, reunions and three points that nobody gave back.",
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
  "03-03": [
    {
      year: 1847,
      category: "escocia",
      es: {
        title: "Nace Alexander Graham Bell en Edimburgo",
        description:
          "Un edimburgués inventa el teléfono. La primera llamada fue a su ayudante, que estaba en la habitación de al lado. Se inventó el teléfono y, en el mismo segundo, el no levantarse del sofá.",
      },
      en: {
        title: "Alexander Graham Bell is born in Edinburgh",
        description:
          "An Edinburgh man invents the telephone. The first call was to his assistant, who was in the next room. The telephone was invented and, in the same second, so was not getting up off the sofa.",
      },
    },
  ],
  "03-04": [
    {
      year: 1890,
      category: "escocia",
      es: {
        title: "Se inaugura el Forth Bridge",
        description:
          "Cincuenta y tantas mil toneladas de acero para cruzar a Fife. ¿Y qué hay en Fife? Pues el otro lado del puente. Con eso ya merece la pena.",
      },
      en: {
        title: "The Forth Bridge opens",
        description:
          "More than fifty thousand tonnes of steel to get across to Fife. And what is in Fife? Well, the other end of the bridge. That alone is worth the trip.",
      },
    },
  ],
  "03-05": [
    {
      year: 2000,
      category: "gol",
      es: {
        title: "Finidi George ilumina el Villamarín",
        description:
          "Finidi se fue de uno, de otro, y luego volvió a por el primero, que le había caído simpático. Al terminar, el lateral le pidió la hora y se la dieron en Nigeria.",
      },
      en: {
        title: "Finidi George lights up the Villamarín",
        description:
          "Finidi went past one man, then another, then went back for the first one because he'd seemed nice. By the end, the left-back was asking for directions to his own dressing room.",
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
          "Verde y rosa por el Día de la Mujer. Mi padre lavó la camiseta con los calcetines rojos aquella semana y dijo que él también. Le creímos una hora.",
      },
      en: {
        title: "The day we wore pink",
        description:
          "Green and pink for International Women's Day. That week my dad washed his white shirts with a red sock and said he was joining in. We believed him for an hour.",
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
          "Alemán. Le dijeron que se entrenaba «sobre las diez» y a las nueve cincuenta y cinco ya estaba allí, solo, con las botas puestas. A las once menos veinte llegó el primero. «Buenos días. ¿Llevas mucho?»",
      },
      en: {
        title: "Markus Steinhöfer is born",
        description:
          "A German. Tell a man like that training is at 'about ten' and by five to ten he is there, alone, boots on. In Seville the next one arrives at twenty to eleven. 'Morning. Been here long?'",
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
          "Uno a cero con gol de Diego Llorente, que es central. Marca el que tiene que evitar que marquen. Es como si el fontanero te trae el postre: raro, pero nadie protesta.",
      },
      en: {
        title: "Betis 1-0 Las Palmas",
        description:
          "One-nil, scored by Diego Llorente, a centre-back. The man paid to prevent goals got one. It is as if the plumber brought dessert: odd, but nobody complains.",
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
          "Lateral canario. Subía, bajaba y volvía a subir. Cuando le preguntaban si se le había olvidado algo arriba, decía que sí: el gol. Y otra vez para allá.",
      },
      en: {
        title: "Ángel López is born",
        description:
          "A full-back from the Canaries. Up, down and up again. As if he had left something at the other end. He had: the cross. And off he went again.",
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
          "Lo descartó el Celtic, se puso a coger teléfonos y acabó de campeón de Europa y capitán de Escocia. En aquella oficina todavía lo tienen en espera, con la musiquita.",
      },
      en: {
        title: "Andy Robertson is born in Glasgow",
        description:
          "Celtic let him go, he took a job answering phones and he ended up European champion and Scotland captain. That office still has him on hold, with the wee tune playing.",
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
          "Entrenó una temporada al Betis. Sus ruedas de prensa se podían cobrar aparte. Un periodista le preguntó la hora y salió de allí con dos titulares y un moratón en el orgullo.",
      },
      en: {
        title: "Javier Clemente is born",
        description:
          "He managed Betis for one season. His press conferences could have been ticketed. Ask him the time and you left with two headlines and a bruised ego.",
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
      year: 1873,
      category: "escocia",
      es: {
        title: "Se funda la Scottish Football Association",
        description:
          "Segunda federación de fútbol más antigua del mundo. La primera fue la inglesa. Un año antes ya habían jugado un partido, sin federación ni nada, a lo loco. Luego montaron los papeles para poder protestar.",
      },
      en: {
        title: "The Scottish Football Association is founded",
        description:
          "The second-oldest football association in the world. The English one was first. They had already played an international the year before, with no association at all. They set one up so they would have somewhere to complain.",
      },
    },
    {
      year: 2014,
      category: "europa",
      es: {
        title: "Sevilla 0-2 Betis en Europa",
        description:
          "Últimos en la Liga y ganando 0-2 en el campo del vecino, en Europa. No tiene explicación. La buscamos toda la noche, de bar en bar, y no apareció. Seguimos mirando.",
      },
      en: {
        title: "Sevilla 0-2 Betis, in Europe",
        description:
          "Bottom of the league and winning 2-0 at our neighbours' ground, in Europe. There is no explanation. We looked for one all night, from bar to bar, and it didn't turn up. We are still looking.",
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
          "Tres goles en la isla y uno de un chaval llamado Ceballos. Le pidieron el carné para comprobar la edad y lo devolvió regateando al del mostrador.",
      },
      en: {
        title: "Las Palmas 0-3 Betis",
        description:
          "Three goals on the island, one of them from a lad called Ceballos. They asked for his ID to check his age and he nutmegged the man at the desk on the way out.",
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
          "Perdíamos 2-0. Apagué la tele, saqué al perro, volví y habíamos ganado 2-3. Desde entonces, cuando perdemos, sale el perro. Está agotado, el animal.",
      },
      en: {
        title: "Leganés 2-3 Betis",
        description:
          "We were 2-0 down. I turned off the telly, took the dog out, came back and we had won 3-2. Ever since, whenever we are losing, the dog goes out. The poor thing is exhausted.",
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
          "Se apellida Sevilla y jugó en el Betis. Cada vez que el comentarista decía «gran pase de Sevilla», en Heliópolis se caían tres vasos.",
      },
      en: {
        title: "Salva Sevilla is born",
        description:
          "His surname is Sevilla and he played for Betis. Every time the commentator said 'lovely pass by Sevilla', three glasses hit the floor in our bar.",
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
          "Vino cedido, ganó la Copa y ya no quiso estar en otro sitio. Es bético por parte de padre y de abuela. Y un contrato firmado por una abuela no lo rompe ni un notario.",
      },
      en: {
        title: "Héctor Bellerín is born",
        description:
          "He came on loan, won the cup and never wanted to be anywhere else. He is Betis on his father's side and his grandmother's. You don't argue with a contract signed by your grandmother.",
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
          "Historiador escocés, experto en imperios que suben, bajan y vuelven a subir. Le mandamos una tabla de nuestras temporadas y nos preguntó en qué siglo caían los romanos.",
      },
      en: {
        title: "Historian William Dalrymple is born in Edinburgh",
        description:
          "A Scottish historian, an expert on empires that rise, fall and rise again. If he ever wants a second volume, we can lend him our league positions since 1929. Bring a seat belt.",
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
          "Catalán, jugó en el Betis y acabó de internacional con Indonesia. En algún punto de Yakarta hay un señor con una camiseta verdiblanca que no sabe explicar por qué. Que nos escriba.",
      },
      en: {
        title: "Jordi Amat is born",
        description:
          "A Catalan who played for Betis and ended up playing for Indonesia. Somewhere in Jakarta there is a man in a green and white shirt who can't explain why. Please write to us.",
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
          "Seis oros olímpicos dando vueltas en bici al mismo sitio. En Glasgow le pusieron su nombre al velódromo. A mí, por dar vueltas al mismo sitio buscando aparcamiento, me pusieron una multa.",
      },
      en: {
        title: "Chris Hoy is born in Edinburgh",
        description:
          "Six Olympic golds for cycling round and round the same place. They named a velodrome after him. I went round and round the same place looking for a parking space and all I got was a fine.",
      },
    },
  ],
  "03-24": [
    {
      year: 1603,
      category: "escocia",
      es: {
        title: "Un escocés se queda con el trono de Inglaterra",
        description:
          "Jacobo VI de Escocia pasa a ser también Jacobo I de Inglaterra. Fue por uno y le pusieron dos. Como en el bar, pero con coronas.",
      },
      en: {
        title: "A Scot gets the throne of England too",
        description:
          "James VI of Scotland also becomes James I of England. He had one crown and they poured him another. Like at the pub, but with more velvet.",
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
          "Empezó en el Hibs y marcó dos goles en una final de copa. En Leith hay un señor que lo cuenta todas las tardes. Los goles van ya por cinco y uno es de chilena.",
      },
      en: {
        title: "Steven Fletcher is born",
        description:
          "He started at Hibs and scored twice in a cup final. There is a man in Leith who tells the story every afternoon. The goals are up to five and one is now an overhead kick.",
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
          "Trece grandes premios y una mandíbula que cruzaba la meta dos décimas antes que el coche. Los jueces nunca supieron qué parte cronometrar.",
      },
      en: {
        title: "David Coulthard is born",
        description:
          "Thirteen Grand Prix wins and a jaw that crossed the line two tenths ahead of the car. The stewards never knew which bit to time.",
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
          "Ganamos 0-1 en Huelva. La previa duró cinco horas, la pospartida, siete, y el partido, un rato. De lo que más se acuerda la gente es de las gambas. Normal: jugaron mejor.",
      },
      en: {
        title: "Recreativo 0-1 Betis",
        description:
          "We won 1-0 in Huelva, prawn capital of the world. The pre-match lasted five hours, the post-match seven, and the match a wee while. What people remember is the prawns. They played better.",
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
          "Central rumano. Marcaba al delantero, a la sombra del delantero y, si se descuidaba, al fotógrafo. Un fotógrafo de Heliópolis estuvo toda la segunda parte sin poder darse la vuelta.",
      },
      en: {
        title: "Iulian Filipescu is born",
        description:
          "A Romanian centre-back. He marked the striker, the striker's shadow and, if he wasn't careful, the photographer. One of them spent a whole second half unable to turn round.",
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
          "Cardoso, Cucho y derbi para casa, remontando. Al día siguiente en Sevilla hubo una epidemia extrañísima: tos, fiebre y muy pocas ganas de coincidir en la máquina del café.",
      },
      en: {
        title: "Betis 2-1 Sevilla",
        description:
          "Cardoso, Cucho and a comeback derby win. The next day a very strange illness swept half of the city: a cough, a temperature and no desire whatsoever to meet anyone at the coffee machine.",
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
          "Guitarrista de AC/DC. Nació en Glasgow y lleva toda la vida trabajando con el uniforme del colegio. Su madre sigue esperando que traiga las notas.",
      },
      en: {
        title: "Angus Young is born in Glasgow",
        description:
          "AC/DC's guitarist. Born in Glasgow, he has gone to work in his school uniform all his life. Somewhere there is a headmaster still waiting for his homework.",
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
          "En la final de Copa de 1977 jugó contra nosotros, con el Athletic. Luego vino a entrenarnos. El primer día entró en el vestuario y dijo «hombre, qué de tiempo». Nadie se rió. Luego sí.",
      },
      en: {
        title: "Javier Irureta is born",
        description:
          "In the 1977 cup final he played against us, for Athletic. Then he came to manage us. That is like marrying the lawyer from your divorce. It went fine, by the way.",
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
          "Ganamos en Getafe un lunes por la noche. Un lunes. Hay científicos que niegan que los lunes puedan pasar cosas buenas. Les hemos mandado el acta.",
      },
      en: {
        title: "Getafe 0-1 Betis",
        description:
          "We won in Getafe on a Monday night. A Monday. Some scientists deny that good things can happen on Mondays. We have sent them the match report.",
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
          "Primer equipo andaluz en subir a Primera. Fuimos delante, miramos, y volvimos a decirles a los demás que había sitio. Así somos. Luego nos quedamos el sillón.",
      },
      en: {
        title: "Second division champions",
        description:
          "The first Andalusian team to reach the top division. We went ahead, had a look and told the others there was room. That's how we are. Then we took the armchair.",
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
          "Hay un regate con su apellido: el McGeady spin. Yo también tengo un movimiento con mi nombre. Es levantarse del sofá haciendo «ay». En mi casa lo conoce todo el mundo.",
      },
      en: {
        title: "Aiden McGeady is born near Glasgow",
        description:
          "There is a trick named after him: the McGeady spin. I have a move named after me as well. It is getting up off the sofa and going 'oof'. Everybody in my house knows it.",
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
          "Natan, de cabeza, y un punto de Montjuïc. Bajamos la montaña con él en la mano, con cuidado, como el que lleva una tarta en el autobús.",
      },
      en: {
        title: "Barcelona 1-1 Betis",
        description:
          "Natan, with a header, and a point from Montjuïc. We carried it down the hill very carefully, with both hands, like someone taking a cake home on the bus.",
      },
    },
  ],
  "04-06": [
    {
      year: 1320,
      category: "escocia",
      es: {
        title: "Declaración de Arbroath",
        description:
          "Los nobles escoceses le escriben una carta al Papa para decirle que son libres. En latín, con sellos de cera colgando por todas partes. Hoy sería un audio de siete minutos y el Papa lo pondría a doble velocidad.",
      },
      en: {
        title: "The Declaration of Arbroath",
        description:
          "The Scottish nobles write to the Pope to tell him they are free. In Latin, with wax seals hanging off it everywhere. Today it would be a seven-minute voice message and the Pope would play it at double speed.",
      },
    },
    {
      year: 1935,
      category: "cumple",
      es: {
        title: "Nace Luis del Sol",
        description:
          "Le decían Siete Pulmones. Del Betis al Madrid, del Madrid a la Juventus y otra vez al Betis. En las revisiones, el médico escuchaba un pulmón, otro, otro, otro... y se iba a comer a mitad.",
      },
      en: {
        title: "Luis del Sol is born",
        description:
          "They called him Seven Lungs. Betis, Real Madrid, Juventus and back to Betis. At his medicals the doctor listened to one lung, then another, then another, and had to stop for lunch halfway through.",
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
          "Jugaba andando. Los demás corrían en todas direcciones y él llegaba el primero, paseando, con las manos casi en los bolsillos. Lo llamaban centrocampista. Era un jubilado mirando una obra, pero con título de Copa.",
      },
      en: {
        title: "William Carvalho is born",
        description:
          "He played at walking pace. Everyone else ran in all directions and he got there first, strolling, hands practically in his pockets. They called him a midfielder. He was a pensioner watching roadworks, with a cup medal.",
      },
    },
  ],
  "04-08": [
    {
      year: 1928,
      category: "fundacion",
      es: {
        title: "Se funda oficialmente la Liga española",
        description:
          "Se decide que habrá una Liga y que jugarán todos contra todos, ida y vuelta. Uno levantó la mano y preguntó: «¿Y los domingos por la tarde qué va a hacer la gente?». Pues esto.",
      },
      en: {
        title: "The Spanish league is officially founded",
        description:
          "Someone decides there will be a Spanish league and that everyone will play everyone, twice. One man put his hand up and asked: 'But what will people do on Sunday afternoons?' This, my friend. This.",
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
          "Se fue, lo pensó y volvió. Como el que sale de casa, llega al portal, dice «las llaves» y sube otra vez. Las llaves éramos nosotros.",
      },
      en: {
        title: "Giovani Lo Celso is born",
        description:
          "He left, thought about it and came back. Like someone who leaves the house, gets to the front door, says 'keys' and goes up again. We were the keys.",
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
          "Francés de nacimiento, internacional con Polonia y jugador del Betis. Pedía el desayuno en tres idiomas y le traían tres desayunos. No corrigió nunca a nadie. Listo.",
      },
      en: {
        title: "Damien Perquis is born",
        description:
          "Born in France, capped by Poland, player for Betis. Order breakfast in three languages and you get three breakfasts. Never correct them. That is experience.",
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
          "Campeón de América, del mundo y de Copa con el Betis. Robaba balones sin hacer ruido. Un delantero estuvo diez minutos corriendo la banda y al ir a centrar notó que iba solo.",
      },
      en: {
        title: "Guido Rodríguez is born",
        description:
          "Champion of South America, of the world and of the Spanish cup with Betis. He stole the ball without a sound. Strikers would run all the way down the wing, go to cross it and find they were alone.",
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
          "El portero de la Copa de 2022. No se le movía un pelo. Penalti, noventa mil ojos encima, y él con la cara del que espera que le llamen en la carnicería. «El siguiente. ¿Qué le pongo?»",
      },
      en: {
        title: "Claudio Bravo is born",
        description:
          "Our goalkeeper in the 2022 cup final. Not a hair moved. A penalty, the whole country watching, and he had the face of a man waiting for his number at the butcher's. 'Next. What can I get you?'",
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
          "Begbie en Trainspotting. En persona dicen que es encantador. En la película tira una jarra por el balcón sin mirar, y así exactamente se celebró en mi bloque el 3-5.",
      },
      en: {
        title: "Robert Carlyle is born in Glasgow",
        description:
          "Begbie in Trainspotting. They say he is charming in person. In the film he throws a glass off a balcony without looking, which is also how my uncle recycles.",
      },
    },
  ],
  "04-15": [
    {
      year: 2023,
      category: "titulo",
      es: {
        title: "Betis celebra el aniversario de la Copa 2022",
        description:
          "Falta una semana para el aniversario de la Copa y ya estamos celebrándolo. ¿Cuándo se para? Se ha consultado con un médico y ha dicho que él también iba.",
      },
      en: {
        title: "Betis celebrate the anniversary of the 2022 Cup",
        description:
          "One week to go until the anniversary of the cup win and we are celebrating already. When do we stop? We asked a doctor and he said he was on his way.",
      },
    },
    {
      year: 1971,
      category: "cumple",
      es: {
        title: "Nace Finidi George",
        description:
          "Campeón de Europa con el Ajax. Marcaba un gol, se iba al banderín y sacaba un sombrero. ¿Dónde lo tenía durante el partido? Nadie lo ha preguntado. Yo lo pregunto todas las noches.",
      },
      en: {
        title: "Finidi George is born",
        description:
          "European champion with Ajax. He scored a goal, went to the corner flag and put on a hat. Where was the hat during the match? Nobody has ever asked. I ask myself every night.",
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
          "Pinta canoas y nieve, y se venden por millones. Yo pinté el pasillo y me salió nieve sin querer. Se admiten ofertas. Hay que venir a por el pasillo.",
      },
      en: {
        title: "Painter Peter Doig is born in Edinburgh",
        description:
          "He paints canoes and snow and they sell for millions. I painted my hallway and it came out as snow by accident. Offers welcome. Buyer collects the hallway.",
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
          "Escocés y Doctor Who. Una cabina que por dentro es enorme y viaja en el tiempo. Mi piso de Edimburgo es al revés: por fuera, un palacio; por dentro, la cabina.",
      },
      en: {
        title: "David Tennant is born",
        description:
          "A Scot and Doctor Who. A phone box that is huge on the inside and travels through time. My flat in Edinburgh is the other way round: a palace outside and a phone box inside.",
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
          "Le llamaban «el pequeño diablo». Extremo, zurdo, bajito. El lateral miraba al frente y no veía a nadie. Miraba abajo y ya era gol.",
      },
      en: {
        title: "López Ufarte is born",
        description:
          "They called him 'the little devil'. A winger, left-footed, very short. The full-back looked straight ahead and saw nobody. By the time he looked down it was a goal.",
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
          "Cuenta la leyenda que se vestía de campesino para pasear entre su gente sin que lo reconocieran. Lo reconocían todos, claro: era el único campesino con criado.",
      },
      en: {
        title: "James V of Scotland is born",
        description:
          "Legend says he dressed up as a farmer to walk among his people unrecognised. Everyone recognised him, of course: he was the only farmer with a butler.",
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
          "Lo dieron por acabado y en Heliópolis volvió a ser el mejor de la clase. Debe de ser el agua. Desde entonces hay señores de cincuenta años haciendo cola en la fuente con un bidón.",
      },
      en: {
        title: "Isco is born",
        description:
          "They said he was finished, and at Betis he went back to being top of the class. It must be the water. Ever since, there have been fifty-year-old men queuing at our tap with a jerrycan.",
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
          "Goles en Primera, en Segunda y a una edad en la que a otros ya les cruje la rodilla al decir «rodilla». Le miraron el DNI con lupa. Era correcto. El que estaba mal era el tiempo.",
      },
      en: {
        title: "Jorge Molina is born",
        description:
          "Goals in the first division, in the second and at an age when other people's knees creak at the word 'knee'. They checked his birth certificate with a magnifying glass. It was right. Time was wrong.",
      },
    },
  ],
  "04-23": [
    {
      year: 2022,
      category: "titulo",
      es: {
        title: "BETIS CAMPEÓN DE COPA DEL REY",
        description:
          "Penaltis contra el Valencia. Cada penalti, un infarto. Cada gol, una resurrección. Claudio Bravo para el último y el universo entero se tiñe de verde. 17 AÑOS ESPERANDO. Se acabó. CAMPEONEEEES. Llora, ríe, abraza a un desconocido. Todo vale. TODO.",
      },
      en: {
        title: "BETIS WIN THE COPA DEL REY",
        description:
          "Penalties against Valencia. Every penalty, a heart attack. Every goal, a resurrection. Claudio Bravo for the last one, and the whole universe turns green. 17 YEARS OF WAITING. Over. CHAMPIOOOONS. Cry, laugh, hug a stranger. Anything goes. ANYTHING.",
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
          "El Perro de Juego de Tronos. Dos metros de escocés, ceño fruncido y monosílabos. Todo el mundo temblando y él solo quería pollo. Eso no es un guerrero, es mi padre a las tres y media.",
      },
      en: {
        title: "Rory McCann is born in Glasgow",
        description:
          "The Hound in Game of Thrones. Six and a half feet of frowning Scotsman who speaks in grunts. The whole kingdom trembling, and all he wanted was chicken. That is not a warrior. That is my dad at lunchtime.",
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
          "Entrenó en San Sebastián y una noche, expulsado, se sentó en la grada y un aficionado le ofreció patatas. Cogió una. Eso es integrarse y no lo de los cursos.",
      },
      en: {
        title: "David Moyes is born in Glasgow",
        description:
          "He managed in San Sebastián and one night, sent to the stands, he sat down among the fans and somebody offered him crisps. He took one. That is integration. Forget the language classes.",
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
          "De Écija, la sartén de Andalucía. Allí en agosto los huevos se fríen en la acera y los de fuera piensan que es una exageración. Los de Écija preguntan si los quieres con puntilla.",
      },
      en: {
        title: "Rubén Pérez is born",
        description:
          "From Écija, known as the frying pan of Andalusia. Outsiders say you can fry an egg on the pavement there in August. People from Écija ask how you would like it.",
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
          "Ibrox, Anfield, Goodison, Old Trafford: los hizo casi todos él. Un glasgowiano con una regla y mucha prisa. Dicen que le encargaron un cobertizo y salió con capacidad para veinte mil.",
      },
      en: {
        title: "Archibald Leitch is born in Glasgow",
        description:
          "Ibrox, Anfield, Goodison, Old Trafford: he had a hand in all of them. A Glaswegian with a ruler and no time to lose. Ask him for a shed and you got one with room for twenty thousand.",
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
          "0-5 en Santander y campeones de Liga. Era domingo de Feria y el resultado se escribió en las pizarras de las casetas. Un señor pidió una de gambas y le trajeron la Liga. Dijo que también valía.",
      },
      en: {
        title: "BETIS WIN THE LEAGUE",
        description:
          "5-0 in Santander and champions of Spain. It was April Fair Sunday in Seville and the score went up on the blackboards outside the marquees. A man ordered prawns and they brought him the league title. He said that would do.",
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
          "Un médico escocés inventó a John Bull, el señor gordo con chaleco que representa a Inglaterra. Lo hizo para reírse. A los ingleses les encantó y se lo pusieron de retrato. La broma dura ya trescientos años.",
      },
      en: {
        title: "John Arbuthnot, who created John Bull, is born",
        description:
          "A Scottish doctor invented John Bull, the fat man in a waistcoat who represents England. He did it as a joke. The English loved it and hung him on the wall. The joke has been running for three hundred years.",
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
          "Fabián, Durmisi y Europa a la vuelta de la esquina. Media Sevilla se fue a buscar el pasaporte y apareció caducado. En el cajón de las pilas. Como todos.",
      },
      en: {
        title: "Betis 2-1 Málaga",
        description:
          "Fabián, Durmisi and Europe just round the corner. Half of the fans went to look for their passports and found them expired. In the drawer with the batteries. Like everybody's.",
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
          "Abde, Antony y la ida de la primera semifinal europea de nuestra historia. Era el Día del Trabajo y nadie trabajó, menos el corazón, que hizo turno doble y sin cotizar.",
      },
      en: {
        title: "Betis 2-1 Fiorentina",
        description:
          "Abde, Antony and the first leg of the first European semi-final in our history. It was Labour Day and nobody worked, except our hearts, which did a double shift and never got paid.",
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
          "Dos faltas. Dos golazos. El mismo señor. En el campo del vecino. En la segunda, la barrera saltó, se giró y aplaudió con las manos muy juntitas, para que no se notara.",
      },
      en: {
        title: "Sevilla 1-2 Betis, two Beñat free kicks",
        description:
          "Two free kicks. Two screamers. The same man. At our neighbours' ground. By the second one the wall was only there for the view.",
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
          "Campeón olímpico de los cien metros en 1980. Diez segundos y pico. Es lo que tarda en Edimburgo en salir el sol, saludar y meterse otra vez.",
      },
      en: {
        title: "Allan Wells is born in Edinburgh",
        description:
          "Olympic 100 metres champion in 1980. Ten seconds and a bit. In Edinburgh, that is how long it takes the sun to come out, say hello and go back in.",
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
          "Uno a cero en San Mamés. Un gol y ochenta y tantos minutos mirando el reloj. El reloj, incómodo, acabó pidiendo que mirásemos a otro sitio.",
      },
      en: {
        title: "Athletic Club 0-1 Betis",
        description:
          "One-nil at San Mamés. One goal, and the rest of the night staring at the clock. In the end the clock felt uncomfortable and asked us to look at something else.",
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
          "Daba pases tan finos que había que mirarlos al trasluz. Y el pelo. Qué pelo. Llovía y se mojaban todos menos él.",
      },
      en: {
        title: "Joan Verdú is born",
        description:
          "His passes were so fine you had to hold them up to the light. And the hair. What hair. It rained and everybody got wet except him.",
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
          "Marcó en la final de Copa de 2005 y dos en Mónaco para meternos en la Champions. En Mónaco. Entre yates. Se fue de allí debiendo un café, que cuesta lo que un lateral.",
      },
      en: {
        title: "Ricardo Oliveira is born",
        description:
          "He scored in the 2005 cup final and twice in Monaco to put us in the Champions League. In Monaco, among the yachts. We went for a coffee afterwards and it cost about the same as a left-back.",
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
          "Decía que nadie puede estar seguro de que mañana salga el sol. Era de Edimburgo. No es filosofía: es el parte del tiempo.",
      },
      en: {
        title: "David Hume is born in Edinburgh",
        description:
          "He said nobody can be certain that the sun will come out tomorrow. He was from Edinburgh. That is not philosophy. That is the weather forecast.",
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
          "Gol de Abde en la prórroga, 2-2 en Florencia y a la final. Llamé a mi padre. Descolgó. Estuvimos cuatro minutos los dos callados, respirando. La mejor conversación que hemos tenido.",
      },
      en: {
        title: "Betis reach a European final",
        description:
          "Abde scores in extra time, 2-2 in Florence, and we are in the final. I rang my dad. He picked up. We spent four minutes in silence, just breathing. The best conversation we have ever had.",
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
          "Escocés. Inventó un niño que no quiere crecer, vuela y se pelea con un señor que tiene un garfio. Se lo contó a su editor sin reírse. Eso es lo difícil.",
      },
      en: {
        title: "J. M. Barrie, creator of Peter Pan, is born",
        description:
          "A Scot. He invented a boy who won't grow up, can fly and fights with a man who has a hook. He explained all this to a theatre producer with a straight face. That is the hard part.",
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
          "Les habíamos ganado la Copa diecisiete días antes. Volvimos y les metimos tres. Es como cenar en casa de alguien, llevarte el jarrón y volver a por las flores.",
      },
      en: {
        title: "Valencia 0-3 Betis",
        description:
          "We had beaten them in the cup final seventeen days earlier. We went back and scored three. It's like going to someone's house for dinner, leaving with the vase and coming back for the flowers.",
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
          "Aberdeen 2-1 Real Madrid, lloviendo a cántaros, con Alex Ferguson en el banquillo. El Madrid preguntó si se aplazaba. Los de Aberdeen no entendieron la pregunta. ¿Aplazar por qué?",
      },
      en: {
        title: "Aberdeen beat Real Madrid",
        description:
          "Aberdeen 2-1 Real Madrid, in pouring rain, with Alex Ferguson in the dugout. You can imagine someone from Madrid asking if it would be called off. And someone from Aberdeen saying: called off for what?",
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
          "Pequeño, gallego y eléctrico. ¿Iba o venía? No se sabe. Le preguntabas y contestaba con otra pregunta. El central, fatal.",
      },
      en: {
        title: "Jonathan Pereira is born",
        description:
          "Small, electric and from Galicia, where people answer a question with another question. Was he coming or going? 'Why do you ask?' Terrible news for a centre-back.",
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
          "Penaltis, manos a manos y sustos: lo paraba todo. Un día le lanzaron las llaves del coche y las despejó a córner.",
      },
      en: {
        title: "Antonio Adán is born",
        description:
          "Penalties, one-on-ones, frights: he stopped the lot. Throw him the car keys and he would tip them round the post.",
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
          "El de Talking Heads. Salía a cantar con un traje cuatro tallas más grande. Mi madre me compró uno igual para la comunión. «Ya crecerás.» No crecí. Estaba en vanguardia y no lo sabía.",
      },
      en: {
        title: "David Byrne is born in Dumbarton",
        description:
          "The Talking Heads man. He used to sing in a suit four sizes too big. My mum bought me the same one for my first communion. 'You'll grow into it.' I didn't. I was avant-garde and nobody told me.",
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
          "Perdimos 3-1 y subimos. Hubo que explicárselo a mi abuela tres veces. A la tercera dijo: «O sea, que da igual». Y ahí estaba, resumido, un siglo de club.",
      },
      en: {
        title: "Promoted... by losing",
        description:
          "We lost 3-1 and went up. I had to explain it to my gran three times. The third time she said: 'So it doesn't matter, then.' And there it was: a century of Betis in one line.",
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
          "Corría la banda como el que se ha dejado el fuego encendido. Llegaba al fondo, se acordaba de que era vitrocerámica y volvía más tranquilo.",
      },
      en: {
        title: "Javi Chica is born",
        description:
          "He ran down the wing like a man who has left the hob on. He got to the end, remembered he had switched it off and jogged back much calmer.",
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
          "Cuatro veces campeón del mundo de snooker. Remontaba cuando el público ya se estaba poniendo el abrigo. En Escocia eso no significa nada: el abrigo no se lo quita nadie.",
      },
      en: {
        title: "John Higgins is born",
        description:
          "Four times world snooker champion. He made comebacks when the crowd already had their coats on. In Scotland that means nothing. Nobody ever takes them off.",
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
          "Dos goles en el Bernabéu a las doce de la mañana. A esa hora yo todavía estoy negociando con la persiana.",
      },
      en: {
        title: "Real Madrid 0-2 Betis",
        description:
          "Two goals at the Bernabéu at twelve noon on a Sunday. At that time I am still negotiating with the curtains.",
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
          "Aquel año marcaba en todas partes. En los entrenamientos, en el Camp Nou, en los entrenamientos de otros. Tiró una servilleta a la papelera desde la mesa de al lado y pidió el VAR.",
      },
      en: {
        title: "Juanmi is born",
        description:
          "One season he scored everywhere. In training, at the Camp Nou, in other people's training. Throw a napkin at a bin from the next table and somehow he got the final touch.",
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
  "05-22": [
    {
      year: 1859,
      category: "escocia",
      es: {
        title: "Nace Arthur Conan Doyle en Edimburgo",
        description:
          "De Edimburgo. Creó a un detective que, por el barro de tus zapatos, sabe dónde has estado. Mi madre también. Y sin violín.",
      },
      en: {
        title: "Arthur Conan Doyle is born in Edinburgh",
        description:
          "From Edinburgh. He created a detective who can tell where you've been by the mud on your shoes. So can my mother. And she doesn't need the violin.",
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
          "Cinco goles en Washington. Marcó hasta Bartra. Los americanos preguntaban cuándo era el descanso para los anuncios. Se les dijo que lo de Bartra era el anuncio.",
      },
      en: {
        title: "D.C. United 2-5 Betis",
        description:
          "Five goals in Washington. Even Bartra scored. The Americans asked when the advert break was. We told them Bartra was the advert.",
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
          "3-0 al Alcorcón, ascenso y título con dos jornadas de sobra. La Segunda fue como cuando te quedas a dormir en casa de un primo: muy bien todo, pero dónde está mi almohada.",
      },
      en: {
        title: "Second division champions, and back up",
        description:
          "3-0 against Alcorcón, promoted as champions with two games to spare. The second division was like staying at your cousin's: all very nice, but where is my pillow?",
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
          "El Celtic gana la Copa de Europa con once muchachos nacidos a un rato de Glasgow. Algunos dejaron la dentadura postiza en la gorra del portero, dentro de la portería. Once dentaduras no, pero casi. Y las recogieron todas. Creemos.",
      },
      en: {
        title: "The Lisbon Lions",
        description:
          "Celtic win the European Cup with eleven lads born a bus ride from Glasgow. Some left their false teeth in the goalkeeper's cap, in the back of the net. At full time everyone went to get their own back. We think it was their own.",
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
          "Llega un señor que ve ajedrez donde los demás ven fútbol. Un día el lateral se comió al alfil y hubo que parar el entrenamiento.",
      },
      en: {
        title: "Quique Setién takes over",
        description:
          "A man arrives who sees chess where others see football. Sixth place in his first season. By October the full-backs were moving diagonally and nobody dared touch the king.",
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
          "Simón Lecue debuta con España en pleno Mundial. El primer bético en la selección. En la maleta metió dos camisetas, un jabón y toda Sevilla diciéndole por la ventanilla que se abrigara.",
      },
      en: {
        title: "Our first international",
        description:
          "Simón Lecue makes his Spain debut at a World Cup, no less. The first Betis player in the national team. All of Seville leaned in through the train window to tell him to wear a vest.",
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
          "Entrenó a media España y pasó dos veces por el Betis. Cuñado de Kubala. En Navidad se sentaban a la mesa el que mejor jugaba y el que decía cómo tenía que haber jugado. Un cuñado, en resumen.",
      },
      en: {
        title: "Ferdinand Daučík is born",
        description:
          "He managed half the clubs in Spain, and Betis twice. He was also Kubala's brother-in-law. So at Christmas a genius had to sit next to a man explaining where he should have passed it. Like every family, but with qualifications.",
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
          "Logan Roy en Succession. De Dundee. Un actor capaz de decirte «buenos días» y que tú te pongas a buscar trabajo.",
      },
      en: {
        title: "Brian Cox is born in Dundee",
        description:
          "Logan Roy in Succession. From Dundee. An actor who can say 'good morning' and make you start looking for another job.",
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
          "Regateaba sonriendo. Eso es lo que más duele. Que te la quiten serio, bueno. Pero sonriendo, y encima dándote las gracias.",
      },
      en: {
        title: "Takashi Inui is born",
        description:
          "He dribbled past people with a smile. That is what hurts. If they take the ball off you looking serious, fine. But smiling?",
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
      year: 1723,
      category: "escocia",
      es: {
        title: "Nace Adam Smith en Kirkcaldy",
        description:
          "De Kirkcaldy, padre de la economía. Habló de una mano invisible que lo ordena todo. En mi casa también hay una. Se lleva el mando, los calcetines de uno en uno y la última croqueta.",
      },
      en: {
        title: "Adam Smith is born in Kirkcaldy",
        description:
          "From Kirkcaldy, father of economics. He wrote about an invisible hand that sorts everything out. There is one in my house too. It takes the remote, one sock from every pair and the last croqueta.",
      },
    },
    {
      year: 1982,
      category: "cumple",
      es: {
        title: "Nace Achille Emana",
        description:
          "Cuando arrancaba, lo sensato era apartarse. Un defensa se quedó en medio por orgullo y luego lo contaba muy bien, muy detallado, desde la fila catorce.",
      },
      en: {
        title: "Achille Emana is born",
        description:
          "When he set off, the sensible thing was to step aside. One defender stood his ground out of pride and gave a very detailed account of it later, from row fourteen.",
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
          "Se estrena la luz eléctrica en el estadio. Le dieron al interruptor, se iluminó todo y un señor de la grada dijo: «Anda, si éramos nosotros». Llevaba allí desde las seis.",
      },
      en: {
        title: "Let there be light",
        description:
          "Floodlights come to our stadium. They flicked the switch, everything lit up and a man in the stands said: 'Oh, it's you lot.' He had been there since six.",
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
          "Hizo unas sillas preciosas, altísimas, con el respaldo hasta el techo. Obras de arte. Te sientas, te duele todo y no puedes decir nada porque estás en un museo.",
      },
      en: {
        title: "Charles Rennie Mackintosh is born in Glasgow",
        description:
          "He made beautiful chairs, very tall, with backs up to the ceiling. Works of art. You sit down, everything hurts and you can't complain because you're in a museum.",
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
          "Lateral con motor de moto. Pasaba por la banda y a la media hora pasaba el sonido.",
      },
      en: {
        title: "Álex Moreno is born",
        description:
          "A full-back with a motorbike engine. He went past, and a wee while later the noise went past too.",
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
          "Campeón de Europa con España y, al poco, jugando en Segunda con el Betis. Se bajó del avión con la medalla y preguntó dónde se dejaba. «Ahí, con los abrigos.»",
      },
      en: {
        title: "Sergio García is born",
        description:
          "European champion with Spain and, soon after, playing in the second division with Betis. Picture him turning up with his medal, asking where to put it. 'Over there, with the coats.'",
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
          "Salió del Hearts siendo un crío y se fue a Bolonia. De desayunar gachas a desayunar en Bolonia. Su madre llamó para ver si comía bien. El chaval colgó llorando de risa.",
      },
      en: {
        title: "Aaron Hickey is born in Glasgow",
        description:
          "He left Hearts as a boy and moved to Bologna. From porridge to Bologna. His mum rang to ask if he was eating properly. We like to imagine the silence, and the chewing.",
      },
    },
  ],
  "06-11": [
    {
      year: 1978,
      category: "escocia",
      es: {
        title: "Golazo de Archie Gemmill vs Países Bajos",
        description:
          "Escocia 3-2 Países Bajos. Se fue de uno, de otro y de otro, y la picó por encima del portero. Tan bonito que en Trainspotting lo pusieron en medio de una escena que no podemos contar en horario infantil.",
      },
      en: {
        title: "Archie Gemmill's wonder goal against the Netherlands",
        description:
          "Scotland 3-2 the Netherlands. He went past one, two, three, and dinked it over the keeper. So beautiful that Trainspotting used it in the middle of a scene we can't describe before the watershed.",
      },
    },
    {
      year: 2005,
      category: "titulo",
      es: {
        title: "BETIS CAMPEÓN DE COPA",
        description:
          "Oliveira, empate de Aloisi y, en la prórroga, Dani. De la cantera. Campeones. Mi vecino bajó en pijama, abrazó una farola y le dijo «Dani». La farola, emocionada.",
      },
      en: {
        title: "BETIS WIN THE COPA DEL REY",
        description:
          "Oliveira, an equaliser from Aloisi and, in extra time, Dani. One of our own. Champions. My neighbour came down in his pyjamas, hugged a lamp post and called it Dani. The lamp post was very moved.",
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
          "Le llamaban «el Príncipe de Mónaco». Del casino a Heliópolis. Preguntó dónde aparcaba el yate y le señalaron el Guadalquivir. «Usted verá.»",
      },
      en: {
        title: "Victor Ikpeba is born",
        description:
          "They called him 'the Prince of Monaco'. From the casino to Seville. If he brought a yacht, there is a river. We never saw it, but we did leave a space.",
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
          "Este edimburgués juntó la electricidad, el magnetismo y la luz en cuatro ecuaciones. Me las explicaron una vez. Asentí mucho. Me pusieron un café por lo bien que asentía.",
      },
      en: {
        title: "James Clerk Maxwell is born in Edinburgh",
        description:
          "This Edinburgh man put electricity, magnetism and light into four equations. Someone once explained them to me. I nodded a lot. I nodded so well they asked me to give the talk next year.",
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
          "Miró unas piedras y dijo: «Esto es viejísimo». Y fundó la geología. Yo dije lo mismo al abrir el táper del fondo de la nevera y no me han dado ni las gracias.",
      },
      en: {
        title: "James Hutton is born in Edinburgh",
        description:
          "He looked at some rocks and said: 'This is extremely old.' And that was geology invented. I said the same thing about a tub at the back of the fridge and nobody has given me so much as a plaque.",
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
          "Ganó la Libertadores en Brasil y se vino al Betis. Trajo los goles, la sonrisa y un abrigo, por si acaso. El abrigo sigue en Sevilla, sin estrenar.",
      },
      en: {
        title: "Rafael Sóbis is born",
        description:
          "He won the Copa Libertadores in Brazil and came to Betis. He brought his talent, his smile and a coat, just in case. If anyone wants a coat, it has never been worn.",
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
          "Escocés y Robb Stark. En la tele fue a una boda y no llegó a los postres. Desde entonces, cuando ponen la música, miro dónde están las puertas.",
      },
      en: {
        title: "Richard Madden is born",
        description:
          "A Scot and Robb Stark. On the telly he went to a wedding and never made it to dessert. Ever since, when the band starts up, I check where the exits are.",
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
          "El Betis femenino sube a Primera. Mismo escudo, mismo himno y mismas uñas mordidas en la grada. Un señor preguntó a qué hora se empezaba a sufrir. «Ya, caballero. Siéntese.»",
      },
      en: {
        title: "The women's team go up",
        description:
          "The Betis women's team go up to the top division. Same crest, same anthem, same bitten nails in the stands. A man asked what time the suffering started. 'It already has, sir. Take a seat.'",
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
          "Primer equipo andaluz en una final de Copa. Se la llevó el Athletic. Tomamos nota en una servilleta, la guardamos cuarenta y seis años y en 1977 la sacamos: «Hola, venimos por esto».",
      },
      en: {
        title: "Our first cup final",
        description:
          "The first Andalusian team in a Spanish cup final. Athletic took it. We made a note on a napkin, kept it for forty-six years and in 1977 we got it out: 'Hello, we've come about this.'",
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
          "El falsete más famoso de los ochenta. Esa nota solo la alcanzan él y mi padre pisando descalzo una pieza de Lego.",
      },
      en: {
        title: "Jimmy Somerville is born in Glasgow",
        description:
          "The most famous falsetto of the eighties. Only two people can reach that note: him, and my dad stepping barefoot on a piece of Lego.",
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
          "Ella sola, con un pedal, hace la guitarra, la percusión y los coros. En casa quisimos probar. El pedal era el de la basura. Los coros, muy bien.",
      },
      en: {
        title: "KT Tunstall is born in Edinburgh",
        description:
          "All on her own, with a pedal, she does the guitar, the drums and the backing vocals. We tried it at home. The pedal was the one on the bin. The backing vocals were very good.",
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
          "Tanda de veinte penaltis. Al final tiraron los porteros. Esnaola metió el suyo y le paró el suyo a Iribar. Diez minutos más y tira el utillero, luego el autobusero y luego usted, señora.",
      },
      en: {
        title: "20 penalties for a cup",
        description:
          "A shoot-out of twenty penalties. By the end the goalkeepers were taking them. Esnaola scored his and saved Iribar's. Ten more minutes and it would have been the kit man, then the bus driver, then you, madam.",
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
          "De Costa Rica. Llegó diciendo «pura vida» y a los dos meses decía «vaya tela». El idioma del Betis se pega antes que el sol.",
      },
      en: {
        title: "Joel Campbell is born",
        description:
          "From Costa Rica, where they say 'pura vida' for everything. Two months at Betis and anyone learns the other phrase you need, which is mostly a sigh.",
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
          "147 goles, más que nadie en nuestra historia. Los noventa minutos no se le veía. Mirabas la tribuna, el banquillo, debajo del asiento. Y de pronto, gol. Y otra vez a esconderse.",
      },
      en: {
        title: "Rubén Castro is born",
        description:
          "147 goals, more than anyone in our history. For most of the match you couldn't find him. You checked the bench, the stand, under your seat. Then suddenly, goal. And back into hiding.",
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
          "Cientos de goles con el Barça y luego, entrenador del Betis. Le sacaron una silla, un botijo y le dijeron: «Usted siéntese, que esto va para largo».",
      },
      en: {
        title: "César Rodríguez is born",
        description:
          "Hundreds of goals for Barcelona and then, manager of Betis. They gave him a chair and a jug of water and said: 'Make yourself comfortable. This may take a while.'",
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
          "Hacían falta 1.175 millones de pesetas y se rompieron las huchas de media Sevilla. Alguno llevó el dinero en un calcetín. El cajero contó el dinero, contó el calcetín, y se llegó.",
      },
      en: {
        title: "The fans save the club",
        description:
          "The club needed 1,175 million pesetas and piggy banks were smashed all over Seville. You just know somebody brought theirs in a sock. They counted the money, they counted the sock, and we made it.",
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
          "Hizo Charlotte Square. Todo igual a la izquierda y a la derecha. Precioso. Yo viví cerca y entré tres veces en la casa del vecino. Muy buena gente. Tenían mejor sofá.",
      },
      en: {
        title: "Architect Robert Adam is born",
        description:
          "He designed Charlotte Square. Everything the same on the left and on the right. Beautiful. Come home after a wedding and you will walk into the wrong house. Lovely people. Better sofa.",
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
  "07-05": [
    {
      year: 1996,
      category: "escocia",
      es: {
        title: "Nace la oveja Dolly en Edimburgo",
        description:
          "En Edimburgo clonan una oveja. Van unos científicos al campo escocés, donde hay siete millones de ovejas iguales, y dicen: «Falta una».",
      },
      en: {
        title: "Dolly the sheep is born in Edinburgh",
        description:
          "In Edinburgh they clone a sheep. Some scientists look out at Scotland, where there are millions of sheep that all look the same, and say: 'We need one more.'",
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
          "El maestro Farfán, el de las marchas de Semana Santa, nos compone un pasodoble. En los ensayos se equivocaron de partitura y salió un paso por la calle con una alegría que todavía se comenta.",
      },
      en: {
        title: "A pasodoble for Betis",
        description:
          "Farfán, the great composer of Holy Week marches, writes us a pasodoble. One wrong sheet of music and there would have been a procession doing very cheerful turns on the corner.",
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
          "Setenta y siete años esperando a un campeón británico en Wimbledon, y fue uno de Dunblane. Al día siguiente todos los ingleses tenían un abuelo en Escocia. El lunes ya ninguno.",
      },
      en: {
        title: "Andy Murray wins Wimbledon",
        description:
          "Seventy-seven years waiting for a British man to win Wimbledon, and he came from Dunblane. When he wins he is British. When he loses he is Scottish. That day he was from everywhere, even Kent.",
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
          "Ingeniero de carrera y con la cara del que está revisando la instalación. Dos años después, campeón de Copa. Dicen que sonrió. Hay una foto, pero está movida.",
      },
      en: {
        title: "Pellegrini, the Engineer, arrives",
        description:
          "A qualified engineer with the face of a man inspecting your boiler. Two years later, cup winner. They say he smiled. There is a photo, but it's blurry.",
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
          "Campeón de Europa con el Ajax y firma por el Betis. La gente pensó que era una errata. En el quiosco un señor devolvió el periódico. «Este viene mal.» Volvió por la tarde, a por seis.",
      },
      en: {
        title: "Betis sign Finidi George",
        description:
          "A European champion with Ajax signs for Betis. People thought it was a misprint. A man took his newspaper back to the kiosk. 'This one's faulty.' He came back that afternoon for six more.",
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
          "Cantautora de Edimburgo. Desamor, guitarra y ventana con lluvia. La lluvia no es metáfora. Es la ventana.",
      },
      en: {
        title: "Nina Nesbitt is born in Edinburgh",
        description:
          "A singer-songwriter from Edinburgh. Heartbreak, guitar and rain on the window. The rain isn't a metaphor. It's just the window.",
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
          "Francés, de los que rascan y reparten. Luego se hizo entrenador. El día que cogió la pizarra también la rascó. Le salió una táctica buenísima.",
      },
      en: {
        title: "Didier Digard is born",
        description:
          "A Frenchman, one of those midfielders who scrap for everything. Then he became a manager. They gave him a whiteboard and he won it off the man who was holding it.",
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
          "Nació en Leicester y juega con Escocia. Le preguntaron si estaba seguro, le enseñaron una foto de noviembre y dijo que sí. Eso es querer a un país.",
      },
      en: {
        title: "Ché Adams is born",
        description:
          "Born in Leicester, plays for Scotland. He had seen the weather and said yes anyway. That is what I call loving a country.",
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
          "Copas de Europa a pares con el Madrid y luego, al Betis. Tenía la casa llena de trofeos y le faltaba lo principal: un disgusto a tiempo que luego se arregla.",
      },
      en: {
        title: "Enrique Mateos is born",
        description:
          "European Cups by the pair with Real Madrid, and then Betis. His house was full of trophies but something was missing: that feeling when you are winning in the 89th minute and have no idea.",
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
          "El Betis firma con el Ayuntamiento el alquiler del estadio de la Exposición. Diez años. En la letra pequeña ponía «sin ruidos a partir de las diez». Nos la leímos en 2005, a las cuatro de la mañana.",
      },
      en: {
        title: "Betis move to Heliópolis",
        description:
          "Betis sign a ten-year lease with the council for the Exhibition stadium. If the small print said 'no noise after ten', we finally read it in 2005, at four in the morning.",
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
          "Cuatro goles en Suiza, uno de Yassin, el hermano de Fekir. En julio todos somos titulares. Yo salí a comprar el pan y volví con dorsal.",
      },
      en: {
        title: "Winterthur 0-4 Betis",
        description:
          "Four goals in Switzerland, one by Yassin, Fekir's brother. In July everyone makes the team. I popped out for bread and came back with a squad number.",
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
          "Escocés, fundó los Rolling y lo quitaron de la foto por no dar la imagen. ¡La imagen! ¿Usted ha visto a los que se quedaron?",
      },
      en: {
        title: "Ian Stewart, the sixth Rolling Stone, is born",
        description:
          "A Scot who helped found the Rolling Stones and got dropped from the photos because he didn't have the look. The look! Have you seen the ones who stayed?",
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
          "Nobel de Química por congelar moléculas y mirarlas. Nació en Edimburgo. De pequeño salió a esperar el autobús y ahí le vino todo.",
      },
      en: {
        title: "Richard Henderson is born in Edinburgh",
        description:
          "He won the Nobel for freezing molecules and having a good look at them. Born in Edinburgh. One morning at a bus stop up here and the whole idea explains itself.",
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
          "Cinco goles en Salzburgo, la ciudad de Mozart. Aquel niño componía sinfonías con ocho años. A esa edad yo me comía la plastilina. La verde. Ya apuntaba.",
      },
      en: {
        title: "Salzburg 1-5 Betis",
        description:
          "Five goals in Salzburg, Mozart's home town. That boy was writing symphonies at eight. At eight I was eating modelling clay. The green one. The signs were there.",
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
          "El Puerto de Santa María. Le dieron la palmadita de recién nacido y, en vez de llorar, contó uno de un cura y un loro. La matrona tuvo que sentarse. 622 partidos en Primera y no ha parado.",
      },
      en: {
        title: "JOAQUÍN IS BORN",
        description:
          "Born in El Puerto de Santa María. They gave him the newborn's pat on the back and, instead of crying, he told the one about the priest and the parrot. The midwife had to sit down. 622 top-flight matches and he hasn't stopped since.",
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
          "Campeón del mundo con Francia y ficha por el Betis. Medio mundo preguntó por qué. En Heliópolis nadie entendió la pregunta. «¿Por qué qué?»",
      },
      en: {
        title: "Nabil Fekir signs for Betis",
        description:
          "A World Cup winner with France signs for Betis. Half the world asked why. Nobody at Betis understood the question. 'Why what?'",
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
          "Diez años de verdiblanco, una Copa y una Eurocopa. Había tantos Juanitos en España que hubo que ponerle «el central». En su casa lo llamaban igual: «Juanito, el central, a comer».",
      },
      en: {
        title: "Juanito, the centre-back, is born",
        description:
          "Ten years in green and white, a Spanish cup and a European Championship. There were so many Juanitos in Spanish football that ours was 'the centre-back one'. Presumably at home too: 'Juanito, the centre-back one, dinner!'",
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
          "Portero de Escocia, sin los dientes de delante. Los delanteros se plantaban solos ante él, él sonreía, y se les olvidaba a qué habían venido.",
      },
      en: {
        title: "Jim Leighton is born",
        description:
          "Scotland's goalkeeper, with no front teeth. Strikers found themselves one-on-one with him, he smiled, and they forgot what they had come for.",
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
          "Falta al borde del área y el portero ya iba andando a por el balón, para adelantar trabajo. Uno se llevó el periódico. Le dio tiempo a los crucigramas.",
      },
      en: {
        title: "Marcos Assunção is born",
        description:
          "A free kick on the edge of the box and the keeper was already walking to fetch the ball, to save time. One of them brought a crossword. He got as far as seven down.",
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
          "El Lobo Búlgaro. Barba, melena y unos disparos desde su casa. Un día le sacaron foto para el carné y la máquina pidió perdón.",
      },
      en: {
        title: "Trifon Ivanov is born",
        description:
          "They called him the Bulgarian Wolf. Beard, mane and shots from his own front door. He once used a photo booth and the machine apologised.",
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
          "Se volvió de Inglaterra por el Betis. Cambió Newcastle por Sevilla y al bajar del avión se quitó el abrigo, el jersey y ocho años de encima.",
      },
      en: {
        title: "Ayoze Pérez is born",
        description:
          "He came back from England for Betis. He swapped Newcastle for Seville, got off the plane and took off his coat, his jumper and about eight years.",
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
          "Amistoso en Inglaterra: ganamos 2-3. En Escocia pusieron la repetición. Y la repetición de la repetición. No son del Betis. Es otra cosa.",
      },
      en: {
        title: "Leeds United 2-3 Betis",
        description:
          "A friendly in England: we won 3-2. In Scotland people asked to see it again. And again. They're not Betis fans. It's something else.",
      },
    },
  ],
  "08-01": [
    {
      year: 2017,
      category: "anecdota",
      es: {
        title: "Empieza la pretemporada",
        description:
          "Vuelve la pretemporada y con ella la frase: «Este año sí». Se dice en agosto, de pie, con el dedo levantado. En septiembre se repite sentado. En noviembre, mirando al suelo. En agosto otra vez de pie.",
      },
      en: {
        title: "Pre-season begins",
        description:
          "Pre-season is back and with it the phrase: 'This is our year.' In August you say it standing up, finger in the air. In September, sitting down. In November, to your shoes. Next August, standing up again.",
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
          "El rey que prohibió el fútbol. En 1424, por ley, multa y todo. Escocia lo leyó con mucho respeto, dobló el papel, hizo una bola y se puso a jugar.",
      },
      en: {
        title: "James I of Scotland is born",
        description:
          "The king who banned football. In 1424, by law, with a fine and everything. Scotland read it with great respect, folded the paper, rolled it into a ball and started a match.",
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
          "Cuatro goles en pretemporada al Al-Ittihad. Los de Arabia Saudí venían de cuarenta y cinco grados. Se bajaron del autobús en agosto y uno preguntó: «¿Aquí no hay sombra?».",
      },
      en: {
        title: "Betis 4-1 Al-Ittihad",
        description:
          "Four pre-season goals against Al-Ittihad, from Saudi Arabia. Finally, a visiting team that didn't complain about the heat in August. They asked if we could turn it up.",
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
          "De Glasgow. Salió en Evasión o victoria con Pelé y Stallone, y le doblaron la voz porque no se le entendía. A Stallone no lo doblaron. A Stallone.",
      },
      en: {
        title: "John Wark is born in Glasgow",
        description:
          "From Glasgow. He was in Escape to Victory with Pelé and Stallone, and they dubbed his voice because nobody could understand him. They didn't dub Stallone. Stallone.",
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
          "Portero sevillano, nacido en agosto. Cuarenta grados y el tío con guantes. Su madre lo vio y dijo: «Este va para portero o para cirujano». Campeón de Copa en 2005.",
      },
      en: {
        title: "Toni Doblas is born",
        description:
          "A goalkeeper from Seville, born in August. Forty degrees and the boy wants gloves. Either a goalkeeper or a surgeon. Cup winner in 2005, so we got the right one.",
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
          "Tres goles a la Fiorentina en un amistoso. Cada agosto el Betis gana la Liga, la Copa, la Champions y un jamón. El jamón a veces es verdad.",
      },
      en: {
        title: "Betis 3-1 Fiorentina in a friendly",
        description:
          "Three goals against Fiorentina in a friendly. Every August, Betis win the league, the cup, the Champions League and a ham. Sometimes the ham is real.",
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
          "De Utrera. El Sevilla lo tuvo de pequeño y lo dejó marchar. Es como encontrar un billete de cincuenta y devolverlo por si era de alguien. Era nuestro. Gracias.",
      },
      en: {
        title: "Dani Ceballos is born",
        description:
          "From Utrera. Sevilla had him as a boy and let him go. It's like finding a fifty-euro note and handing it in, in case it belongs to someone. It was ours. Thank you.",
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
          "Escocesa y Cho Chang en Harry Potter. Un castillo, niebla, gente con capa y un tren de vapor. En Edimburgo preguntan qué parte era la inventada.",
      },
      en: {
        title: "Katie Leung is born",
        description:
          "A Scot and Cho Chang in Harry Potter. A castle, fog, people in cloaks and a steam train. In Edinburgh they still ask which part was made up.",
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
          "Edu marca en el último minuto contra el Mónaco. Dos años después, el mismo día, le ganamos al Milan. El 9 de agosto no quedes con un bético. Está ganando.",
      },
      en: {
        title: "Betis make their Champions League debut",
        description:
          "Edu scores against Monaco in the last minute. Two years later, on the same day, we beat Milan. Never arrange anything with a Betis fan on 9 August. We're busy winning.",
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
          "Escocés que toca la flauta a la pata coja en un grupo de rock. Nadie le dijo nunca que apoyara el otro pie. A estas alturas ya da cosa.",
      },
      en: {
        title: "Ian Anderson of Jethro Tull is born",
        description:
          "A Scot who plays the flute standing on one leg in a rock band. Nobody ever told him he could put the other one down. At this point it would be awkward to mention it.",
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
          "Metió el quinto del 3-5 y su penalti en la final de 2022. Corría tanto que en el vídeo de su boda sale dos veces.",
      },
      en: {
        title: "Cristian Tello is born",
        description:
          "He scored the fifth in the 5-3 and his penalty in the 2022 final. So quick that in team photos he is on both ends.",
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
          "Compramos el estadio por 14.036.550 pesetas. Las cincuenta del final son las que me gustan. Alguien, en aquella mesa, regateó hasta las cincuenta.",
      },
      en: {
        title: "Betis buy their home",
        description:
          "We bought our stadium for 14,036,550 pesetas. It's the fifty at the end that I love. Somebody at that table haggled all the way down to the fifty.",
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
          "Escocés, inventor de la televisión. Su primera estrella fue la cabeza de un muñeco de ventrílocuo. No pidió camerino, no se quejó del guion y no salió en ningún reality. Un profesional.",
      },
      en: {
        title: "John Logie Baird is born in Helensburgh",
        description:
          "A Scot who invented television. His first star was the head of a ventriloquist's dummy. It didn't ask for a dressing room, didn't complain about the script and never did a reality show. A professional.",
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
          "Llega el Panda: grande, tierno y con las uñas pintadas. Se le advirtió que en Sevilla no hay bambú. Dijo que con pescaíto iba bien.",
      },
      en: {
        title: "Borja Iglesias signs for Betis",
        description:
          "The Panda arrives: big, cuddly and with painted nails. We told him there is no bamboo in Seville. He said fried fish would be fine.",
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
          "Escribió novelas tan largas que en Edimburgo le hicieron un monumento de sesenta metros. No es por la fama. Es que hacía falta algo para sujetar la estantería.",
      },
      en: {
        title: "Walter Scott is born in Edinburgh",
        description:
          "He wrote novels so long that Edinburgh built him a sixty-metre monument. It isn't a tribute. It's a bookend.",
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
          "Lee el partido como el que lee el periódico: con calma y chasqueando la lengua. A la contra rival le llama «lo de siempre».",
      },
      en: {
        title: "Diego Llorente is born",
        description:
          "He reads the game like a man reading the newspaper: calmly, and tutting. When a counter-attack comes he turns the page and there it is.",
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
          "Alfonso XIII nos concede el título de Real. Desde aquel día somos majestad. Se nota poco: seguimos comiendo pipas y dejando las cáscaras en el suelo.",
      },
      en: {
        title: "Betis become Royal",
        description:
          "King Alfonso XIII grants us the title of Real, which means Royal. Since that day we are nobility. You would hardly notice: we still eat sunflower seeds and leave the shells on the floor.",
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
          "Goleador escocés. ¿Correr? Lo justo. Él se colocaba, y el balón, que es muy educado, iba. Yo hago lo mismo con los camareros y no funciona.",
      },
      en: {
        title: "Kris Boyd is born",
        description:
          "A Scottish goal machine. Running? Only what was necessary. He stood in the right place and the ball, being polite, came to him. I do the same with waiters and it doesn't work.",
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
          "Edimburgués, inventó el martillo de vapor: un aparato enorme que da golpes sin parar y no deja oír nada. Vive encima de mi casa. Empieza a las ocho.",
      },
      en: {
        title: "James Nasmyth is born in Edinburgh",
        description:
          "An Edinburgh man who invented the steam hammer: a huge machine that never stops banging. It lives in the flat above mine. It starts at eight.",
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
          "Dani marca dos en el Camp Nou y ganamos 1-2. La Supercopa se la quedaron ellos. Nosotros nos trajimos a Dani, que pesa más y no hay que limpiarle el polvo.",
      },
      en: {
        title: "Dani scores twice at the Camp Nou",
        description:
          "Dani scores twice at the Camp Nou and we win 2-1. They kept the Super Cup. We took Dani home, which is better, and you don't have to dust him.",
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
          "Escocés, iluminó su casa con gas antes que nadie. Los vecinos fueron a verlo. Dijeron que muy bonito, muy moderno, y que a ver si limpiaba, que ahora se veía todo.",
      },
      en: {
        title: "William Murdoch, the gaslight man, is born",
        description:
          "A Scot who lit his house with gas before anybody else. Imagine the neighbours: very nice, very modern, and look at the state of that skirting board.",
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
          "Chimy y Rodri ganan una previa que casi nadie vio. Nueve meses después estábamos en una final europea. Ahora todo el mundo la vio. Con pelos y señales. Había sitio para mil y éramos ochocientos mil.",
      },
      en: {
        title: "Kryvbas 0-2 Betis",
        description:
          "Chimy and Rodri win a qualifier that almost nobody watched. Nine months later we were in a European final. Now everyone says they watched it. In great detail. Some of them were there. Some of them scored.",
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
          "Dos de Oliveira y a la Champions, rodeados de yates. Un señor de Dos Hermanas se asomó al puerto, miró un barco de ochenta metros y dijo: «Y esto en invierno, ¿dónde lo meten?».",
      },
      en: {
        title: "Monaco 2-2 Betis: into the Champions League",
        description:
          "Two from Oliveira and into the Champions League, surrounded by yachts. Picture a man from Seville looking at an eighty-metre boat and asking: 'And where do they put that in the winter?'",
      },
    },
  ],
  "08-24": [
    {
      year: 1947,
      category: "escocia",
      es: {
        title: "Primer Festival de Edimburgo",
        description:
          "Empieza el Festival de Edimburgo. La ciudad entera se llena de gente vestida de cosas. Fui a comprar leche y me aplaudieron. Me vine arriba e hice un bis.",
      },
      en: {
        title: "The first Edinburgh Festival",
        description:
          "The Edinburgh Festival begins. The whole city fills up with people dressed as things. I went out for milk and got a round of applause. I did an encore.",
      },
    },
    {
      year: 1977,
      category: "cumple",
      es: {
        title: "Nace Denilson",
        description:
          "El fichaje más caro del mundo. Hacía una bicicleta, y otra, y otra. El lateral se sentó. Trajeron bocadillos. Cuando acabó, el del ayuntamiento le había puesto un carril.",
      },
      en: {
        title: "Denilson is born",
        description:
          "The most expensive player in the world. One stepover, then another, then another. The full-back sat down. Someone brought sandwiches. By the time he finished, the council had put in a cycle lane.",
      },
    },
  ],
  "08-25": [
    {
      year: 1930,
      category: "escocia",
      es: {
        title: "Nace Sean Connery en Edimburgo",
        description:
          "De Fountainbridge. Antes de James Bond fue lechero en Edimburgo. Imagínese abrir la puerta en bata y encontrarse eso con una botella de medio litro. Agitada, no batida.",
      },
      en: {
        title: "Sean Connery is born in Edinburgh",
        description:
          "From Fountainbridge. Before James Bond he was a milkman in Edinburgh. Imagine opening the door in your dressing gown and finding that with a pint in its hand. Shaken, not stirred.",
      },
    },
    {
      year: 2017,
      category: "fundacion",
      es: {
        title: "Se estrena el nuevo Gol Sur",
        description:
          "El Villamarín crece hasta los 60.721 asientos. Sesenta mil setecientos veintiuno. El uno es de mi tío, que fue a protestar hasta que se lo pusieron.",
      },
      en: {
        title: "The new south stand opens",
        description:
          "Our stadium grows to 60,721 seats. Sixty thousand, seven hundred and twenty-one. The one is my uncle's. He complained until they added it.",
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
          "De Edimburgo. Cantaba que solo es feliz cuando llueve. Con ese carácter y en esa ciudad, la mujer más feliz de Europa.",
      },
      en: {
        title: "Shirley Manson is born in Edinburgh",
        description:
          "From Edinburgh. She sang that she is only happy when it rains. With that attitude, in that city, she must be the happiest woman in Europe.",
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
          "Escocés y Pippin en El Señor de los Anillos. El hobbit que pregunta por el segundo desayuno. El fin del mundo encima y él preocupado por la tostada. Prioridades.",
      },
      en: {
        title: "Billy Boyd is born in Glasgow",
        description:
          "A Scot and Pippin in The Lord of the Rings. The hobbit who asks about second breakfast. The end of the world is coming and he's worried about the toast. Priorities.",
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
          "El hombre más caro del mundo se estrena en la Liga. Vitoria. 0-0. Es como alquilar un elefante para el cumpleaños del niño y que se pase la tarde sentado. Un elefante precioso, eso sí.",
      },
      en: {
        title: "Denilson makes his debut",
        description:
          "The most expensive man in the world makes his league debut. Vitoria. 0-0. It's like hiring an elephant for your son's birthday and it sits down all afternoon. A beautiful elephant, mind you.",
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
          "Central. Primero despejaba y luego preguntaba qué era. Una vez fue el balón. Las otras veces, disculpas.",
      },
      en: {
        title: "Liam Cooper is born",
        description:
          "A centre-back. He cleared it first and asked what it was afterwards. Usually it was the ball.",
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
          "Vuelve Joaquín y miles de béticos van al campo a recibirlo. Solo a verlo entrar. Entró. Aplausos. Hubo que pedirle que saliera y entrara otra vez, que los del fondo no lo habían visto bien.",
      },
      en: {
        title: "Joaquín comes home",
        description:
          "Joaquín is back and thousands of fans go to the stadium just to watch him walk in. He walked in. Applause. If it had been up to us he would have gone out and come in again for the people at the back.",
      },
    },
  ],
  "09-01": [
    {
      year: 2020,
      category: "fichaje",
      es: {
        title: "Cierre de mercado de fichajes",
        description:
          "Último día de mercado. El bético mira el móvil cada cuatro segundos. A las doce menos uno respira: no han vendido a nadie. A las doce y uno cae en que tampoco ha venido nadie.",
      },
      en: {
        title: "Transfer deadline day",
        description:
          "Transfer deadline day. A Betis fan checks the phone every four seconds. At one minute to midnight we breathe: nobody has been sold. At one minute past we realise nobody has arrived either.",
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
          "Sale del banquillo y gana el derbi de cabeza. De cabeza. Joaquín. El peinado se dio cuenta antes que él y se apartó.",
      },
      en: {
        title: "Joaquín wins the derby",
        description:
          "He comes off the bench and wins the derby with a header. A header. Joaquín. His hair saw it coming before he did and got out of the way.",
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
  "09-04": [
    {
      year: 1964,
      category: "escocia",
      es: {
        title: "Se inaugura el Forth Road Bridge",
        description:
          "Ya había un puente, precioso, y pusieron otro al lado. En 2017 pusieron un tercero. Tres puentes juntos. En Escocia no tiran nada: compran otro y ese se guarda por si vienen visitas.",
      },
      en: {
        title: "The Forth Road Bridge opens",
        description:
          "There was already a bridge, a beautiful one, and they put another beside it. In 2017 they added a third. Three bridges in a row. Scots don't throw anything away. They get a new one and keep the old one for visitors.",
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
          "De Glasgow. Cantó al año del gato. Casi siete minutos de canción y el gato no sale. Como buen gato.",
      },
      en: {
        title: "Al Stewart is born in Glasgow",
        description:
          "From Glasgow. He sang about the year of the cat. Nearly seven minutes of song and the cat never turns up. Which is exactly what a cat would do.",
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
          "Canterano. Con diecinueve años le empató al Barça en el 94. A los diecinueve yo empaté con una lavadora, y porque se fue la luz.",
      },
      en: {
        title: "Assane Diao is born",
        description:
          "One of our own. At nineteen he equalised against Barça in the 94th minute. At nineteen I managed a draw with a washing machine, and only because the power went off.",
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
          "Dos de Willian José en Helsinki. Un brasileño marcando en Finlandia. Lo celebró con los brazos abiertos y se los tuvieron que cerrar entre dos, del frío.",
      },
      en: {
        title: "HJK 0-2 Betis in Helsinki",
        description:
          "Two from Willian José in Helsinki. A Brazilian scoring in Finland. He celebrated in short sleeves, like people from Aberdeen in February.",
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
          "Miércoles, septiembre, Copa y Llagostera. Éramos los que éramos. Nos presentamos, compartimos una bolsa de pipas y quedamos en Navidad. Seguimos en contacto.",
      },
      en: {
        title: "Betis 2-0 Llagostera in the cup",
        description:
          "A Wednesday, September, the cup, and Llagostera. There weren't many of us. We introduced ourselves, shared a bag of sunflower seeds and agreed to meet at Christmas. We're still in touch.",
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
          "Gol de Rodri, que es chiquito. Los centrales miraron a los lados, arriba, y se encogieron de hombros. Estaba detrás, dando las gracias.",
      },
      en: {
        title: "Betis 1-0 Villarreal",
        description:
          "Rodri scores, and Rodri is tiny. The centre-backs looked left, looked right, looked up and shrugged. He was behind them, saying thank you.",
      },
    },
  ],
  "09-12": [
    {
      year: 1907,
      category: "fundacion",
      es: {
        title: "Se funda el Sevilla Balompié",
        description:
          "Unos estudiantes de Sevilla compran un balón y fundan un club. Fue el último día que alguno de ellos aprobó algo. Gracias, muchachos. Mereció la pena.",
      },
      en: {
        title: "Sevilla Balompié is founded",
        description:
          "Some students in Seville buy a ball and found a club. We suspect it was the last day any of them did any studying. Thank you, lads. It was worth it.",
      },
    },
    {
      year: 1885,
      category: "escocia",
      es: {
        title: "Arbroath 36-0 Bon Accord",
        description:
          "Treinta y seis a cero. El portero del Arbroath se aburrió tanto que, cuentan, pasó el partido bajo el paraguas de un espectador. Él también dejó la portería a cero. Que conste en acta.",
      },
      en: {
        title: "Arbroath 36-0 Bon Accord",
        description:
          "Thirty-six nil. The Arbroath goalkeeper had so little to do that, they say, he spent the match under a spectator's umbrella. It still counts as a clean sheet. Let the record show it.",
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
          "Rodri, Canales y tres puntos al final. En Granada con la caña te ponen tapa. Con la derrota, a ellos, no les pusieron nada. Un detalle feo.",
      },
      en: {
        title: "Granada 1-2 Betis",
        description:
          "Rodri, Canales and three points at the end. In Granada they give you a free tapa with every drink. That night they gave us two goals and a tapa. Marvellous city.",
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
          "2-0 al Milan y luego los eliminamos en San Siro. Un señor de Milán preguntó quiénes éramos. Se le dijo. Pidió que se lo escribieran. Lo tiene en la cartera.",
      },
      en: {
        title: "Betis 2-0 Milan",
        description:
          "2-0 against Milan, and then we knocked them out at the San Siro. You can imagine a man in Milan asking who on earth we were. We'd be happy to write it down for him.",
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
          "Cuarenta y un años y cincuenta y seis días, y marca en Europa. Yo a esa edad le di una patada a una piedra y me pusieron una bota ortopédica. A la piedra, nada.",
      },
      en: {
        title: "Joaquín scores at 41",
        description:
          "Forty-one years and fifty-six days old, and he scores in Europe. At that age I kicked a stone and ended up in a surgical boot. The stone was fine.",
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
          "Empezamos 0-2 y acabamos 4-3. Los de esta peña celebramos los siete. Con los del Betis, saltando. Con los del Celtic, por no quedar mal con los vecinos.",
      },
      en: {
        title: "Betis 4-3 Celtic",
        description:
          "We went 2-0 down and won 4-3. Our peña celebrated all seven. The Betis ones by jumping up and down. The Celtic ones out of politeness to the neighbours.",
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
          "Sanabria, de cabeza, en el 94. El Bernabéu se quedó tan callado que se oyó a un señor de la tercera fila desenvolver un caramelo. De menta.",
      },
      en: {
        title: "Real Madrid 0-1 Betis, in the 94th",
        description:
          "Sanabria, a header, in the 94th minute. The Bernabéu went so quiet you could hear a man in row three unwrapping a sweet. A mint.",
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
          "La letra de «Rule, Britannia!» la escribió un escocés. La canción más inglesa que hay. Es como si el himno del vecino lo hubiera escrito uno de Heliópolis. Que oiga, a lo mejor. Que lo miren.",
      },
      en: {
        title: "James Thomson, who wrote Rule, Britannia!, is born",
        description:
          "The words of 'Rule, Britannia!' were written by a Scot. The grandest tune the English have. He never mentioned it to them, we assume, just hummed along and smiled.",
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
          "Escocés, inventó cómo hacer carreteras lisas. Luego vino a Edimburgo un autobús, y otro, y otro, y ahora hay un bache en mi calle con nombre y código postal.",
      },
      en: {
        title: "John Loudon McAdam, the road builder, is born",
        description:
          "A Scot who worked out how to build smooth roads. There is a pothole in my street that disagrees. It has a name and its own postcode.",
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
          "Marcaba goles, comenta partidos y se ríe de todo con la boca abierta. Una vez comentó un 0-0 y hubo gente que lo grabó.",
      },
      en: {
        title: "Ally McCoist is born",
        description:
          "He scored goals, he commentates and he laughs at everything with his whole face. He can make a 0-0 sound like a wedding where the best man has lost his notes.",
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
          "Botas blancas. El balón bajaba del cielo, él ponía el pie y no sonaba nada. Nada. Como cuando llegas tarde a casa y sabes qué escalón cruje.",
      },
      en: {
        title: "Alfonso Pérez is born",
        description:
          "White boots. The ball dropped out of the sky, he put his foot out and there was no sound. None. Like coming home late when you know which stair creaks.",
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
          "De Edimburgo, del Hibs y autor de Trainspotting. Elige la vida. Elige un televisor enorme. Elige una peña con un televisor normalito y buena gente. Nosotros elegimos la peña.",
      },
      en: {
        title: "Irvine Welsh is born in Edinburgh",
        description:
          "From Edinburgh, a Hibs fan and the author of Trainspotting. Choose life. Choose a really big television. Choose a pub with a medium one and good company. We went for the last one.",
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
          "Cinco Mundiales con México. Cinco. Empezó yendo con mochila y acabó yendo con las gafas de cerca. Y, en medio, un penalti en nuestra final de Copa.",
      },
      en: {
        title: "Andrés Guardado is born",
        description:
          "Five World Cups with Mexico. Five. He went to the first one with a rucksack and the last one with reading glasses. And in between, a penalty in our cup final.",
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
          "Gol de Lo Celso, recién vuelto a casa. Cuando uno vuelve suele traer algo: unas pastas, un vino. Él trajo un uno a cero. Pasa, hijo, pasa.",
      },
      en: {
        title: "Betis 1-0 Espanyol",
        description:
          "Lo Celso scores, freshly back home. When you come back you usually bring something: biscuits, a bottle of wine. He brought a one-nil. Come in, son, come in.",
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
          "Campeón de Europa con el Celtic. Una madrugada se subió a una barca sin remos y acabó en mitad del mar, cantando, con la selección mirando desde la orilla. Días después le ganaron a Inglaterra. Era una pretemporada.",
      },
      en: {
        title: 'Jimmy Johnstone, "Jinky", is born',
        description:
          "European champion with Celtic. One night he got into a boat with no oars and drifted out to sea, singing, while the Scotland squad watched from the beach. Days later they beat England. That's what I call a training camp.",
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
          "La primera estrella de la tele fue un muñeco llamado Stooky Bill. Los focos daban tanto calor que se le agrietaba la cara. Siguió sonriendo. Hoy a eso lo llaman presentar las campanadas.",
      },
      en: {
        title: "The first TV star is a dummy",
        description:
          "Television's first star was a dummy called Stooky Bill. The lights were so hot that his face cracked. He kept smiling. These days we call that breakfast television.",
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
          "Médico de Edimburgo. Demostró en un barco que los marineros mejoraban con naranjas y limones. En Sevilla las naranjas están en la calle y nadie las toca. Son para los barcos, dicen.",
      },
      en: {
        title: "James Lind is born in Edinburgh",
        description:
          "An Edinburgh doctor who proved, on a ship, that sailors got better if you gave them oranges and lemons. Two of your five a day, 1747. Seville has been leaving oranges out in the street ever since, just in case.",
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
          "Le llamaban «el Loco». Zurdo, peruano y con un cañonazo. Una falta suya se fue alta en Heliópolis y un señor de Coria la devolvió por correo.",
      },
      en: {
        title: "Juan Manuel Vargas is born",
        description:
          "They called him 'the Madman'. Left-footed, Peruvian and with a shot like a cannon. When one went over the bar, you didn't send a ball boy. You sent a postcard.",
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
          "1-2 en Roma, en el 88, contra Mourinho. Le preguntaron en la rueda de prensa y habló doce minutos sin decir que habíamos ganado. Se nos quedó en la mirada.",
      },
      en: {
        title: "Roma 1-2 Betis",
        description:
          "2-1 in Rome, in the 88th minute, against Mourinho. All roads lead to Rome. That night, ours led out again, very slowly, with the windows down and the horn going.",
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
          "El vecino estrena campo y nos invita. Fuimos arreglados, llevamos una planta y ganamos 1-2. La planta era de plástico.",
      },
      en: {
        title: "Spoiling the housewarming",
        description:
          "Our neighbours open their new ground and invite us. We dressed up, took a pot plant and won 2-1. The plant was plastic.",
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
          "Uno de los primeros derbis. 4-3 para ellos. Mi bisabuelo decía que el cuarto fue fuera de juego. No estuvo. Ni le gustaba el fútbol. Pero lo decía.",
      },
      en: {
        title: "One of the very first derbies",
        description:
          "One of the first derbies. 4-3 to them. My great-grandfather always said the fourth was offside. He wasn't there. He didn't even like football. But he said it.",
      },
    },
  ],
  "10-09": [
    {
      year: 2004,
      category: "escocia",
      es: {
        title: "Se inaugura el Parlamento escocés en Holyrood",
        description:
          "Lo diseñó Enric Miralles, un catalán, tres años tarde y diez veces más caro. Los escoceses, que miran el recibo del pan, lo pagaron. Todavía se oye el suspiro si hay poco viento.",
      },
      en: {
        title: "The Scottish Parliament building opens at Holyrood",
        description:
          "Designed by Enric Miralles, a Catalan, and it came in three years late and about ten times over budget. In Scotland. You can still hear the sigh on a calm day.",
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
          "Coescribió «Do They Know It's Christmas?». Cada noviembre, en el supermercado, entre los polvorones y los calcetines gordos, ahí está Midge Ure. Trabajando.",
      },
      en: {
        title: "Midge Ure is born",
        description:
          "He co-wrote 'Do They Know It's Christmas?'. Every November, in the supermarket, somewhere between the mince pies and the thermal socks, there is Midge Ure. Working.",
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
          "Nace la Puerta de la Carne, la peña más antigua del fútbol español. Empezaron unos cuantos alrededor de una mesa. Casi un siglo después, seguimos igual, pero la mesa cojea.",
      },
      en: {
        title: "The oldest peña is born",
        description:
          "The Puerta de la Carne is born, the oldest supporters' club in Spanish football. It began with a few friends round a table. Almost a century later we're doing the same thing, and the table wobbles.",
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
  "10-15": [
    {
      year: 2002,
      category: "gol",
      es: {
        title: "Denilson dribla a medio equipo rival",
        description:
          "Denilson empieza a regatear. Se va de cinco. Del quinto se vuelve a ir porque le había gustado. A la salida había uno en el aparcamiento que todavía estaba buscándolo.",
      },
      en: {
        title: "Denilson dribbles past half the other team",
        description:
          "Denilson starts dribbling. He goes past five. He goes past the fifth one again because he enjoyed it. There was a defender in the car park later, still looking for him.",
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
          "El estadio vuelve a llamarse Benito Villamarín. En realidad nadie había dejado de llamarlo así. Fue como cuando te cambian el nombre de la calle: que sí, muy bonito, pero yo vivo donde vivía.",
      },
      en: {
        title: "The Villamarín gets its name back",
        description:
          "Our stadium is called Benito Villamarín again. Nobody had ever stopped calling it that. It's like when the council renames your street: very nice, but I live where I live.",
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
          "Protege el balón con el trasero. Es su técnica. Un central estuvo toda la tarde detrás y solo puede describir el pantalón.",
      },
      en: {
        title: "John McGinn is born in Glasgow",
        description:
          "He shields the ball with his backside. That is his technique. Defenders spend ninety minutes behind him and can only describe the shorts.",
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
          "Ganamos 1-2 en Pamplona. Allí corren delante de los toros por gusto, a las ocho de la mañana. Nosotros vamos detrás del Betis. No sé quién está peor.",
      },
      en: {
        title: "Osasuna 1-2 Betis",
        description:
          "We won 2-1 in Pamplona. People there run in front of bulls for fun, at eight in the morning. We run after Betis. I couldn't tell you who has the bigger problem.",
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
          "Uno de Sanabria y otro de Alexis, en propia puerta. En Heliópolis es costumbre: el que nos marca un gol a favor, sea de donde sea, cena.",
      },
      en: {
        title: "Betis 2-0 Alavés",
        description:
          "One from Sanabria and an own goal from Alexis. We have a custom: whoever scores for us, wherever he plays, gets his dinner.",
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
          "El tipo de central al que le dejas las llaves, el perro y las plantas. Vuelves a los quince días y el perro sabe dar la pata y ha salido una orquídea.",
      },
      en: {
        title: "Aïssa Mandi is born",
        description:
          "The kind of centre-back you leave your keys, your dog and your plants with. You come back after two weeks, the dog can shake hands and there is an orchid.",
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
          "Lo teníamos ganado y lo complicamos. 3-2. Es la marca de la casa. Nos dan un puzle hecho y lo tiramos al suelo para ver si nos acordamos.",
      },
      en: {
        title: "Betis 3-2 Rayo, the hard way",
        description:
          "We had it won and made it difficult. 3-2. It's our trademark. Give us a finished jigsaw and we drop it on the floor to see if we remember how it went.",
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
          "1-2 en San Siro, tocando y tocando. Los béticos de la grada se miraban: «¿Esto lo estamos haciendo nosotros?». Uno pidió que lo pellizcaran. Le pellizcaron cuatro mil.",
      },
      en: {
        title: "Milan 1-2 Betis at the San Siro",
        description:
          "2-1 at the San Siro, pass after pass after pass. The Betis fans in the stand looked at each other: 'Is that us doing that?' One asked to be pinched. Thousands volunteered.",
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
          "Croata, zurdo y a toda pastilla. El viento de su carrera le secaba la ropa a una señora de Heliópolis. Cuando lo vendieron, ella escribió al club.",
      },
      en: {
        title: "Robert Jarni is born",
        description:
          "A Croatian left-footer at full speed. He went past so fast that he dried the washing. When he was sold, we lost a full-back and a tumble dryer.",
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
          "«El Flaco.» Pesaba lo que un abrigo mojado y jugaba como los ángeles. Media España le recuerda un gol que no entró. Aquí nos acordamos de todos los demás, que fueron más y mejores.",
      },
      en: {
        title: "Julio Cardeñosa is born",
        description:
          "They called him 'the Thin One'. He weighed about as much as a wet coat and played like an angel. Spain remembers one shot that didn't go in. We remember all the ones that did.",
      },
    },
  ],
  "10-28": [
    {
      year: 2011,
      category: "gol",
      es: {
        title: "Beñat Etxebarría marca de falta directa",
        description:
          "Beñat pone el balón, da tres pasos atrás y mira la escuadra como quien mira un piso que le gusta. El balón entró a vivir.",
      },
      en: {
        title: "Beñat Etxebarría scores a direct free kick",
        description:
          "Beñat puts the ball down, takes three steps back and looks at the top corner the way you look at a flat you like. The ball moved in.",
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
          "Se escribía Nađ, con una rayita en la d. En la imprenta de Sevilla pensaron que era una mancha y estuvieron una semana limpiando la máquina.",
      },
      en: {
        title: "Albert Nađ is born",
        description:
          "It was spelled Nađ, with a wee line through the d. You can picture the printer in Seville deciding it was a smudge and spending a week cleaning the machine.",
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
          "Ganamos 0-2 en San Sebastián la víspera de Halloween. Llamamos a la puerta, dijimos «truco o trato» y nos dieron los tres puntos y un caramelo de anís.",
      },
      en: {
        title: "Real Sociedad 0-2 Betis",
        description:
          "We won 2-0 in San Sebastián on the night before Halloween. We knocked, said 'trick or treat', and they gave us three points and a toffee.",
      },
    },
  ],
  "10-31": [
    {
      year: 0,
      category: "escocia",
      es: {
        title: "Samhain: Halloween nació en Escocia",
        description:
          "Antes de las calabazas, los niños escoceses vaciaban un nabo y le ponían una vela. Un nabo. ¿Usted ha intentado vaciar un nabo? Eso sí que da miedo.",
      },
      en: {
        title: "Samhain: Halloween was born in Scotland",
        description:
          "Before pumpkins, Scottish children hollowed out a turnip and put a candle in it. A turnip. Have you ever tried to hollow out a turnip? Now that is scary.",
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
          "Dani, 1-0 y el Chelsea de Mourinho de vuelta a Londres. Una plantilla de cientos de millones contra un chaval de la cantera. En la caja del Chelsea se puso a llover.",
      },
      en: {
        title: "BETIS 1-0 CHELSEA",
        description:
          "Dani, 1-0, and Mourinho's Chelsea on their way back to London. A squad worth hundreds of millions against a lad from Seville. The lad knew the pitch.",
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
          "Actor escocés, el Madre Superiora de Trainspotting y premiado en Venecia como director. Tiene una mirada que, si le debes diez euros, se los das. Y si no se los debes, también.",
      },
      en: {
        title: "Actor Peter Mullan is born",
        description:
          "A Scottish actor, Mother Superior in Trainspotting and a prize-winner at Venice as a director. He has a look that, if you owe him ten pounds, makes you pay up. And if you don't owe him, you pay anyway.",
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
          "Ganó Eurovisión en 1969, en Madrid, empatada con otros tres países. Nadie había pensado qué hacer si había empate. Cuatro ganadoras, y a repartir. Como una cuenta de bar.",
      },
      en: {
        title: "Lulu is born in Glasgow",
        description:
          "She won Eurovision in 1969, in Madrid, tied with three other countries. Nobody had thought about what to do in a tie. Four winners. They split it like a bar bill.",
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
          "Falló tres penaltis en un partido. Tres. Y pidió el tercero. Eso no es un delantero, es un señor probando la misma llave en la cerradura. En el Betis lo entendimos enseguida.",
      },
      en: {
        title: "Martín Palermo is born",
        description:
          "He missed three penalties in one match. Three. And he asked for the third one. That isn't a striker, that is a man trying the same key in the lock again. We understood him straight away.",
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
          "Portero con trenzas y luego productor de música. En las salidas por alto llegaban primero las trenzas. El balón se paraba a mirarlas y ahí lo cogía.",
      },
      en: {
        title: "José Manuel Pinto is born",
        description:
          "A goalkeeper with braids who became a music producer. When he came for a cross, the braids got there first. The ball slowed down to look at them, and he had it.",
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
          "3-4 en el Camp Nou. Marcamos cuatro. Miré el marcador, miré el gin-tonic, volví a mirar el marcador. El gin-tonic no tenía nada que ver.",
      },
      en: {
        title: "Barcelona 3-4 Betis",
        description:
          "4-3 at the Camp Nou. We scored four. I looked at the scoreboard, looked at my gin and tonic and looked at the scoreboard again. The gin and tonic had nothing to do with it.",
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
          "De Edimburgo. Escribió la historia de un caballero educadísimo que se toma algo y se convierte en una bestia. Investigación de campo: cualquier viernes en la Cowgate.",
      },
      en: {
        title: "Robert Louis Stevenson is born in Edinburgh",
        description:
          "From Edinburgh. He wrote about a very polite gentleman who has a drink and turns into a beast. His research: any Friday night on the Cowgate.",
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
          "Hay una foto en la que agarra a otro jugador por la camiseta con una sola mano. La foto está en un pub. Desde que la colgaron nadie se ha ido sin pagar.",
      },
      en: {
        title: "Dave Mackay is born in Edinburgh",
        description:
          "There is a photo of him lifting another player by the shirt with one hand. Hang it in a pub and nobody ever leaves without paying.",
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
          "Entrenó al Betis en 2016. Un ratito. Le dio tiempo a deshacer media maleta, la de los calcetines. La otra media ya para qué.",
      },
      en: {
        title: "Gus Poyet is born",
        description:
          "He managed Betis in 2016. For a wee while. He had time to unpack half the suitcase, the half with the socks. No point starting on the shirts.",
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
          "Escocia 4-2 Dinamarca y al Mundial, veintiocho años después. En mi escalera hay un vecino que en diez años no me había dicho ni hola. Me abrazó. Al día siguiente, otra vez nada. Pero yo lo sé y él lo sabe.",
      },
      en: {
        title: "Scotland reach the World Cup after 28 years",
        description:
          "Scotland 4-2 Denmark and off to the World Cup after twenty-eight years. A neighbour on my stair hadn't said hello to me in ten years. He hugged me. The next day, nothing again. But I know, and he knows.",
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
          "Central de Dumfries. Un armario empotrado con piernas. Un delantero intentó regatearlo y acabó dentro, entre dos abrigos.",
      },
      en: {
        title: "Grant Hanley is born in Dumfries",
        description:
          "A centre-back from Dumfries. A fitted wardrobe with legs. Strikers don't go round him. They open him, look for a coat and give up.",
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
          "0-3 en Elche, al lado del palmeral. Entre gol y gol daba tiempo a un dátil. Tres dátiles. Buena merienda.",
      },
      en: {
        title: "Elche 0-3 Betis",
        description:
          "3-0 in Elche, next to the biggest palm grove in Europe. There was time for a date between goals. Three dates. A good afternoon snack.",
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
          "Pestañeabas y ya estaba en la otra banda. En la foto del equipo hay un hueco y, dos fotos después, él, saludando.",
      },
      en: {
        title: "Matías Nahuel is born",
        description:
          "Blink and he was already on the other wing. You didn't watch him play. You watched where he had been.",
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
          "Alto, tranquilo y campeón de Copa. Remataba como el que cierra un armario de la cocina: con dos dedos y pensando en otra cosa.",
      },
      en: {
        title: "Willian José is born",
        description:
          "Tall, calm and a cup winner. He finished the way you close a kitchen cupboard: with two fingers and thinking about something else.",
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
          "El mejor cómico de Escocia, antes soldador en los astilleros. Dijo que no existe el mal tiempo, solo la ropa equivocada. Lo dijo con unas botas con forma de plátano. Ropa correcta.",
      },
      en: {
        title: "Billy Connolly is born in Glasgow",
        description:
          "Scotland's greatest comedian, once a welder in the shipyards. He said there is no bad weather, only the wrong clothes. He used to go on stage in boots shaped like bananas. The right clothes.",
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
          "De Dunfermline. Se hizo riquísimo y pagó más de 2.500 bibliotecas. Un escocés pagando. Dos mil quinientas veces. Hay sabios que todavía lo estudian, en una de ellas.",
      },
      en: {
        title: "Andrew Carnegie is born in Dunfermline",
        description:
          "From Dunfermline. He got extremely rich and paid for more than 2,500 libraries. A Scotsman, paying. Two and a half thousand times. Scholars are still studying it, in one of the libraries.",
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
          "Portero danés en Sevilla. En el aeropuerto le abrieron la maleta en pleno agosto: guantes, guantes y más guantes. «¿Usted a dónde cree que viene?»",
      },
      en: {
        title: "Stephan Andersen is born",
        description:
          "A Danish goalkeeper in Seville. Imagine customs opening his bag in August: gloves, gloves and more gloves. 'Where exactly do you think you're going, sir?'",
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
          "Le gustaba el fútbol bonito. Le ponías delante un 1-0 feo y lo devolvía a la cocina. Él quería el 4-3, con su guarnición y su susto.",
      },
      en: {
        title: "Víctor Fernández is born",
        description:
          "He liked beautiful football. Serve him an ugly 1-0 and he would send it back to the kitchen. He wanted the 4-3, with all the trimmings.",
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
          "Primeros de un grupo con el Milan dentro. Hice una foto de la tabla y se la enseñé al del banco. No me dieron la hipoteca, pero me invitó a un café.",
      },
      en: {
        title: "Betis 1-0 Olympiacos",
        description:
          "Top of a group with Milan in it. I took a photo of the table and showed it to the man at the bank. I didn't get the mortgage, but he bought me a coffee.",
      },
    },
  ],
  "11-30": [
    {
      year: 1872,
      category: "escocia",
      es: {
        title: "St Andrew's Day y el primer partido internacional de fútbol",
        description:
          "Escocia e Inglaterra juegan en Glasgow el primer partido internacional de la historia. 0-0. Ciento y pico años de fútbol por delante y empezaron con un 0-0. Hay que tener confianza en el producto.",
      },
      en: {
        title: "St Andrew's Day and the first football international",
        description:
          "Scotland and England play the first international in history, in Glasgow, on St Andrew's Day. It finished 0-0. A century and a half of football ahead of them and they opened with 0-0. You have to admire the confidence.",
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
          "Goleador húngaro y entrenador nuestro en los setenta. Nadie sabía escribir su nombre, así que en la pizarra ponía «el míster». Él tampoco sabía escribir los nuestros. Funcionó.",
      },
      en: {
        title: "Ferenc Szusza is born",
        description:
          "A Hungarian goalscorer who managed us in the seventies. Szusza. One vowel fewer and you could have used it as a Wi-Fi password. The players just called him boss.",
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
          "Médico de Edimburgo. Te miraba las manos y sabía tu oficio, tu pueblo y cómo habías venido. Conan Doyle lo copió. A mí me mira el camarero y ya sabe el resultado.",
      },
      en: {
        title: "Joseph Bell, the real Sherlock, is born",
        description:
          "An Edinburgh doctor. He looked at your hands and knew your job, your home town and how you had got there. Conan Doyle copied him. My barman looks at my face and knows the score.",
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
          "Edimburgo, nevando, y unos béticos deciden montar una peña. Para calentarse, sobre todo. Hoy es nuestro cumpleaños. Pásate por el Polwarth: ponemos la tele, y el frío ya viene puesto.",
      },
      en: {
        title: "OUR PEÑA IS BORN",
        description:
          "Edinburgh, snow, and a few Betis fans decide to start a peña. Mostly to keep warm. Today is our birthday. Come to the Polwarth: we bring the football, Scotland brings the weather.",
      },
    },
    {
      year: 2021,
      category: "gol",
      es: {
        title: "Barcelona 0-1 Betis",
        description:
          "Juanmi, en el 79, en el Camp Nou, el día del cumpleaños de la peña. No le habíamos dicho nada. Se enteró él solo. Eso es un caballero.",
      },
      en: {
        title: "Barcelona 0-1 Betis",
        description:
          "Juanmi, in the 79th minute, at the Camp Nou, on our peña's birthday. We hadn't told him. He found out by himself. A gentleman.",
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
          "Cumple los años en puertas del puente de diciembre. Nadie ha estado nunca en su cumpleaños. Le mandan fotos desde la playa. Felicidades, Foued.",
      },
      en: {
        title: "Foued Kadir is born",
        description:
          "In Spain his birthday falls right before a long bank holiday. We suspect nobody has ever been in town for it. Happy birthday, Foued. We're here. It's Edinburgh, we have nowhere to go.",
      },
    },
  ],
  "12-06": [
    {
      year: 1768,
      category: "escocia",
      es: {
        title: "Primera edición de la Encyclopaedia Britannica en Edimburgo",
        description:
          "En Edimburgo sacan la Enciclopedia Británica. Tres tomos con todo el saber humano. En el artículo «mujer» ponía: «la hembra del hombre». Fin. Se fueron a comer.",
      },
      en: {
        title: "First edition of the Encyclopaedia Britannica in Edinburgh",
        description:
          "The Encyclopaedia Britannica comes out in Edinburgh. Three volumes with all human knowledge. The entry for 'woman' said: 'the female of man'. That was it. Then, presumably, they went to lunch.",
      },
    },
    {
      year: 1914,
      category: "fundacion",
      es: {
        title: "Balompié y Betis dicen «sí, quiero»",
        description:
          "El Balompié se casa con el Betis. Se juntaron los muebles, los jugadores y las deudas. Más de un siglo después seguimos juntos. Por el escudo, dicen algunos. No. Es amor.",
      },
      en: {
        title: 'Balompié and Betis say "I do"',
        description:
          "Balompié marries Betis. They put together the furniture, the players and the bills. More than a century later we're still a couple. Some say we stay together for the crest. No. It's love.",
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
          "Assane, en el 94, contra el Barça. Me abracé a un señor. Al soltarnos vimos que era un perchero. Nos volvimos a abrazar.",
      },
      en: {
        title: "Betis 2-2 Barcelona, in the 94th",
        description:
          "Assane, in the 94th minute, against Barça. I hugged the man next to me. When I let go I saw it was a coat stand. I hugged it again.",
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
          "Tres goles en veinte minutos, con 38 años. El primer hat-trick de su vida. Se llevó el balón a casa y su mujer le dijo que otro no, que ya había muchos.",
      },
      en: {
        title: "Joaquín, a hat-trick at 38",
        description:
          "Three goals in twenty minutes, aged 38. The first hat-trick of his life. He got to keep the ball. After twenty years in football, we imagine there was already nowhere to put it.",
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
          "Le ganamos 1-0 al Manchester United en un amistoso. No vale para nada. Está enmarcado encima de la chimenea. No tenemos chimenea. La hicimos para eso.",
      },
      en: {
        title: "Betis 1-0 Manchester United",
        description:
          "We beat Manchester United 1-0 in a friendly. It means nothing. It is framed above the fireplace. We didn't have a fireplace. We built one.",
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
          "Escocés, metió unos espejos en un tubo e inventó el caleidoscopio. Toda Europa mirando por un tubo. Hoy el tubo es plano, se carga por la noche y te pregunta si aceptas las cookies.",
      },
      en: {
        title: "David Brewster, inventor of the kaleidoscope, is born",
        description:
          "A Scot who put some mirrors in a tube and invented the kaleidoscope. All of Europe staring into a tube. Today the tube is flat, you charge it at night and it asks you to accept cookies.",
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
          "4-0 a la Real y, en el descanso, miles de peluches volando al césped para los niños. Un oso cayó de pie en el área pequeña. Estaba habilitado.",
      },
      en: {
        title: "It rains teddy bears at the Villamarín",
        description:
          "4-0 against Real Sociedad and, at half-time, thousands of cuddly toys fly onto the pitch, for children who need them. One bear landed on its feet in the six-yard box. It was onside.",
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
          "Portero que jugaba con los pies. Un domingo se salió del área regateando y a la altura del centro del campo se acordó de que era el portero.",
      },
      en: {
        title: "Pau López is born",
        description:
          "A goalkeeper who was good with his feet. The kind who leaves his box with the ball, beats a man, and somewhere near the halfway line remembers what his job is.",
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
          "Nació en Río, jugó con Turquía y vino al Betis. Sabe discutirle una falta al árbitro en tres idiomas y con seis manos.",
      },
      en: {
        title: "Mehmet Aurélio is born",
        description:
          "Born in Rio, capped by Turkey, signed by Betis. That is three countries where nobody talks with their hands in their pockets. Referees must have felt they were being conducted.",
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
          "Lo Celso, Tello y uno en propia puerta. Tres puntos para el belén. Los pusimos entre el buey y la mula. El buey, al ver el resultado, se hizo del Betis. La mula ya lo era.",
      },
      en: {
        title: "Espanyol 1-3 Betis",
        description:
          "Lo Celso, Tello and an own goal. Three points for the nativity scene. We put them between the ox and the donkey. The ox saw the score and became a Betis fan. The donkey already was.",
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
          "Encara, amaga, para, vuelve a amagar. El lateral se tira al suelo por si acaso. Abde todavía no ha hecho nada.",
      },
      en: {
        title: "Abde is born",
        description:
          "He runs at you, feints, stops and feints again. The full-back throws himself to the ground, just in case. Abde hasn't done anything yet.",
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
          "Argentina gana el Mundial con Guido Rodríguez y Germán Pezzella, los dos del Betis. Cuarenta y tantos millones de argentinos celebrándolo. Bueno, y los de Heliópolis, que técnicamente también lo ganamos. Hemos hecho las cuentas. Sale.",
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
          "Portugués, jugó en medio mundo y también aquí. Tiene tantas mudanzas que las cajas ya se cierran solas cuando lo ven entrar.",
      },
      en: {
        title: "Miguel Lopes is born",
        description:
          "Portuguese, he played all over the place, and also for us. He has moved house so often that the boxes pack themselves when he walks in.",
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
          "Químico de Glasgow. Descubrió la ley de cómo se escapan los gases. Pasó mucho tiempo en ascensores, suponemos.",
      },
      en: {
        title: "Thomas Graham is born in Glasgow",
        description:
          "A chemist from Glasgow. He discovered the law of how gases escape. We assume he spent a lot of time in lifts.",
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
          "Marcan Ceballos y Jorge Molina. Uno empezaba y el otro no pensaba acabar nunca. Entre los dos sumaban medio siglo. El balón preguntaba a cuál había que tratar de usted.",
      },
      en: {
        title: "Betis 2-0 Racing Santander",
        description:
          "Ceballos and Jorge Molina score. One was just starting and the other had no intention of ever stopping. Between them they added up to half a century. The ball didn't know which one to call sir.",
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
          "La Casa Real da el visto bueno y ya somos Real Betis Balompié. Tres palabras. Para animar es larguísimo, así que se quedó en «Beeetis». Con tres es. Una por palabra.",
      },
      en: {
        title: "Real Betis Balompié gets its name",
        description:
          "The Royal Household gives its approval and we are officially Real Betis Balompié. Three words. Far too long to shout, so it became 'Beeetis'. With three e's. One for each word.",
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
          "Cuatro estudiantes escoceses se cuelan en Westminster la madrugada de Navidad y se llevan una piedra de ciento cincuenta kilos. Se les rompe por la mitad. «¿Tú la tenías cogida?» «Yo pensaba que la tenías tú.»",
      },
      en: {
        title: "Four students take the Stone of Destiny",
        description:
          "Four Scottish students sneak into Westminster in the early hours of Christmas Day and walk off with a stone weighing a hundred and fifty kilos. It breaks in two. 'Did you have hold of it?' 'I thought you had hold of it.'",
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
          "De Jedburgh. Aprendió matemáticas ella sola, a escondidas, porque en casa le quitaban las velas. Hoy sale en un billete escocés de diez libras. A los de las velas no los han puesto en ninguno.",
      },
      en: {
        title: "Mary Somerville is born in Jedburgh",
        description:
          "From Jedburgh. She taught herself maths in secret, because at home they took away her candles. Today she is on a Scottish ten-pound note. The people who took the candles are not on any of them.",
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
          "Primer partido con el nombre completo, en un hipódromo. Se jugó donde corren los caballos. Un señor apostó por el Betis a ganador y todavía tiene el boleto. Dice que algún día.",
      },
      en: {
        title: "Real Betis Balompié's first match",
        description:
          "Our first match with the full name, at a racecourse. We played where the horses run. We like to think a man put a bet on Betis to win and still has the slip. One day, he says.",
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

/** The entries for a "MM-DD" day, in one language. */
export function getEfemerides(day: string, locale: Locale): Efemeride[] {
  return (EFEMERIDES[day] ?? []).map((e) => ({
    year: e.year,
    category: e.category,
    ...e[locale],
  }));
}
