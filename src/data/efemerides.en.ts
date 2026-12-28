import type { Efemeride } from "./efemerides";

/**
 * English texts for efemerides.ts, in the same tone: dramatic, absurd,
 * irreverent and always Bético. Year and category come from the Spanish
 * entry in the same place, so keep the same keys and the same order
 * (tests/unit/data/translations.test.ts checks it).
 */
type EfemerideText = Pick<Efemeride, "title" | "description">;

export const EFEMERIDES_FALLBACKS_EN: EfemerideText[] = [
  {
    title: "Scottish January: Hogmanay and hot whisky",
    description:
      "January in Scotland starts with a Hogmanay hangover and the promise of longer days. The Betis fan in Edinburgh survives the cold on memories of the Villamarín and hopes for the January transfer window. If Scotland invented whisky to fight this cold, Betis invented 'manque pierda' (even if they lose) to fight everything else.",
  },
  {
    title: "February in Scotland: cold, poetry and courage",
    description:
      "February in Edinburgh is dark, cold and windy. Perfect for reflecting on life, football and why one chose to support Betis. The Scots have a saying: 'What's fur ye'll no go by ye' (what is meant for you won't pass you by). Very Betis. Very wise.",
  },
  {
    title: "Scottish March: spring awakes (more or less)",
    description:
      "In Scotland, March means longer days and a wind that only knocks you over 80% of the time. Daffodils appear in Edinburgh's parks as a sign of hope. Like when Betis win two in a row: unexpected but welcome.",
  },
  {
    title: "April in Scotland: the castles wake up",
    description:
      "April brings Scotland something resembling good weather. The tourists start to arrive, the castles fill up and Arthur's Seat is covered in brave souls. The Betis fan in Edinburgh comes out of hibernation and starts planning where to watch the end of the season.",
  },
  {
    title: "Scottish May: endless light and the end of the league",
    description:
      "In May, Edinburgh has almost 17 hours of light. The sun doesn't set until 21:30. Perfect for watching the last matches of the season in daylight. The Scots go out for walks as if they had just discovered that the sun exists. Because that is basically what happened.",
  },
  {
    title: "June in Scotland: solstice and white nights",
    description:
      "The summer solstice turns Edinburgh into a city that hardly sleeps. The sun rises at 4:30 and sets at 22:00. The Scots enjoy every ray of sunshine as if it were the last. Because it probably is, until September.",
  },
  {
    title: "Scottish July: Highland Games and pre-season",
    description:
      "July in Scotland is the time for Highland Games, caber tossing and bagpipes at full volume. While Betis play their pre-season, the Scots compete in sports that involve wearing a kilt and throwing heavy objects. Every culture has its thing.",
  },
  {
    title: "August in Edinburgh: the city transforms",
    description:
      "August is THE month in Edinburgh. The Festival Fringe fills every corner with theatre, comedy and street art. The city's population triples. Finding a table in a pub is harder than finding tickets for Betis-Sevilla. And that is saying something.",
  },
  {
    title: "Scottish September: autumn and the group stage",
    description:
      "September in Scotland smells of wet leaves, and the countdown to winter begins. The Highlands turn orange and red. The Betis fan in Edinburgh is back in the routine, with the league under way and hope intact. Like every September since 1907.",
  },
  {
    title: "October in Scotland: it gets dark but we don't give up",
    description:
      "The clocks going back hits hard in Scotland. By 16:30 it is already night. The Scots don't complain: they light the fire, pour a dram of whisky and carry on. The Betis fan in Edinburgh does the same, but with olives and LaLiga on the telly.",
  },
  {
    title: "Scottish November: St Andrew's Day is coming",
    description:
      "November in Scotland is cold, damp and windy. In other words, a normal November. But St Andrew's Day is coming, and with it the celebration of all things Scottish. By now the Betis fan in Edinburgh is half Scottish: always complaining about the weather, but never going to leave.",
  },
  {
    title: "December: Edinburgh lights up",
    description:
      "Edinburgh's Christmas market turns the city into a Dickens story, with lights, a big wheel and the castle in the background. Hogmanay is coming and the Scots are preparing the biggest party of the year. The Betis fan raises a glass of cava... or of Irn-Bru. Anything goes by now.",
  },
];

