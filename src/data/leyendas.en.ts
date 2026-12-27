import type { Player, PlayerEra } from "./leyendas";

/** English texts for leyendas.ts: eras by key and players by id. */

export const ERA_CONFIG_EN: Record<
  PlayerEra,
  { title: string; subtitle: string; years: string }
> = {
  clasicos: {
    title: "Villamarín Classics",
    subtitle: "The pioneers who forged the Betis legend",
    years: "1970–1986",
  },
  "era-dorada": {
    title: "The Golden Era",
    subtitle: "Brazilians, the Champions League and the Copa del Rey",
    years: "1997–2008",
  },
  "corazon-verdiblanco": {
    title: "Green-and-White Heart",
    subtitle: "Warriors who never stopped fighting",
    years: "2008–2018",
  },
  "nuevo-betis": {
    title: "The New Betis",
    subtitle: "The generation that brought back the glory",
    years: "2015–2024",
  },
};

type PlayerText = Pick<Player, "position" | "description" | "highlight"> &
  Partial<Pick<Player, "years" | "quote" | "stats">>;

export const LEYENDAS_EN: Record<string, PlayerText> = {
  "julio-cardenosa": {
    position: "Midfielder",
    description:
      "The master of midfield. Cardeñosa had a unique elegance and vision. His famous miss against Brazil at the 1978 World Cup did not tarnish an extraordinary career with Betis.",
    highlight: "Eternal idol of the Villamarín",
    quote: "The Villamarín was my whole life",
    stats: "300+ matches for Betis",
  },
  "rafael-gordillo": {
    position: "Left-back",
    description:
      "A legend of Spanish football who came through the Betis academy. Gordillo was the best left-back of his generation. His commitment and quality down the left defined a golden age.",
    highlight: "75 caps for Spain",
    quote: "I owe what I am to Betis",
    stats: "Copa del Rey 1977 · 75 caps",
  },
  "hipolito-rincon": {
    position: "Striker",
    description:
      "One of the best-loved goalscorers in Betis history. Hipólito Rincón was pure instinct in the box, a striker who lived for goals and formed a lethal partnership with Cardeñosa. His commitment and character made him a favourite of the stands.",
    highlight: "The leading scorer of the 80s",
    stats: "100+ goals for Betis",
  },
  denilson: {
    position: "Left winger",
    description:
      "The most expensive Brazilian in the world came to Betis and left flashes of pure magic. His signing put Betis on the world map, and his impossible dribbles still live in the collective memory.",
    highlight: "World-record signing in 1998",
    stats: "World record: 5 billion pesetas",
  },
  oliveira: {
    position: "Attacking midfielder",
    description:
      "The Brazilian who won over the Villamarín with his elegant football. Oliveira combined refined technique with goals, and was one of the best-loved players of the late 90s.",
    highlight: "A leading figure of the golden Brazilian era",
    quote: "Betis gave me the best years of my career",
    stats: "100+ matches in green and white",
  },
  ricardo: {
    position: "Attacking midfielder",
    description:
      "Another of the great Brazilians to wear the green and white. Ricardo brought class and creativity to the Betis midfield for six memorable seasons.",
    highlight: "Key to qualifying for the Champions League",
    stats: "52 goals in 6 seasons",
  },
  assuncao: {
    position: "Midfielder",
    description:
      "The brain of the Champions League Betis midfield. Assunção was pure quality on the ball, combining pinpoint passes with goals from deep.",
    highlight: "A star of the 2005 Copa del Rey",
    quote: "Betis has something special that draws you in",
    stats: "Champions League + Copa del Rey 2005",
  },
  "alfonso-perez": {
    position: "Striker",
    description:
      "An essential goalscorer in one of the best periods in Betis history. Alfonso was a key part of the team that played in the Champions League and won the Copa del Rey in 2005.",
    highlight: "Copa del Rey winner in 2005",
    stats: "Scored in the Champions League and Copa del Rey",
  },
  nono: {
    position: "Midfielder",
    description:
      "The captain who lifted the Copa del Rey in 2005. Nono embodied the values of Betis like nobody else: fight, commitment and passion. A leader in the dressing room and on the pitch, he was the soul of the most successful team of the 21st century.",
    highlight: "Captain in the 2005 Copa del Rey",
    quote: "Lifting that cup is the best thing that ever happened to me",
    stats: "7 seasons of total commitment",
  },
  capi: {
    position: "Attacking midfielder",
    description:
      "A hugely talented player who shone in the Betis of the Copa del Rey and the Champions League. Capi brought creativity, goals and flair. A fans' favourite for his joyful, carefree football.",
    highlight: "Shone in the Champions League and Copa del Rey",
    stats: "Magic and goals in the golden era",
  },
  "finidi-george": {
    position: "Right winger",
    description:
      "The Nigerian who electrified the Villamarín with his pace and dribbling. Finidi arrived from Ajax as a European champion and brought world class to the Betis right wing. His smile and his joyful football made him a fans' favourite.",
    highlight: "European champion with Ajax before joining Betis",
    stats: "6 seasons of Nigerian magic",
  },
  dani: {
    position: "Midfielder",
    description:
      "Daniel García Lara, known as Dani, was a goalscoring midfielder who shone for Betis at the start of the century. His physical power and his knack for scoring from deep made him essential to the green-and-white midfield.",
    highlight: "Decisive goals in the golden era",
    stats: "Power and goals from midfield",
  },
  "ruben-castro": {
    position: "Striker",
    description:
      "The top scorer in the history of Real Betis Balompié. His instinct for goal and his ability to appear at the key moments made him an absolute icon of the club.",
    highlight: "The club's all-time top scorer",
    stats: "183 goals — the club's all-time record",
  },
  "juanito-gutierrez": {
    position: "Centre-back",
    description:
      "Ten seasons defending the green-and-white shirt with honour. Juanito was the perfect example of loyalty to a club. He lived through promotions, relegations, the Champions League and the Copa del Rey, always putting the badge first.",
    highlight: "A decade of loyalty to Betis",
    quote: "I only ever wanted to play for Betis",
    stats: "300+ matches · 10 seasons",
  },
  "benat-etxebarria": {
    position: "Midfielder",
    description:
      "The Basque who won over the Villamarín with his magical left foot. Beñat conducted the midfield orchestra: masterful free kicks, impossible passes and a vision that made all his team-mates better.",
    highlight: "A golden left foot in midfield",
    stats: "Masterful free kicks and promotion to the top flight",
  },
  "joaquin-sanchez": {
    position: "Right winger",
    description:
      "The eternal captain. Joaquín has played more matches than anyone in Betis history. His dribbling, his joy and his love for the club make him the greatest symbol of what it means to be a Bético.",
    highlight: "More than 500 matches for Betis",
    quote: "Viva er Betis manque pierda (Long live Betis, even if they lose)",
    stats: "500+ matches — the club's all-time record",
  },
  "nabil-fekir": {
    position: "Attacking midfielder",
    description:
      "The Frenchman who brought European magic to Betis. Few combined dribbling, vision and goals like Fekir. He was essential to winning the 2022 Copa del Rey and to the best moments of recent years.",
    highlight: "Copa del Rey winner in 2022",
    stats: "Copa del Rey 2022 · French magic",
  },
  "sergio-canales": {
    position: "Midfielder",
    description:
      "The player who found his home at Betis. Canales was the heart of the cup-winning team. His commitment, quality and leadership made him one of the best-loved players in the club's recent history.",
    highlight: "The soul of the 2022 cup winners",
    quote: "You wear this badge in your heart",
    stats: "6 seasons · leader of the modern Betis",
  },
  "borja-iglesias": {
    position: "Striker",
    description:
      "The Panda. Borja won over the Betis faithful with his charisma and his goals. A striker who gave everything in every match and lived Betis like one more fan. A modern idol of the Villamarín.",
    highlight: "The Panda: a modern Betis idol",
    quote: "The Villamarín gives you goosebumps",
    stats: "51 goals in green and white",
  },
  "isco-alarcon": {
    position: "Attacking midfielder",
    years: "2024–present",
    description:
      "The magician from Benalmádena joined Betis after shining for Real Madrid and Spain. Isco brings pure talent, exquisite control and a creativity that excites the Villamarín. A world-class signing for the Betis project.",
    highlight: "World-class talent for Betis",
    stats: "European champion with Spain and Real Madrid",
  },
  "youssouf-sabaly": {
    position: "Right-back",
    description:
      "The Senegalese has become one of the most reliable full-backs in recent Betis history. Sabaly combines physical power, pace down the wing and total commitment in every match. He was essential to winning the 2022 Copa del Rey.",
    highlight: "Copa del Rey winner in 2022",
    stats: "Copa del Rey 2022 · 150+ matches",
  },
};
