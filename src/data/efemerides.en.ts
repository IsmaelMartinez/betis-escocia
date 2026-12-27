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
        "We start the year as cup holders. While the rest of Spain was recovering from the New Year grapes, we Béticos were still celebrating. We had been at it since April. We had no plans to stop.",
    },
  ],
  "01-12": [
    {
      title: "Dani Ceballos is born",
      description:
        "In Utrera, a child is born who would grow up to do illegal things with a ball. Well, legal ones that ought to be illegal for being so beautiful. Academy graduate, champion, legend. In that order.",
    },
  ],
  "01-18": [
    {
      title: "Lo Celso runs riot at the Camp Nou",
      description:
        "Giovani Lo Celso decides that the Camp Nou is his private garden and scores a stunner that leaves Piqué searching the box for his dignity. A magical night in Barcelona, which is not something Betis fans get to say every day.",
    },
  ],
  "02-10": [
    {
      title: "Betis 3-2 Celta at the Villamarín",
      description:
        "One of those comebacks that takes years off your life. The Villamarín roared so loudly that they heard it in Triana. They say a gentleman from Nervión, Sevilla FC's neighbourhood, complained about the noise. He was kindly invited to move.",
    },
  ],
  "02-15": [
    {
      title: "An ordinary day at post-war Betis",
      description:
        "Betis still existed against all odds. As always. The history of Betis is basically an exercise in survival with touches of art. Like cooking with whatever is in the fridge and ending up with a Michelin-starred dish.",
    },
  ],
  "02-21": [
    {
      title: "Betis 3-5 Barcelona (yes, we lost, but...)",
      description:
        "Messi scores a hat-trick and the Villamarín gives him a standing ovation. Masochism? No. Class. A Bético recognises art even when it hurts. Then we went home crying, but with class. A LOT of class.",
    },
  ],
  "03-12": [
    {
      title: "Fekir's stunner against Real Sociedad",
      description:
        "Nabil Fekir decides that physics is only a suggestion and scores a goal from outside the box that is still going in. The opposing keeper is still staring at the sky, wondering what happened.",
    },
  ],
  "03-17": [
    {
      title: "Betis win the league",
      description:
        "BETIS WIN THE LEAGUE. Yes, the LEAGUE. The top division. The real one. With a squad of 15 and a smaller budget than Madrid's catering. An unrepeatable feat. Literally: we have spent 90 years trying to repeat it.",
    },
  ],
  "04-08": [
    {
      title: "The Spanish league is officially founded",
      description:
        "The league is born and Betis were already there, as much a founder as anyone. While other teams boasted about money, we boasted about heart. Not much has changed, to be honest.",
    },
  ],
  "04-23": [
    {
      title: "Betis in the UEFA Cup semi-finals",
      description:
        "Betis in a European semi-final. A SE-MI-FI-NAL. It sounds like science fiction, but it happened. All of Seville was turning green. The other half of Seville couldn't believe it. Neither could we, but there we were. GLORIOUS.",
    },
    {
      title: "BETIS WIN THE COPA DEL REY",
      description:
        "Penalties against Valencia. Every penalty, a heart attack. Every goal, a resurrection. Claudio Bravo for the last one, and the whole universe turns green. 17 YEARS OF WAITING. Over. CHAMPIOOOONS. Cry, laugh, hug a stranger. Anything goes. ANYTHING.",
    },
  ],
  "05-12": [
    {
      title: "A Joaquín hat-trick at 37",
      description:
        "Joaquín, with 37 springs behind him, puts THREE past Athletic. The man who defies time, logic and science. There is a statue of him in Portoví. There is one in our hearts too.",
    },
  ],
  "05-28": [
    {
      title: "Betis win the Copa del Rey at the Calderón",
      description:
        "A goal from Dani in the 37th minute. Betis 2-1 Osasuna. Madrid turns green. One Bético cries in the stands. Another cries at home. Another cries in the pub. Basically, all of Seville crying with joy. Except for half of it, crying with rage.",
    },
  ],
  "06-01": [
    {
      title: "Betis return to the top flight",
      description:
        "Promotion to the Primera División. We're back. Like the phoenix, but in green and white and with more flair. The second division was a formative journey. Like an Erasmus year, but with more suffering and worse cities.",
    },
  ],
  "06-10": [
    {
      title: "Betis sign Ricardo Oliveira",
      description:
        "Here comes the Brazilian who would make defences across half of Europe cry. Oliveira: pace, power, goals. And a nutmeg on a Sevilla defender that belongs in the Prado Museum.",
    },
  ],
  "07-01": [
    {
      title: "Nabil Fekir signs",
      description:
        "Fekir signs for Betis and half of Liverpool weeps. The French magician chooses Seville for the sun, the tapas and the sporting project. Well, mostly for the sun and the tapas, let's be honest.",
    },
  ],
  "07-12": [
    {
      title: "Betis Foot-Ball Club is born",
      description:
        "Some young men in Seville decide to found a football club. They choose green. Good choice. They choose Betis, after the river. Even better choice. They didn't know they were creating a religion. With its miracles, its martyrs and its processions.",
    },
  ],
  "08-15": [
    {
      title: "The Pellegrini season begins",
      description:
        "The Engineer starts to build something big. Nobody knew it yet. Well, he did. The man has a plan and a poker face that the Monte Carlo Casino would kill for.",
    },
  ],
  "09-12": [
    {
      title: "Sevilla Balompié is founded",
      description:
        "The seed is sown of what would later be the REAL Betis Balompié. Students from Seville with a ball and a dream. The dream is still alive 117 years later. A bit battered at times, but alive and kicking.",
    },
  ],
  "09-17": [
    {
      title: "Betis 1-0 Ludogorets (Europa League)",
      description:
        "A European win at the Villamarín with the anthem playing. If the Betis anthem at 21:00 on a European Thursday doesn't give you goosebumps, see your doctor. You may not have a pulse.",
    },
  ],
  "10-03": [
    {
      title: "Derby: Betis 1-2 Sevilla (but we played better)",
      description:
        "We lost the derby but we played better. A sentence every Bético has said at least 47 times in their life. Sometimes it's true. Sometimes it's a defence mechanism. Today it was true. Probably.",
    },
  ],
  "10-15": [
    {
      title: "Denilson dribbles past half the other team",
      description:
        "Denilson, the most expensive signing in the world in his day, decides to show why. He goes past five opponents, sits on the ball (metaphorically) and the Villamarín loses its mind. A purely Brazilian moment.",
    },
  ],
  "11-07": [
    {
      title: "Betis make their Champions League debut",
      description:
        "Betis. In the Champions. LEAGUE. With that anthem and everything. We walked out onto the pitch and for one second we thought: 'Is this real?' It was real. As real as the suffering that followed. But THAT MOMENT. That moment was eternal.",
    },
  ],
  "11-20": [
    {
      title: "Denilson arrives at Betis",
      description:
        "The most expensive signing in the world lands in Seville. DENILSON. At BETIS. The world was amazed. We were amazed. Denilson was probably amazed too when he saw the dressing room. But hey, world football history.",
    },
  ],
  "12-09": [
    {
      title: "Betis thrash Valencia 4-1",
      description:
        "Pellegrini-ball in its purest form. Four goals against Valencia with football that should be a World Heritage Site. UNESCO was informed but did not reply. Their loss.",
    },
  ],
  "12-14": [
    {
      title: "Betis beat Kaiserslautern in the UEFA Cup",
      description:
        "A win in Germany. Betis win in Germany. Sounds strange, doesn't it? But it happened. The Germans didn't understand a thing. Fair enough, Betis is hard to understand. Even for us.",
    },
  ],
  "12-22": [
    {
      title: "Derby: Betis 2-0 Sevilla at the Villamarín",
      description:
        "The derby is ours. 2-0. Merry Christmas. No better present possible. The carols sounded better that year. Everything tasted better. The turrón, the polvorones, the tears of the Sevilla fan next door. Everything.",
    },
  ],
  "01-28": [
    {
      title: "Joaquín reaches 600 official matches",
      description:
        "Six hundred matches. SIX HUNDRED. This man has more matches than most footballers have excuses. Joaquín isn't a player, he's a weather phenomenon. Like El Niño, but from Portoví.",
    },
  ],
  "02-05": [
    {
      title: "Betis in Europe, defying the statistics",
      description:
        "Another European Thursday. Another impossible trip. Another Bético asking for the day off work 'for family reasons'. Technically true: Betis IS family.",
    },
  ],
  "03-05": [
    {
      title: "Finidi George lights up the Villamarín",
      description:
        "The Nigerian produces a move that breaks several laws of physics and the odd council by-law. Finidi came from Ajax bringing total football and found football that was total... ly mad. He fitted in perfectly.",
    },
  ],
  "04-15": [
    {
      title: "Betis celebrate the anniversary of the 2022 Cup",
      description:
        "Almost a year since the Cup. Have we stopped celebrating? No. Do we plan to? Also no. The Bético's capacity for continuous celebration astonishes scientists all over the world.",
    },
  ],
  "05-01": [
    {
      title: "Betis secure a Champions League place",
      description:
        "Fourth in the league. Qualified for the Champions League. Betis? In the Champions League? Pinch me. No, wait, don't pinch me: it's true and I don't want to wake up.",
    },
  ],
  "06-25": [
    {
      title: "Quique Setién signs for Betis",
      description:
        "Here comes the man who plays football as if it were chess. Possession, pass, possession, pass. Sometimes we even scored. Revolutionary. Setién turned Betis into a philosophical experience with a ball.",
    },
  ],
  "07-25": [
    {
      title: "Borja Iglesias signs for Betis",
      description:
        "The Panda arrives in Heliópolis. A striker who celebrates goals as if they surprised even him. Pure goalscoring humility. The best-loved panda in Seville, and that's with the zoo nearby.",
    },
  ],
  "08-01": [
    {
      title: "Pre-season begins",
      description:
        "The Bético's annual bout of hope begins. 'This is our year.' A sentence repeated since 1935. Sometimes it works out (2005, 2022). Sometimes not so much (the rest). But hope is NON-NEGOTIABLE.",
    },
  ],
  "09-01": [
    {
      title: "Transfer deadline day",
      description:
        "The window closes and the Bético nervously checks whether they have sold anyone important. An annual ritual. Like looking under the bed as a child, but with multi-million transfers and more fear.",
    },
  ],
  "10-28": [
    {
      title: "Beñat Etxebarría scores a direct free kick",
      description:
        "Beñat and free kicks. A love story. The ball went up, came down, swerved and went in. The keeper applauded (on the inside). Physics wept. Beñat smiled. Pure magic in the left foot of a Basque who became a Bético at heart.",
    },
  ],
  "11-15": [
    {
      title: "Jorge Molina keeps scoring in the second division",
      description:
        "Jorge Molina doesn't care about divisions. He scores in the first, he scores in the second, and he would probably score in a veterans' kickabout. The man is a goal machine with legs. An underrated legend.",
    },
  ],
  "12-01": [
    {
      title: "Betis survive in the Champions League",
      description:
        "Champions League group stage. Betis are suffering, but they are there. THEY ARE THERE. Among the European elite. With the big boys. Suffering as always, yes, but with the Champions League in the background. Premium suffering.",
    },
  ],
  "01-14": [
    {
      title: "Greyfriars Bobby dies",
      description:
        "Edinburgh's most faithful wee dog passes away after 14 years watching over his master's grave. If a Skye Terrier can be that loyal, imagine a Bético. We haven't left our team's side since 1907. Bobby gets us.",
    },
  ],
  "01-19": [
    {
      title: "James Watt is born in Greenock",
      description:
        "The man who perfected the steam engine and set off the Industrial Revolution is born. Without Watt there are no trains, no factories, no modern world. Scotland basically invented the future. And Betis adopted it in their own style.",
    },
  ],
  "01-25": [
    {
      title: "Robert Burns is born in Alloway",
      description:
        "Scotland's national poet is born. Every 25 January, the Scots eat haggis, recite poetry and toast with whisky. Burns Night is like Seville's April Fair, but with more wool and fewer sevillanas. Just as intense.",
    },
  ],
  "02-08": [
    {
      title: "The execution of Mary, Queen of Scots",
      description:
        "Mary, Queen of Scots, is executed at Fotheringhay Castle. Queen of Scotland, queen of France, prisoner of England. A life more dramatic than a Betis season in the 2000s. And that is saying a lot.",
    },
  ],
  "03-03": [
    {
      title: "Alexander Graham Bell is born in Edinburgh",
      description:
        "The inventor of the telephone is born in the Scottish capital. Without Bell, we couldn't ring home to say 'WE WON' or 'we lost again'. Edinburgh: city of inventors, poets and now Béticos too.",
    },
  ],
  "03-04": [
    {
      title: "The Forth Bridge opens",
      description:
        "The most iconic railway bridge in the world opens to traffic. 54,000 tonnes of steel crossing the Firth of Forth. A masterpiece of Victorian engineering that still works perfectly. Like Joaquín, but in bridge form.",
    },
  ],
  "03-13": [
    {
      title: "The Scottish Football Association is founded",
      description:
        "The SFA is born, the second-oldest football association in the world. Scotland didn't only invent golf, whisky and penicillin. It also helped invent modern football. They had to do something with all that rain.",
    },
  ],
  "03-24": [
    {
      title: "James VI unites the crowns of Scotland and England",
      description:
        "James VI of Scotland becomes James I of England after the death of Elizabeth I. A Scot on the English throne. It's as if a Bético ran Sevilla FC. Technically possible, humanly unthinkable.",
    },
  ],
  "04-06": [
    {
      title: "The Declaration of Arbroath",
      description:
        "The Scottish nobles send the Pope a letter declaring Scotland's independence. 'It is not for glory, nor riches, but for freedom.' Basically, the first 'manque pierda' in history. With Latin and wax seals.",
    },
  ],
  "04-16": [
    {
      title: "The Battle of Culloden",
      description:
        "The last pitched battle on British soil. The Jacobites are defeated in 40 minutes. The end of an era for the Highlands. Sad, heroic, inevitable. Like losing a derby in the 93rd minute. But with swords.",
    },
  ],
  "05-22": [
    {
      title: "Arthur Conan Doyle is born in Edinburgh",
      description:
        "The creator of Sherlock Holmes is born in Edinburgh. The world's most famous detective came from the mind of a Scot. Holmes never said 'Elementary, my dear Watson', but every Bético says it when asked why they suffer: it's elementary.",
    },
  ],
  "06-05": [
    {
      title: "Adam Smith is born in Kirkcaldy",
      description:
        "The father of modern economics is born in a town in Fife. His book 'The Wealth of Nations' changed the world. If Smith saw today's transfer market, he would probably write a second volume. Titled 'The Madness of Nations'.",
    },
  ],
  "06-11": [
    {
      title: "Archie Gemmill's wonder goal against the Netherlands",
      description:
        "World Cup in Argentina. Scotland 3-2 Netherlands. Gemmill picks up the ball, goes past three Dutchmen and buries it. One of the most beautiful goals in World Cup history. Scotland went out anyway. All very Betis.",
    },
  ],
  "06-24": [
    {
      title: "The Battle of Bannockburn",
      description:
        "Robert the Bruce defeats Edward II's English army in the most important battle in Scottish history. Independence secured. Braveheart, but for real. And without Mel Gibson, which is always an improvement.",
    },
  ],
  "07-05": [
    {
      title: "Dolly the sheep is born in Edinburgh",
      description:
        "At Edinburgh's Roslin Institute, the first cloned mammal in history is born. Dolly the sheep. Scotland cloned a sheep before anyone knew what cloning was. If they could clone Joaquín, Betis would have been first in the queue.",
    },
  ],
  "08-13": [
    {
      title: "The first Edinburgh Festival",
      description:
        "The Edinburgh International Festival begins, and would turn the city into the world capital of the arts every August. Theatre, music, comedy. Edinburgh in August is like Seville at Feria time, but with raincoats and more Shakespeare.",
    },
  ],
  "08-25": [
    {
      title: "Sean Connery is born in Edinburgh",
      description:
        "Thomas Sean Connery is born in Fountainbridge, Edinburgh. The best James Bond. The best Scot in cinema. The man who proved you can be from Edinburgh and have more style than an entire city. Shaken, not shtirred.",
    },
  ],
  "09-04": [
    {
      title: "The Forth Road Bridge opens",
      description:
        "The suspension bridge over the Firth of Forth opens, joining the 1890 railway bridge. Two iconic bridges side by side. Scotland and its bridges: always connecting shores. Just as Betis connects Seville with Edinburgh.",
    },
  ],
  "09-09": [
    {
      title: "The Battle of Flodden",
      description:
        "Scotland's worst military defeat. King James IV dies alongside thousands of Scots fighting England. An absolute disaster. Scotland lost its king, its army and its optimism. They got it all back. They are Scots. They are almost Béticos.",
    },
  ],
  "09-18": [
    {
      title: "The Scottish independence referendum",
      description:
        "Scotland votes on independence from the United Kingdom. 55% say no, 45% say yes. A country divided but democratic. The longest night in Edinburgh since... well, since any winter night in Edinburgh, because here it gets dark at 15:30.",
    },
  ],
  "10-09": [
    {
      title: "The Scottish Parliament building opens at Holyrood",
      description:
        "The Scottish Parliament building opens its doors at Holyrood, Edinburgh. Designed by Enric Miralles, a Catalan. A Catalan designing the symbol of Scottish democracy. Globalisation has its lovely side.",
    },
  ],
  "10-31": [
    {
      title: "Samhain: Halloween was born in Scotland",
      description:
        "Halloween has its roots in the Gaelic festival of Samhain, celebrated in Scotland and Ireland. Robert Burns wrote a poem about it in 1785. Long before the Americans filled it with sweets, the Scots were already dressing up. With more cold and more dignity.",
    },
  ],
  "11-30": [
    {
      title: "St Andrew's Day and the first football international",
      description:
        "Scotland's national day, St Andrew's. And in 1872, Scotland and England play the FIRST football international in history, in Glasgow. It ends 0-0. That's how it all began. No VAR, no artificial turf, no excuses. Pure football.",
    },
  ],
  "12-06": [
    {
      title: "First edition of the Encyclopaedia Britannica in Edinburgh",
      description:
        "The first modern encyclopaedia is published in Edinburgh. All human knowledge in three volumes. The Scots didn't just invent things: they documented them, explained them and sold them. Marketing was probably invented here too.",
    },
  ],
};