export const EFEMERIDES_EN: Record<string, EfemerideText[]> = {
  "01-01": [
    {
      title: "New year, Betis life",
      description:
        "In Spain you eat twelve grapes at midnight, one per chime. That year we were cup holders, so we sang 'campeones' with each one. Nobody got to number twelve with their mouth shut. Beautiful, and sticky.",
    },
  ],
  "02-10": [
    {
      title: "Betis 3-2 Celta at the Villamarín",
      description:
        "We won 3-2 and the whole ground roared. A gentleman across town rang to complain about the noise. We told him to turn his telly down. He said it wasn't the telly, it was us. Well, exactly.",
    },
  ],
  "04-08": [
    {
      title: "The Spanish league is officially founded",
      description:
        "Someone decides there will be a Spanish league and that everyone will play everyone, twice. One man put his hand up and asked: 'But what will people do on Sunday afternoons?' This, my friend. This.",
    },
  ],
  "04-23": [
    {
      title: "BETIS WIN THE COPA DEL REY",
      description:
        "Penalties against Valencia. Every penalty, a heart attack. Every goal, a resurrection. Claudio Bravo for the last one, and the whole universe turns green. 17 YEARS OF WAITING. Over. CHAMPIOOOONS. Cry, laugh, hug a stranger. Anything goes. ANYTHING.",
    },
  ],
  "09-12": [
    {
      title: "Sevilla Balompié is founded",
      description:
        "Some students in Seville buy a ball and found a club. We suspect it was the last day any of them did any studying. Thank you, lads. It was worth it.",
    },
  ],
  "10-15": [
    {
      title: "Denilson dribbles past half the other team",
      description:
        "Denilson starts dribbling. He goes past five. He goes past the fifth one again because he enjoyed it. There was a defender in the car park later, still looking for him.",
    },
  ],
  "01-28": [
    {
      title: "Joaquín reaches 600 official matches",
      description:
        "Six hundred matches. Played back to back, that is thirty-seven and a half days of non-stop Joaquín. Some people have suggested it as a treatment.",
    },
  ],
  "02-05": [
    {
      title: "Betis in Europe, defying the statistics",
      description:
        "A European Thursday. Half the fan base asks for the day off 'for family reasons'. The boss asks how many cousins can possibly get married on a Thursday. Eleven. Plus seven on the bench.",
    },
  ],
  "03-05": [
    {
      title: "Finidi George lights up the Villamarín",
      description:
        "Finidi went past one man, then another, then went back for the first one because he'd seemed nice. By the end, the left-back was asking for directions to his own dressing room.",
    },
  ],
  "04-15": [
    {
      title: "Betis celebrate the anniversary of the 2022 Cup",
      description:
        "One week to go until the anniversary of the cup win and we are celebrating already. When do we stop? We asked a doctor and he said he was on his way.",
    },
  ],
  "08-01": [
    {
      title: "Pre-season begins",
      description:
        "Pre-season is back and with it the phrase: 'This is our year.' In August you say it standing up, finger in the air. In September, sitting down. In November, to your shoes. Next August, standing up again.",
    },
  ],
  "09-01": [
    {
      title: "Transfer deadline day",
      description:
        "Transfer deadline day. A Betis fan checks the phone every four seconds. At one minute to midnight we breathe: nobody has been sold. At one minute past we realise nobody has arrived either.",
    },
  ],
  "10-28": [
    {
      title: "Beñat Etxebarría scores a direct free kick",
      description:
        "Beñat puts the ball down, takes three steps back and looks at the top corner the way you look at a flat you like. The ball moved in.",
    },
  ],
  "01-19": [
    {
      title: "James Watt is born in Greenock",
      description:
        "They say a Scotsman stared at a kettle and out came the Industrial Revolution. I stared at a kettle the other day and what came out was that I missed kick-off.",
    },
  ],
  "01-25": [
    {
      title: "Robert Burns is born, the poet who wrote to a pudding",
      description:
        "Every 25 January, all of Scotland puts on a kilt, gets the pipes out, recites a poem to a haggis and then eats it while looking it in the eye. And I'm the strange one for talking to the telly.",
    },
  ],
  "03-03": [
    {
      title: "Alexander Graham Bell is born in Edinburgh",
      description:
        "An Edinburgh man invents the telephone. The first call was to his assistant, who was in the next room. The telephone was invented and, in the same second, so was not getting up off the sofa.",
    },
  ],
  "03-04": [
    {
      title: "The Forth Bridge opens",
      description:
        "More than fifty thousand tonnes of steel to get across to Fife. And what is in Fife? Well, the other end of the bridge. That alone is worth the trip.",
    },
  ],
  "03-13": [
    {
      title: "The Scottish Football Association is founded",
      description:
        "The second-oldest football association in the world. The English one was first. They had already played an international the year before, with no association at all. They set one up so they would have somewhere to complain.",
    },
  ],
  "03-24": [
    {
      title: "A Scot gets the throne of England too",
      description:
        "James VI of Scotland also becomes James I of England. He had one crown and they poured him another. Like at the pub, but with more velvet.",
    },
  ],
  "04-06": [
    {
      title: "The Declaration of Arbroath",
      description:
        "The Scottish nobles write to the Pope to tell him they are free. In Latin, with wax seals hanging off it everywhere. Today it would be a seven-minute voice message and the Pope would play it at double speed.",
    },
  ],
  "05-22": [
    {
      title: "Arthur Conan Doyle is born in Edinburgh",
      description:
        "From Edinburgh. He created a detective who can tell where you've been by the mud on your shoes. So can my mother. And she doesn't need the violin.",
    },
  ],
  "06-05": [
    {
      title: "Adam Smith is born in Kirkcaldy",
      description:
        "From Kirkcaldy, father of economics. He wrote about an invisible hand that sorts everything out. There is one in my house too. It takes the remote, one sock from every pair and the last croqueta.",
    },
  ],
  "06-11": [
    {
      title: "Archie Gemmill's wonder goal against the Netherlands",
      description:
        "Scotland 3-2 the Netherlands. He went past one, two, three, and dinked it over the keeper. So beautiful that Trainspotting used it in the middle of a scene we can't describe before the watershed.",
    },
  ],
  "07-05": [
    {
      title: "Dolly the sheep is born in Edinburgh",
      description:
        "In Edinburgh they clone a sheep. Some scientists look out at Scotland, where there are millions of sheep that all look the same, and say: 'We need one more.'",
    },
  ],
  "08-24": [
    {
      title: "The first Edinburgh Festival",
      description:
        "The Edinburgh Festival begins. The whole city fills up with people dressed as things. I went out for milk and got a round of applause. I did an encore.",
    },
  ],
  "08-25": [
    {
      title: "Sean Connery is born in Edinburgh",
      description:
        "From Fountainbridge. Before James Bond he was a milkman in Edinburgh. Imagine opening the door in your dressing gown and finding that with a pint in its hand. Shaken, not stirred.",
    },
  ],
  "09-04": [
    {
      title: "The Forth Road Bridge opens",
      description:
        "There was already a bridge, a beautiful one, and they put another beside it. In 2017 they added a third. Three bridges in a row. Scots don't throw anything away. They get a new one and keep the old one for visitors.",
    },
  ],
  "10-09": [
    {
      title: "The Scottish Parliament building opens at Holyrood",
      description:
        "Designed by Enric Miralles, a Catalan, and it came in three years late and about ten times over budget. In Scotland. You can still hear the sigh on a calm day.",
    },
  ],
  "10-31": [
    {
      title: "Samhain: Halloween was born in Scotland",
      description:
        "Before pumpkins, Scottish children hollowed out a turnip and put a candle in it. A turnip. Have you ever tried to hollow out a turnip? Now that is scary.",
    },
  ],
  "11-30": [
    {
      title: "St Andrew's Day and the first football international",
      description:
        "Scotland and England play the first international in history, in Glasgow, on St Andrew's Day. It finished 0-0. A century and a half of football ahead of them and they opened with 0-0. You have to admire the confidence.",
    },
  ],
  "12-06": [
    {
      title: "First edition of the Encyclopaedia Britannica in Edinburgh",
      description:
        "The Encyclopaedia Britannica comes out in Edinburgh. Three volumes with all human knowledge. The entry for 'woman' said: 'the female of man'. That was it. Then, presumably, they went to lunch.",
    },
  ],
};
