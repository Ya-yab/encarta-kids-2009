// Microsoft Encarta Kids 2009 — Comprehensive Knowledge & Games Dataset

window.ENCARTA_CATEGORIES = [
  {
    id: 'animals',
    name: 'Animals',
    side: 'left',
    subtitle: 'Mammals, reptiles, ocean life, insects, birds, and dinosaurs!',
    iconImg: 'assets/cat-animals.png',
    linkedGame: 'critter',
    linkedGameLabel: 'Play Critter Corner'
  },
  {
    id: 'science',
    name: 'Science',
    side: 'left',
    subtitle: 'Space, planets, volcanoes, weather, energy, and the human body.',
    iconImg: 'assets/cat-science.png',
    linkedGame: 'science',
    linkedGameLabel: 'Enter Science Zone'
  },
  {
    id: 'sports',
    name: 'Sports and Recreation',
    side: 'left',
    subtitle: 'Ball games, the Olympics, teamwork, and fun outdoor activities.',
    iconImg: 'assets/cat-sports.png',
    linkedGame: 'trivia',
    linkedGameLabel: 'Play Totally Tough Trivia'
  },
  {
    id: 'arts',
    name: 'The Arts',
    side: 'left',
    subtitle: 'Painting, music, sculpture, dance, theater, and great artists.',
    iconImg: 'assets/cat-arts.png',
    linkedGame: 'video',
    linkedGameLabel: 'Watch Sound & Color Demos'
  },
  {
    id: 'reading',
    name: 'Reading and Writing',
    side: 'left',
    subtitle: 'Stories, poetry, libraries, grammar, and building big ideas.',
    iconImg: 'assets/cat-reading.png',
    linkedGame: 'wordplay',
    linkedGameLabel: 'Play Word Play'
  },
  {
    id: 'people',
    name: 'People',
    side: 'right',
    subtitle: 'Inventors, explorers, leaders, scientists, and heroes of history.',
    iconImg: 'assets/cat-people.png',
    linkedGame: 'mindmaze',
    linkedGameLabel: 'Enter MindMaze Castle'
  },
  {
    id: 'places',
    name: 'Places',
    side: 'right',
    subtitle: 'Continents, countries, flags, capitals, mountains, and oceans.',
    iconImg: 'assets/cat-places.png',
    linkedGame: 'world',
    linkedGameLabel: 'Play Where in the World?'
  },
  {
    id: 'history',
    name: 'History',
    side: 'right',
    subtitle: 'Ancient civilizations, castles, inventions, and world timelines.',
    iconImg: 'assets/cat-history.png',
    linkedGame: 'backintime',
    linkedGameLabel: 'Play Back in Time'
  },
  {
    id: 'social',
    name: 'Social Studies',
    side: 'right',
    subtitle: 'Government, communities, citizenship, cultures, and trade.',
    iconSvg: 'social',
    linkedGame: 'grabbag',
    linkedGameLabel: 'Play Grab Bag: Clocks'
  },
  {
    id: 'games',
    name: 'Games and Fun Stuff!',
    side: 'right',
    subtitle: 'Interactive quizzes, MindMaze, Video Vault, Word Play, and more!',
    iconSvg: 'games',
    isGamesHub: true
  }
];

// Rich Kid-Friendly Encyclopedia Articles (27 articles across all 9 categories)
window.ENCARTA_ARTICLES = [
  // ANIMALS
  {
    id: 'tiger',
    cat: 'animals',
    title: 'Tiger',
    emoji: '🐯',
    level: 'Easy',
    summary: 'The largest wild cat on Earth, known for its bold orange-and-black stripes.',
    body: [
      'Tigers are the biggest members of the cat family! Every tiger has a completely unique pattern of black stripes, just like human fingerprints. Those stripes help them hide in tall grass and shady forests when sneaking up on dinner.',
      'Unlike many house cats, tigers LOVE to swim! They often cool off in rivers and lakes on hot days and can swim several miles at a time. Wild tigers live in Asia, from snowy Siberian forests to warm tropical jungles in India.',
      'A tiger’s roar is so powerful that you can hear it nearly 2 miles (3 kilometers) away! Today, wildlife conservationists work hard to protect tigers and their forest habitats so these amazing cats continue to thrive.'
    ],
    didYouKnow: 'Even a tiger’s skin has stripes underneath its fur!',
    facts: [
      ['Group', 'Mammal (Big Cat)'],
      ['Habitat', 'Forests & Grasslands (Asia)'],
      ['Top Speed', '40 mph (64 km/h)'],
      ['Weight', 'Up to 660 lb (300 kg)'],
      ['Diet', 'Carnivore (meat eater)']
    ],
    quiz: { q: 'What is unique about every single tiger?', options: ['Its eye color', 'Its stripe pattern', 'The number of ears', 'Where it sleeps'], a: 1 },
    related: ['elephant', 'penguin', 'trex'],
    game: 'critter'
  },
  {
    id: 'elephant',
    cat: 'animals',
    title: 'African Elephant',
    emoji: '🐘',
    level: 'Easy',
    summary: 'The largest land animal alive today, famous for its trunk and super memory.',
    body: [
      'African elephants are gentle giants that live in family herds led by the oldest female, called the matriarch. Their huge ears aren’t just for listening — they act like built-in fans to cool the elephant’s body in the hot savanna sun!',
      'An elephant’s trunk has over 40,000 muscles and zero bones. They use it like a hand to grab leaves, like a snorkel to breathe underwater, and like a hose to spray cool water or dusty sunscreen over their backs.',
      'Elephants are remarkably smart and can recognize themselves in mirrors, show empathy for family members, and remember water holes from years ago.'
    ],
    didYouKnow: 'Elephants can communicate with low rumbles that travel through the ground and are felt through other elephants’ feet!',
    facts: [
      ['Group', 'Mammal'],
      ['Habitat', 'African Savanna & Forest'],
      ['Weight', 'Up to 13,000 lb (6,000 kg)'],
      ['Lifespan', '60–70 years'],
      ['Diet', 'Herbivore (plants)']
    ],
    quiz: { q: 'How many bones are inside an elephant’s trunk?', options: ['Zero', '12', '48', '106'], a: 0 },
    related: ['tiger', 'ethiopia', 'egypt'],
    game: 'critter'
  },
  {
    id: 'penguin',
    cat: 'animals',
    title: 'Emperor Penguin',
    emoji: '🐧',
    level: 'Easy',
    summary: 'A flightless Antarctic bird that swims like a torpedo and braves freezing winds.',
    body: [
      'Emperor penguins live in Antarctica, the coldest continent on Earth. Even though they have wings, they cannot fly through the air — instead, their flippers are shaped for “flying” gracefully through icy ocean water!',
      'To stay warm in howling blizzards, hundreds of penguins huddle tightly together in a giant circle. They take turns standing on the chilly outside edge and moving into the cozy middle.',
      'After a mother penguin lays a single egg, the father carefully balances it on top of his feet under a warm flap of skin for two whole months while the mother hunts for fish.'
    ],
    didYouKnow: 'Emperor penguins can dive deeper than 1,800 feet (550 meters) and hold their breath for more than 20 minutes!',
    facts: [
      ['Group', 'Bird (Flightless)'],
      ['Habitat', 'Antarctic Coast & Ocean'],
      ['Height', 'Up to 4 feet (1.2 m)'],
      ['Swim Speed', 'Up to 9 mph (15 km/h)'],
      ['Diet', 'Fish, krill & squid']
    ],
    quiz: { q: 'Who keeps the Emperor penguin egg warm during the winter?', options: ['The baby', 'The father', 'A seal', 'A seagull'], a: 1 },
    related: ['tiger', 'water-cycle', 'antarctica'],
    game: 'critter'
  },
  {
    id: 'trex',
    cat: 'animals',
    title: 'Tyrannosaurus Rex',
    emoji: '🦖',
    level: 'Medium',
    summary: 'One of the fiercest dinosaurs of the Cretaceous period with giant jaws.',
    body: [
      'Tyrannosaurus rex — whose name means “tyrant lizard king” — roamed western North America around 68 to 66 million years ago. It stood about 12 feet tall at the hips and stretched roughly 40 feet long from snout to tail tip.',
      'Its skull was nearly 5 feet long, lined with serrated banana-sized teeth strong enough to crunch right through bone. Scientists discovered T. rex also had incredible eyesight and a powerful sense of smell.',
      'Although its front arms looked tiny next to its massive body, each arm was super muscular and could probably lift over 400 pounds!'
    ],
    didYouKnow: 'T. rex’s closest living relatives today are actually birds, like chickens and ostriches!',
    facts: [
      ['Era', 'Late Cretaceous (68–66 MYA)'],
      ['Length', '~40 feet (12 meters)'],
      ['Teeth', 'About 60 sharp teeth'],
      ['Diet', 'Carnivore'],
      ['Fossil Found', 'North America']
    ],
    quiz: { q: 'What does the name “Tyrannosaurus rex” mean?', options: ['Swift lizard', 'Tyrant lizard king', 'Gentle horn giant', 'Sea dragon'], a: 1 },
    related: ['tiger', 'volcanoes', 'pyramids'],
    game: 'backintime'
  },

  // SCIENCE
  {
    id: 'saturn',
    cat: 'science',
    title: 'Saturn',
    emoji: '🪐',
    level: 'Easy',
    summary: 'The ringed jewel of our solar system, made mostly of swirling gas and ice.',
    body: [
      'Saturn is the sixth planet from the Sun and the second largest planet in our solar system, right after Jupiter. It is a “gas giant” made mostly of hydrogen and helium — which means there is no solid ground to stand on!',
      'Its dazzling rings stretch over 175,000 miles wide, yet in many places they are thinner than a football field! The rings are made of billions of sparkling chunks of ice and rock ranging from tiny grains of dust to house-sized boulders.',
      'Saturn spins so fast that a full day there lasts only about 10 hours and 40 minutes, but a single trip around the Sun (one Saturn year) takes 29.5 Earth years!'
    ],
    didYouKnow: 'Saturn is the least dense planet in our solar system — if you had a bathtub big enough, Saturn would float on water!',
    facts: [
      ['Order from Sun', '6th Planet'],
      ['Type', 'Gas Giant'],
      ['Known Moons', '140+ (including Titan!)'],
      ['Day Length', '10.7 Earth hours'],
      ['Year Length', '29.5 Earth years']
    ],
    quiz: { q: 'What are Saturn’s famous rings mostly made of?', options: ['Solid gold', 'Chunks of ice and rock', 'Glowing lava', 'Cloudy cotton'], a: 1 },
    related: ['solar-system', 'earth', 'armstrong'],
    game: 'science'
  },
  {
    id: 'solar-system',
    cat: 'science',
    title: 'The Solar System',
    emoji: '☀️',
    level: 'Easy',
    summary: 'Our cosmic neighborhood: the Sun, 8 orbiting planets, moons, asteroids, and comets.',
    body: [
      'At the center of our solar system sits the Sun, a blazing star containing 99.8% of all the mass in our neighborhood. Its strong gravity holds eight planets in smooth paths called orbits.',
      'The four rocky inner planets closest to the Sun are Mercury, Venus, Earth, and Mars. Beyond the Asteroid Belt lie the four giant outer planets: Jupiter, Saturn, Uranus, and Neptune.',
      'You can remember the planet order with a fun sentence: “My Very Educated Mother Just Served Us Noodles!”'
    ],
    didYouKnow: 'Light from the Sun takes about 8 minutes and 20 seconds to travel 93 million miles and reach Earth!',
    facts: [
      ['Star', 'The Sun'],
      ['Planets', '8 (4 rocky, 4 giant)'],
      ['Largest Planet', 'Jupiter'],
      ['Red Planet', 'Mars'],
      ['Age', '~4.6 billion years']
    ],
    quiz: { q: 'Which planet is the largest in our solar system?', options: ['Mars', 'Earth', 'Jupiter', 'Neptune'], a: 2 },
    related: ['saturn', 'armstrong', 'volcanoes'],
    game: 'science'
  },
  {
    id: 'volcanoes',
    cat: 'science',
    title: 'Volcanoes',
    emoji: '🌋',
    level: 'Medium',
    summary: 'Openings in Earth’s crust where super-hot magma, ash, and gases erupt.',
    body: [
      'Deep beneath our feet, Earth’s mantle is so hot that some rock melts into a thick glowing liquid called magma. When pressure builds up underground, magma forces its way upward through cracks in Earth’s crust.',
      'Once magma bursts out onto the surface, scientists call it lava! Lava can reach temperatures over 2,000°F (1,100°C). As lava cools down, it hardens into dark volcanic rock, slowly building new mountains and even whole islands like Hawaii.',
      'Most of the world’s volcanoes lie around the Pacific Ocean in a huge horseshoe zone nicknamed the “Ring of Fire.”'
    ],
    didYouKnow: 'Olympus Mons on Mars is the tallest volcano in the solar system — nearly three times taller than Mount Everest!',
    facts: [
      ['Inside Earth', 'Magma'],
      ['On Surface', 'Lava'],
      ['Active Volcanoes', '~1,350 worldwide'],
      ['Famous Zone', 'Pacific Ring of Fire'],
      ['Cool Effect', 'Builds rich soil & islands']
    ],
    quiz: { q: 'What do scientists call melted rock AFTER it erupts onto Earth’s surface?', options: ['Granite', 'Lava', 'Magma', 'Quartz'], a: 1 },
    related: ['water-cycle', 'japan', 'human-body'],
    game: 'video'
  },
  {
    id: 'human-body',
    cat: 'science',
    title: 'The Human Body',
    emoji: '🫀',
    level: 'Easy',
    summary: 'An incredible living machine powered by your brain, heart, lungs, and 206 bones.',
    body: [
      'Your body is made of trillions of tiny building blocks called cells that work together like a huge team. Your skeleton of 206 bones gives you shape and protects soft organs like your brain and heart.',
      'Your heart is a super-strong muscle about the size of your fist. It beats around 100,000 times every single day, pumping oxygen-rich blood everywhere from your toes to your eyelids!',
      'Meanwhile, your brain acts as the body’s command center, sending lightning-fast messages through nerves so you can read, kick a soccer ball, dream, and solve puzzles.'
    ],
    didYouKnow: 'Over half of all the bones in your entire body are found in just your hands and feet!',
    facts: [
      ['Adult Bones', '206'],
      ['Heartbeats/Day', '~100,000'],
      ['Control Center', 'Brain'],
      ['Breathing Organs', 'Lungs'],
      ['Largest Organ', 'Skin']
    ],
    quiz: { q: 'How many bones does an adult human skeleton have?', options: ['102', '206', '350', '512'], a: 1 },
    related: ['volcanoes', 'soccer', 'da-vinci'],
    game: 'science'
  },
  {
    id: 'water-cycle',
    cat: 'science',
    title: 'The Water Cycle',
    emoji: '💧',
    level: 'Easy',
    summary: 'How Earth recycles the exact same water again and again through sky, land, and sea.',
    body: [
      'Every drop of water you drink today has been traveling around Earth for billions of years! The Sun powers this endless journey called the water cycle.',
      'First, sunlight warms oceans, lakes, and rivers, turning liquid water into invisible water vapor that rises up (evaporation). High in the chilly sky, the vapor cools into tiny droplets to form clouds (condensation).',
      'When cloud droplets grow heavy, they fall back down as rain, snow, sleet, or hail (precipitation). Water then flows through rivers back into the ocean, ready to start the trip all over again!'
    ],
    didYouKnow: 'About 71% of Earth’s surface is covered in water, and almost 97% of it is salty ocean water.',
    facts: [
      ['Step 1', 'Evaporation (Sun heats water)'],
      ['Step 2', 'Condensation (Clouds form)'],
      ['Step 3', 'Precipitation (Rain & snow)'],
      ['Step 4', 'Collection (Rivers & oceans)'],
      ['Power Source', 'The Sun']
    ],
    quiz: { q: 'Which step of the water cycle forms clouds in the sky?', options: ['Evaporation', 'Condensation', 'Erosion', 'Vibration'], a: 1 },
    related: ['volcanoes', 'penguin', 'solar-system'],
    game: 'video'
  },

  // SPORTS
  {
    id: 'soccer',
    cat: 'sports',
    title: 'Soccer (Football)',
    emoji: '⚽',
    level: 'Easy',
    summary: 'The world’s most popular team sport, played in nearly every country on Earth.',
    body: [
      'Known as “football” in most of the world and “soccer” in the United States and Canada, this fast-moving sport puts two teams of 11 players against each other on a grassy pitch.',
      'Players use their feet, legs, chest, and head to pass and dribble the ball toward the other team’s goal — only the goalkeeper is allowed to use hands inside the penalty box!',
      'Every four years, national teams compete in the FIFA World Cup, watched by billions of fans cheering from every continent.'
    ],
    didYouKnow: 'A classic black-and-white soccer ball has 32 panels: 20 white hexagons and 12 black pentagons!',
    facts: [
      ['Players per Team', '11 (including goalie)'],
      ['Match Length', '90 minutes (two 45-min halves)'],
      ['Big Tournament', 'FIFA World Cup'],
      ['Key Rule', 'No hands for outfield players']
    ],
    quiz: { q: 'How many players from one team are on the field at once in standard soccer?', options: ['5', '9', '11', '15'], a: 2 },
    related: ['olympics', 'basketball', 'brazil'],
    game: 'trivia'
  },
  {
    id: 'basketball',
    cat: 'sports',
    title: 'Basketball',
    emoji: '🏀',
    level: 'Easy',
    summary: 'A bouncy indoor court game invented with peach baskets in 1891!',
    body: [
      'Basketball was invented in 1891 by a Canadian-American gym teacher named James Naismith. He needed an active indoor game for rainy winter days, so he nailed two wooden peach baskets 10 feet high on opposite gym walls!',
      'At first, players had to climb a ladder to pull the ball out after every score until someone cut the bottom out of the baskets. Today, two teams of 5 players dribble, pass, and shoot orange balls through metal hoops with nets.',
      'A shot made inside the big arc counts for 2 points, a long shot from outside the arc scores 3 points, and a free throw scores 1 point.'
    ],
    didYouKnow: 'The first basketball games were played using a soccer ball!',
    facts: [
      ['Invented', '1891 by James Naismith'],
      ['Players per Team', '5 on court'],
      ['Hoop Height', '10 feet (3.05 m)'],
      ['3-Pointer', 'Shot outside the arc']
    ],
    quiz: { q: 'What were the very first basketball hoops made from?', options: ['Steel rings', 'Wooden peach baskets', 'Milk crates', 'Rubber tires'], a: 1 },
    related: ['soccer', 'olympics', 'usa'],
    game: 'backintime'
  },
  {
    id: 'olympics',
    cat: 'sports',
    title: 'The Olympic Games',
    emoji: '🏅',
    level: 'Medium',
    summary: 'A global sports festival uniting athletes from over 200 nations.',
    body: [
      'The very first Olympic Games began nearly 3,000 years ago in ancient Olympia, Greece. Athletes competed in running, jumping, wrestling, and chariot racing to honor their traditions.',
      'The modern Olympics restarted in Athens, Greece in 1896 and now alternate every two years between the Summer Games and the Winter Games.',
      'The famous five interlocking rings (blue, yellow, black, green, and red) stand for the unity of athletes from all inhabited continents around the globe!'
    ],
    didYouKnow: 'The Olympic torch is still lit using mirrors focused on sunlight in ancient Olympia, Greece.',
    facts: [
      ['First Ancient Games', '776 BCE (Greece)'],
      ['Modern Revival', '1896 (Athens)'],
      ['Medals', 'Gold, Silver, Bronze'],
      ['Symbol', '5 interlocking rings']
    ],
    quiz: { q: 'How many interlocking rings appear on the Olympic flag?', options: ['3', '4', '5', '7'], a: 2 },
    related: ['soccer', 'basketball', 'ancient-greece'],
    game: 'trivia'
  },

  // THE ARTS
  {
    id: 'da-vinci',
    cat: 'arts',
    title: 'Leonardo da Vinci',
    emoji: '🎨',
    level: 'Medium',
    summary: 'A brilliant Renaissance painter, inventor, scientist, and curious notebook keeper.',
    body: [
      'Leonardo da Vinci lived in Italy over 500 years ago during a creative era called the Renaissance. He painted two of the most famous artworks in history: the mysterious Mona Lisa and The Last Supper.',
      'Even cooler, Leonardo filled thousands of notebook pages with sketches of flying machines, parachutes, submarines, robot knights, and studies of human anatomy — centuries before those inventions were actually built!',
      'He often wrote his notes backward in mirror writing, so you had to hold a mirror up to read them easily.'
    ],
    didYouKnow: 'Leonardo was left-handed and fascinated by watching birds soar to design his flying gliders.',
    facts: [
      ['Lived', '1452–1519 (Italy)'],
      ['Famous Art', 'Mona Lisa, The Last Supper'],
      ['Era', 'Italian Renaissance'],
      ['Cool Habit', 'Mirror writing']
    ],
    quiz: { q: 'Which famous painting was created by Leonardo da Vinci?', options: ['Starry Night', 'Mona Lisa', 'The Scream', 'Water Lilies'], a: 1 },
    related: ['music-notes', 'painting', 'human-body'],
    game: 'backintime'
  },
  {
    id: 'music-notes',
    cat: 'arts',
    title: 'How Music Works',
    emoji: '🎵',
    level: 'Easy',
    summary: 'Sound waves, rhythm, melody, and instruments turning air vibrations into songs!',
    body: [
      'All music starts with vibrations! When you pluck a guitar string, tap a drum, or sing, tiny ripples move through the air into your ears as sound waves.',
      'Fast vibrations make high-pitched notes (like a flute or squeaking mouse), while slower vibrations make deep, low notes (like a tuba or booming bass drum).',
      'Composers organize sounds using rhythm (the steady beat), melody (the tune you hum), and harmony (different notes played together that sound awesome!).'
    ],
    didYouKnow: 'Orchestra instruments belong to four big families: Strings, Woodwinds, Brass, and Percussion!',
    facts: [
      ['High Notes', 'Fast vibrations'],
      ['Low Notes', 'Slow vibrations'],
      ['Main Elements', 'Beat, Melody, Harmony'],
      ['Families', '4 orchestra groups']
    ],
    quiz: { q: 'What kind of vibrations create a HIGH-pitched musical note?', options: ['No vibrations', 'Slow vibrations', 'Fast vibrations', 'Square vibrations'], a: 2 },
    related: ['da-vinci', 'painting'],
    game: 'video'
  },
  {
    id: 'painting',
    cat: 'arts',
    title: 'Color & Painting',
    emoji: '🖌️',
    level: 'Easy',
    summary: 'Primary colors, mixing palettes, and how artists express feelings with paint.',
    body: [
      'Artists use color like magic! With just three primary paint colors — red, yellow, and blue — painters can mix almost every other hue in the rainbow.',
      'Mix red + yellow to get sunny orange, yellow + blue to get leafy green, and blue + red to get royal purple! These three mixes are called secondary colors.',
      'Warm colors (reds, oranges, yellows) often feel cozy, energetic, or sunny, while cool colors (blues, greens, purples) feel calm, snowy, or mysterious.'
    ],
    didYouKnow: 'Ancient cave painters made red and yellow paint from crushed rocks, charcoal, and clay over 30,000 years ago!',
    facts: [
      ['Primary Colors', 'Red, Yellow, Blue'],
      ['Secondary Colors', 'Orange, Green, Purple'],
      ['Warm Tones', 'Red, Orange, Yellow'],
      ['Cool Tones', 'Blue, Green, Purple']
    ],
    quiz: { q: 'What secondary color do you get by mixing yellow and blue paint?', options: ['Purple', 'Orange', 'Green', 'Pink'], a: 2 },
    related: ['da-vinci', 'music-notes'],
    game: 'wordplay'
  },

  // READING AND WRITING
  {
    id: 'folktales',
    cat: 'reading',
    title: 'Folktales & Fables',
    emoji: '📚',
    level: 'Easy',
    summary: 'Timeless stories passed down aloud from grandparents to kids across the globe.',
    body: [
      'Long before books were printed, families gathered around campfires to share stories aloud. Folktales taught lessons, explained nature, and made listeners laugh.',
      'Fables are short stories where talking animals act like humans to teach a wise moral — like Aesop’s famous race between the speedy Hare and the steady Tortoise (“Slow and steady wins the race!”).',
      'Every culture has its own beloved legends, from Anansi the clever spider in West Africa to Cinderella stories told in over 500 versions worldwide.'
    ],
    didYouKnow: 'A “moral” is the big lesson or piece of wisdom tucked inside a fable.',
    facts: [
      ['Famous Teller', 'Aesop (Ancient Greece)'],
      ['Characters', 'Often talking animals'],
      ['Key Feature', 'Teaches a moral lesson'],
      ['Tradition', 'Shared across all cultures']
    ],
    quiz: { q: 'What is a short story with talking animals that teaches a lesson called?', options: ['A map', 'A fable', 'A recipe', 'A chart'], a: 1 },
    related: ['printing-press', 'libraries'],
    game: 'wordplay'
  },
  {
    id: 'printing-press',
    cat: 'reading',
    title: 'The Printing Press',
    emoji: '📰',
    level: 'Medium',
    summary: 'Johannes Gutenberg’s invention that brought books to millions of readers!',
    body: [
      'Before the 1440s, books in Europe had to be copied out slowly by hand! A single book could take months or even years to finish, making books super rare and expensive.',
      'Around 1440, a German inventor named Johannes Gutenberg created a movable-type printing press. Workers could arrange metal letter stamps into words, roll ink across them, and press hundreds of identical pages per day!',
      'Soon, libraries grew, newspapers appeared, and kids everywhere could finally learn to read using printed books.'
    ],
    didYouKnow: 'Early woodblock printing was actually invented in China and Korea centuries before Gutenberg’s metal press!',
    facts: [
      ['Inventor (Europe)', 'Johannes Gutenberg'],
      ['When', 'Around 1440'],
      ['Big Idea', 'Reusable movable letter type'],
      ['Impact', 'Books became affordable']
    ],
    quiz: { q: 'How were most books in Europe made BEFORE the printing press?', options: ['Downloaded online', 'Copied slowly by hand', 'Typed on phones', 'Carved on ice'], a: 1 },
    related: ['folktales', 'libraries', 'da-vinci'],
    game: 'backintime'
  },
  {
    id: 'libraries',
    cat: 'reading',
    title: 'World Libraries',
    emoji: '🏛️',
    level: 'Easy',
    summary: 'Treasure houses of books, stories, maps, and curious discoveries.',
    body: [
      'A library is like a giant sharing shelf for an entire community! With a free library card, anyone can borrow novels, picture books, comics, science guides, and audiobooks.',
      'One of the most famous ancient libraries was the Great Library of Alexandria in Egypt, which collected hundreds of thousands of papyrus scrolls from sailors and scholars all around the Mediterranean.',
      'Modern libraries also help people explore the internet, listen to story hours, and dive into homework research.'
    ],
    didYouKnow: 'The Library of Congress in Washington, D.C. is the largest library in the world, holding more than 170 million items!',
    facts: [
      ['Ancient Icon', 'Library of Alexandria'],
      ['Largest Today', 'Library of Congress (USA)'],
      ['Cost to Borrow', 'Free with a library card!'],
      ['Systems', 'Dewey Decimal sorting']
    ],
    quiz: { q: 'Which ancient Egyptian city was famous for its Great Library?', options: ['Alexandria', 'Tokyo', 'London', 'Cusco'], a: 0 },
    related: ['folktales', 'printing-press', 'egypt'],
    game: 'wordplay'
  },

  // PEOPLE
  {
    id: 'bolivar',
    cat: 'people',
    title: 'Simón Bolívar',
    emoji: '🎖️',
    level: 'Medium',
    summary: 'The South American leader known as “El Libertador” who helped free six nations.',
    body: [
      'Simón Bolívar was born in Caracas, Venezuela, in 1783. Growing up during a time of big ideas about freedom, he dreamed of uniting and freeing South America from colonial rule.',
      'As a bold military leader and statesman, he led his army on daring marches across the snowy Andes Mountains and helped Venezuela, Colombia, Ecuador, Peru, Panama, and Bolivia gain independence.',
      'Today, the country of Bolivia is named in his honor, and people remember him as “El Libertador” — The Liberator.'
    ],
    didYouKnow: 'Bolívar rode thousands of miles on horseback during his independence campaigns across South America!',
    facts: [
      ['Lived', '1783–1830'],
      ['Nickname', 'El Libertador'],
      ['Born In', 'Caracas, Venezuela'],
      ['Honored By', 'Country of Bolivia']
    ],
    quiz: { q: 'Which South American country is named after Simón Bolívar?', options: ['Brazil', 'Chile', 'Bolivia', 'Uruguay'], a: 2 },
    related: ['brazil', 'government'],
    game: 'mindmaze'
  },
  {
    id: 'armstrong',
    cat: 'people',
    title: 'Neil Armstrong',
    emoji: '👨‍🚀',
    level: 'Easy',
    summary: 'The astronaut who took humanity’s first famous footsteps on the Moon in 1969.',
    body: [
      'On July 20, 1969, millions of people around Earth crowded around their TVs to watch something amazing: Apollo 11 landed safely on the dusty surface of the Moon!',
      'American astronaut Neil Armstrong climbed down the ladder of the Eagle lunar module and stepped onto the Moon, saying: “That’s one small step for man, one giant leap for mankind.”',
      'Along with teammate Buzz Aldrin, he collected Moon rocks, took photographs, and planted a flag. Because the Moon has no wind or rain, astronauts’ footprints are still there today!'
    ],
    didYouKnow: 'Neil Armstrong loved airplanes so much that he earned his pilot’s license before his driver’s license at age 16!',
    facts: [
      ['Historic Date', 'July 20, 1969'],
      ['Mission', 'Apollo 11'],
      ['Teammates', 'Buzz Aldrin & Michael Collins'],
      ['Legacy', '1st person on the Moon']
    ],
    quiz: { q: 'What was the name of the 1969 mission that landed Neil Armstrong on the Moon?', options: ['Apollo 11', 'Voyager 1', 'Saturn 5', 'Explorer 2'], a: 0 },
    related: ['solar-system', 'saturn'],
    game: 'backintime'
  },
  {
    id: 'curie',
    cat: 'people',
    title: 'Marie Curie',
    emoji: '🔬',
    level: 'Medium',
    summary: 'A pioneering scientist who discovered new elements and won two Nobel Prizes.',
    body: [
      'Marie Curie was born in Poland and moved to Paris to study science at a time when very few women were allowed in laboratories. Her curiosity and tireless work led to amazing discoveries about radioactivity.',
      'Working alongside her husband Pierre, she discovered two brand-new chemical elements: polonium (named after her homeland, Poland) and radium.',
      'Marie Curie became the first woman to win a Nobel Prize — and the first person ever to win Nobel Prizes in two different sciences: Physics and Chemistry!'
    ],
    didYouKnow: 'Her discovery of portable X-ray machines helped doctors save thousands of lives during World War I.',
    facts: [
      ['Born', '1867 (Warsaw, Poland)'],
      ['Discovered', 'Polonium & Radium'],
      ['Honors', '2 Nobel Prizes'],
      ['Fields', 'Physics & Chemistry']
    ],
    quiz: { q: 'How many Nobel Prizes did Marie Curie win?', options: ['One', 'Two', 'Three', 'Five'], a: 1 },
    related: ['solar-system', 'human-body'],
    game: 'trivia'
  },

  // PLACES
  {
    id: 'ethiopia',
    cat: 'places',
    title: 'Ethiopia',
    emoji: '🇪🇹',
    level: 'Easy',
    summary: 'An ancient East African nation known as the Land of Origins, coffee, and highlands.',
    body: [
      'Ethiopia sits in the Horn of Africa and is famous for dramatic highlands, ancient rock-hewn churches in Lalibela, and some of the earliest human fossils ever discovered — including the famous skeleton nicknamed Lucy.',
      'Its vibrant capital city, Addis Ababa, means “New Flower” and serves as the headquarters of the African Union.',
      'Ethiopia is also celebrated worldwide as the birthplace of coffee, has its own unique alphabet (Ge’ez script), and even uses a 13-month calendar!'
    ],
    didYouKnow: 'Ethiopia’s Simien Mountains are home to rare wildlife found nowhere else on Earth, like the gelada monkey and Ethiopian wolf!',
    facts: [
      ['Continent', 'Africa'],
      ['Capital', 'Addis Ababa'],
      ['Unique Trait', '13-month calendar'],
      ['Famous For', 'Lalibela churches & coffee']
    ],
    quiz: { q: 'What does the name of Ethiopia’s capital “Addis Ababa” mean?', options: ['Golden River', 'New Flower', 'Tall Mountain', 'Bright Sun'], a: 1 },
    related: ['egypt', 'elephant'],
    game: 'world'
  },
  {
    id: 'egypt',
    cat: 'places',
    title: 'Egypt',
    emoji: '🇪🇬',
    level: 'Easy',
    summary: 'Home of the mighty Nile River, the Sphinx, and the towering Great Pyramids.',
    body: [
      'Egypt connects northeastern Africa with the Middle East. Almost all of its people live near the lush green banks of the Nile — one of the longest rivers on Earth — surrounded by wide golden desert.',
      'Its bustling capital city, Cairo, sits right next to Giza, where the Great Pyramid has stood for over 4,500 years!',
      'Today, Egypt blends ancient wonders with modern cities, colorful markets, and the busy Suez Canal linking the Mediterranean Sea to the Red Sea.'
    ],
    didYouKnow: 'Egypt receives very little rain — Cairo gets less than 1 inch of rain in a whole year!',
    facts: [
      ['Continent', 'Africa'],
      ['Capital', 'Cairo'],
      ['Famous River', 'The Nile'],
      ['Iconic Landmark', 'Great Pyramids of Giza']
    ],
    quiz: { q: 'Which famous river flows through Egypt?', options: ['Amazon', 'Nile', 'Thames', 'Yangtze'], a: 1 },
    related: ['pyramids', 'ethiopia'],
    game: 'world'
  },
  {
    id: 'japan',
    cat: 'places',
    title: 'Japan',
    emoji: '🇯🇵',
    level: 'Easy',
    summary: 'An island nation in East Asia blending bullet trains, cherry blossoms, and origami.',
    body: [
      'Japan is an archipelago — a chain of over 14,000 islands — in the Pacific Ocean. Because it sits along the Ring of Fire, Japan has iconic snowy volcanoes like Mount Fuji.',
      'Known as the “Land of the Rising Sun,” Japan mixes centuries-old traditions like tea ceremonies, kimonos, and paper-folding (origami) with futuristic robotics and super-fast Shinkansen bullet trains!',
      'Its capital, Tokyo, is one of the largest and brightest cities in the world.'
    ],
    didYouKnow: 'Every spring, millions gather in parks across Japan for “hanami” picnics to admire blooming pink cherry blossoms!',
    facts: [
      ['Continent', 'Asia'],
      ['Capital', 'Tokyo'],
      ['Tallest Peak', 'Mount Fuji'],
      ['Famous Crafts', 'Origami, anime, bullet trains']
    ],
    quiz: { q: 'What is the famous snow-capped volcano that towers over Japan?', options: ['Mount Everest', 'Mount Fuji', 'Mount Etna', 'Mount Kilimanjaro'], a: 1 },
    related: ['volcanoes', 'brazil'],
    game: 'world'
  },
  {
    id: 'brazil',
    cat: 'places',
    title: 'Brazil',
    emoji: '🇧🇷',
    level: 'Easy',
    summary: 'South America’s biggest country, home to the vast Amazon rainforest and soccer.',
    body: [
      'Brazil covers nearly half of South America! Its northern region holds most of the giant Amazon rainforest — home to toucans, jaguars, river dolphins, poison dart frogs, and millions of insect species.',
      'Its people speak Portuguese and celebrate music, dancing, and colorful festivals like Carnival. Soccer is woven into everyday life, and Brazil has won the men’s FIFA World Cup a record five times!',
      'Brazil’s modern capital is Brasília, while Rio de Janeiro is famous for sunny beaches and Sugarloaf Mountain.'
    ],
    didYouKnow: 'The Amazon River carries more water into the ocean than the next seven largest rivers combined!',
    facts: [
      ['Continent', 'South America'],
      ['Capital', 'Brasília'],
      ['Language', 'Portuguese'],
      ['Famous Nature', 'Amazon Rainforest']
    ],
    quiz: { q: 'Which language is spoken in Brazil?', options: ['Spanish', 'French', 'Portuguese', 'Italian'], a: 2 },
    related: ['soccer', 'bolivar'],
    game: 'world'
  },

  // HISTORY
  {
    id: 'pyramids',
    cat: 'history',
    title: 'Ancient Egypt & King Tut',
    emoji: '🏺',
    level: 'Easy',
    summary: 'Pharaohs, golden masks, hieroglyphic picture writing, and monumental pyramids.',
    body: [
      'More than 4,500 years ago, ancient Egyptians built towering stone pyramids as grand resting places for their rulers, called pharaohs. The Great Pyramid of Khufu was the tallest human-made structure on Earth for nearly 3,800 years!',
      'Egyptians wrote using colorful picture symbols called hieroglyphs carved on temple walls or painted onto paper made from papyrus reeds.',
      'In 1922, archaeologist Howard Carter opened the hidden tomb of young pharaoh Tutankhamun (“King Tut”), discovering his glittering solid-gold burial mask still gleaming after 3,200 years!'
    ],
    didYouKnow: 'Tutankhamun became pharaoh when he was only about 9 years old!',
    facts: [
      ['Period', '~3100 BCE – 30 BCE'],
      ['Writing', 'Hieroglyphs on papyrus'],
      ['Boy King', 'Tutankhamun (age ~9)'],
      ['Great Pyramid', '~2.3 million stone blocks']
    ],
    quiz: { q: 'What is the ancient Egyptian picture-writing system called?', options: ['Hieroglyphs', 'Morse code', 'Braille', 'Origami'], a: 0 },
    related: ['egypt', 'ancient-greece', 'libraries'],
    game: 'backintime'
  },
  {
    id: 'ancient-greece',
    cat: 'history',
    title: 'Ancient Greece',
    emoji: '🏛️',
    level: 'Medium',
    summary: 'The birthplace of democracy, the Olympic Games, theater, and great thinkers.',
    body: [
      'Over 2,500 years ago, ancient Greece was made up of proud city-states like Athens and Sparta. Athens tried a brand-new idea called democracy — where citizens voted directly on laws and leaders!',
      'Greek storytellers invented dramatic plays in huge outdoor stone theaters, while mathematicians and scientists like Archimedes and Pythagoras uncovered secrets about geometry and levers.',
      'The magnificent Parthenon temple still stands high above Athens today, shining as a symbol of classical architecture.'
    ],
    didYouKnow: 'Our word “democracy” comes from Greek words meaning “rule by the people!”',
    facts: [
      ['Peak Era', '5th Century BCE'],
      ['Big Ideas', 'Democracy, theater, philosophy'],
      ['Famous Temple', 'The Parthenon (Athens)'],
      ['Tradition', 'Started the Olympics']
    ],
    quiz: { q: 'Which ancient Greek city-state pioneered early democracy?', options: ['Sparta', 'Athens', 'Rome', 'Cairo'], a: 1 },
    related: ['olympics', 'government', 'pyramids'],
    game: 'backintime'
  },

  // SOCIAL STUDIES
  {
    id: 'government',
    cat: 'social',
    title: 'How Government Works',
    emoji: '⚖️',
    level: 'Medium',
    summary: 'Rules, voting, leaders, and how communities work together fairly.',
    body: [
      'Just like a soccer game needs rules and a referee to stay fair, towns and countries need a government to keep people safe, build roads and schools, and solve disagreements.',
      'In a democracy, citizens help choose leaders by voting in elections. Many democracies split power into three branches so no single person gets too much control: one makes laws (Legislative), one carries them out (Executive), and one checks that laws are fair (Judicial).',
      'Being a good citizen means following helpful rules, caring for your neighborhood, respecting others, and staying curious about the world!'
    ],
    didYouKnow: 'The U.S. Capitol building’s iconic white dome is where Congress meets to debate and make laws!',
    facts: [
      ['Legislative', 'Makes laws'],
      ['Executive', 'Enforces laws'],
      ['Judicial', 'Judges fairness of laws'],
      ['Citizen Power', 'Voting & helping others']
    ],
    quiz: { q: 'Which branch of government makes the laws?', options: ['Legislative', 'Musical', 'Athletic', 'Botanical'], a: 0 },
    related: ['ancient-greece', 'usa', 'bolivar'],
    game: 'trivia'
  },
  {
    id: 'usa',
    cat: 'social',
    title: 'United States of America',
    emoji: '🇺🇸',
    level: 'Easy',
    summary: 'A large North American nation made up of 50 states and diverse cultures.',
    body: [
      'The United States spans from the Atlantic Ocean all the way to the Pacific Ocean, plus Alaska and sunny Hawaii! Its capital city is Washington, D.C., home to the White House and the U.S. Capitol.',
      'The American flag has 13 red-and-white stripes (for the original 13 colonies) and 50 white stars on a blue corner (one for every state!).',
      'National parks like the Grand Canyon and Yellowstone protect geysers, giant redwood trees, bison, and bald eagles.'
    ],
    didYouKnow: 'The U.S. Constitution, written in 1787, is the oldest written national constitution still in active use!',
    facts: [
      ['Capital', 'Washington, D.C.'],
      ['States', '50'],
      ['Flag Stars', '50 white stars'],
      ['Landmark', 'U.S. Capitol & Statue of Liberty']
    ],
    quiz: { q: 'What do the 50 stars on the United States flag represent?', options: ['50 rivers', '50 states', '50 holidays', '50 presidents'], a: 1 },
    related: ['government', 'armstrong', 'basketball'],
    game: 'world'
  },
  {
    id: 'world-clocks',
    cat: 'social',
    title: 'Time Zones Around the World',
    emoji: '🕒',
    level: 'Easy',
    summary: 'Why it can be sunny lunchtime in London while kids in Tokyo are fast asleep!',
    body: [
      'As Earth spins completely around once every 24 hours, sunlight shines on different sides of the globe. When the Sun shines directly over one country, it is nighttime on the opposite side of the planet!',
      'To keep clocks matching daylight, the world is divided into 24 main time zones — roughly one for every hour of the day. If you fly east across time zones, you set your watch ahead; fly west, and you turn it back!',
      'The starting line for global time is called the Prime Meridian, running right through Greenwich in London, England.'
    ],
    didYouKnow: 'All of China uses just ONE single time zone even though it stretches across five natural sun zones!',
    facts: [
      ['Main Zones', '24 worldwide'],
      ['Earth Spin', '1 rotation = 24 hours'],
      ['Starting Line', 'Prime Meridian (Greenwich)'],
      ['Cool Game', 'Try Grab Bag: What Time Is It?']
    ],
    quiz: { q: 'How many hours does it take Earth to spin around completely once?', options: ['12 hours', '24 hours', '30 hours', '60 hours'], a: 1 },
    related: ['solar-system', 'japan', 'ethiopia'],
    game: 'grabbag'
  }
];

// Dictionary Words (Encarta Kids World English Dictionary)
window.ENCARTA_DICTIONARY = [
  { word: 'Asteroid', pos: 'noun', def: 'A rocky object floating in space that orbits the Sun, smaller than a planet.', ex: 'Most asteroids live in a giant ring between Mars and Jupiter.' },
  { word: 'Biography', pos: 'noun', def: 'The true story of a real person’s life written by someone else.', ex: 'I read a biography about Marie Curie for my science project.' },
  { word: 'Camouflage', pos: 'noun', def: 'Colors or patterns that help an animal blend into its surroundings.', ex: 'A tiger’s stripes act as camouflage in tall jungle grass.' },
  { word: 'Carnivore', pos: 'noun', def: 'An animal that mainly eats meat.', ex: 'T. rex and tigers are both powerful carnivores.' },
  { word: 'Condensation', pos: 'noun', def: 'When cooling water vapor turns back into tiny liquid water drops.', ex: 'Condensation high in the sky creates fluffy white clouds.' },
  { word: 'Continent', pos: 'noun', def: 'One of the seven huge landmasses on Earth.', ex: 'Ethiopia and Egypt are both countries on the continent of Africa.' },
  { word: 'Democracy', pos: 'noun', def: 'A form of government where citizens vote to choose leaders and laws.', ex: 'Ancient Athens was one of the first cities to try democracy.' },
  { word: 'Ecosystem', pos: 'noun', def: 'All the living things and non-living environment working together in one place.', ex: 'A pond, a coral reef, and a rainforest are each an ecosystem.' },
  { word: 'Equator', pos: 'noun', def: 'An imaginary line circling the middle of Earth halfway between the poles.', ex: 'Places near the equator usually stay warm all year long.' },
  { word: 'Evaporation', pos: 'noun', def: 'When liquid water warms up and turns into invisible gas (water vapor).', ex: 'Puddles disappear after rain because of evaporation.' },
  { word: 'Fable', pos: 'noun', def: 'A short story, often with talking animals, that teaches a wise lesson.', ex: 'The Tortoise and the Hare is a classic fable.' },
  { word: 'Fossil', pos: 'noun', def: 'The hardened remains or footprint of a plant or animal from long ago.', ex: 'Scientists study dinosaur fossils to learn how they lived.' },
  { word: 'Gravity', pos: 'noun', def: 'The invisible force that pulls objects toward each other and keeps us on Earth.', ex: 'The Sun’s gravity holds all eight planets in orbit.' },
  { word: 'Habitat', pos: 'noun', def: 'The natural home where a plant or animal lives, eats, and stays safe.', ex: 'Icy oceans and snow make up a penguin’s habitat.' },
  { word: 'Herbivore', pos: 'noun', def: 'An animal that eats only plants, leaves, fruits, or grasses.', ex: 'Elephants are huge herbivores that snack on leaves all day.' },
  { word: 'Hieroglyph', pos: 'noun', def: 'A picture symbol used in the ancient Egyptian writing system.', ex: 'Archaeologists decoded hieroglyphs carved on temple walls.' },
  { word: 'Lava', pos: 'noun', def: 'Hot melted rock that erupts onto Earth’s surface from a volcano.', ex: 'Cooling lava hardened into black rocky slopes.' },
  { word: 'Magma', pos: 'noun', def: 'Super-hot melted rock stored deep underground before it erupts.', ex: 'Magma pushes upward through cracks inside a volcano.' },
  { word: 'Mammal', pos: 'noun', def: 'A warm-blooded animal with hair or fur that feeds milk to its babies.', ex: 'Dogs, whales, bats, and humans are all mammals.' },
  { word: 'Melody', pos: 'noun', def: 'A sequence of musical notes that forms a catchy tune.', ex: 'She hummed the happy melody of the song all afternoon.' },
  { word: 'Orbit', pos: 'noun', def: 'The curved path one object in space takes around another.', ex: 'Earth completes one full orbit around the Sun every year.' },
  { word: 'Origami', pos: 'noun', def: 'The Japanese art of folding flat paper into cool shapes without cutting.', ex: 'We learned to fold a paper crane in origami class.' },
  { word: 'Pharaoh', pos: 'noun', def: 'A king or ruler of ancient Egypt.', ex: 'Tutankhamun became a pharaoh when he was just nine.' },
  { word: 'Precipitation', pos: 'noun', def: 'Water falling from clouds to Earth as rain, snow, sleet, or hail.', ex: 'Winter precipitation covered the mountains in thick snow.' },
  { word: 'Renaissance', pos: 'noun', def: 'A period in Europe (1300s–1600s) bursting with new art and science ideas.', ex: 'Leonardo da Vinci was a star inventor of the Renaissance.' },
  { word: 'Rhythm', pos: 'noun', def: 'A regular repeating beat or pattern in music and poetry.', ex: 'Everyone clapped along to the lively drum rhythm.' },
  { word: 'Satellite', pos: 'noun', def: 'A natural moon or machine that orbits around a planet.', ex: 'Weather satellites help forecast storms from space.' },
  { word: 'Timeline', pos: 'noun', def: 'A visual line that shows events arranged in the order they happened.', ex: 'Our history timeline starts with the pyramids and ends today.' },
  { word: 'Time Zone', pos: 'noun', def: 'A region of Earth where clocks are all set to the same standard time.', ex: 'When it is noon in London, it is night in Tokyo’s time zone.' },
  { word: 'Volcano', pos: 'noun', def: 'A mountain or opening in Earth’s crust where magma, ash, and gas escape.', ex: 'Mount Fuji in Japan is a famous cone-shaped volcano.' }
];

// Atlas / Where in the World Countries (with SVG flag renderer specs + map coordinates on 1000x500 equirectangular)
window.ENCARTA_COUNTRIES = [
  { id: 'us', name: 'United States', capital: 'Washington, D.C.', continent: 'North America', x: 225, y: 185, flag: 'us', fact: 'Has 50 states and the world’s largest library!' },
  { id: 'ca', name: 'Canada', capital: 'Ottawa', continent: 'North America', x: 220, y: 120, flag: 'ca', fact: 'Second-largest country by area, famous for maple leaves.' },
  { id: 'mx', name: 'Mexico', capital: 'Mexico City', continent: 'North America', x: 205, y: 235, flag: 'mx', fact: 'Home to ancient Mayan pyramids and vibrant music.' },
  { id: 'br', name: 'Brazil', capital: 'Brasília', continent: 'South America', x: 345, y: 315, flag: 'br', fact: 'Holds most of the huge Amazon rainforest.' },
  { id: 'ar', name: 'Argentina', capital: 'Buenos Aires', continent: 'South America', x: 315, y: 405, flag: 'ar', fact: 'Home to the tall Andes Mountains and soccer greats.' },
  { id: 'uk', name: 'United Kingdom', capital: 'London', continent: 'Europe', x: 485, y: 145, flag: 'uk', fact: 'Prime Meridian (0° longitude) runs right through Greenwich!' },
  { id: 'fr', name: 'France', capital: 'Paris', continent: 'Europe', x: 500, y: 175, flag: 'fr', fact: 'Famous for the Eiffel Tower, art museums, and croissants.' },
  { id: 'it', name: 'Italy', capital: 'Rome', continent: 'Europe', x: 528, y: 188, flag: 'it', fact: 'Shaped like a boot and home to the ancient Colosseum.' },
  { id: 'de', name: 'Germany', capital: 'Berlin', continent: 'Europe', x: 525, y: 154, flag: 'de', fact: 'Known for castles, music composers, and the printing press.' },
  { id: 'es', name: 'Spain', capital: 'Madrid', continent: 'Europe', x: 482, y: 192, flag: 'es', fact: 'Famous for colorful architecture and flamenco dancing.' },
  { id: 'eg', name: 'Egypt', capital: 'Cairo', continent: 'Africa', x: 572, y: 222, flag: 'eg', fact: 'Home to the Nile River and the Great Pyramids.' },
  { id: 'et', name: 'Ethiopia', capital: 'Addis Ababa', continent: 'Africa', x: 602, y: 266, flag: 'et', fact: 'Land of Origins, ancient Lalibela churches, and coffee!' },
  { id: 'ke', name: 'Kenya', capital: 'Nairobi', continent: 'Africa', x: 600, y: 292, flag: 'ke', fact: 'Famous for safaris, lions, elephants, and fast runners.' },
  { id: 'za', name: 'South Africa', capital: 'Pretoria', continent: 'Africa', x: 560, y: 382, flag: 'za', fact: 'Has three capital cities and amazing ocean wildlife.' },
  { id: 'in', name: 'India', capital: 'New Delhi', continent: 'Asia', x: 702, y: 240, flag: 'in', fact: 'Home to the Taj Mahal, Bengal tigers, and over a billion people.' },
  { id: 'cn', name: 'China', capital: 'Beijing', continent: 'Asia', x: 772, y: 198, flag: 'cn', fact: 'Home to giant pandas and the Great Wall of China.' },
  { id: 'jp', name: 'Japan', capital: 'Tokyo', continent: 'Asia', x: 848, y: 196, flag: 'jp', fact: 'Island country of Mount Fuji, cherry blossoms, and origami.' },
  { id: 'au', name: 'Australia', capital: 'Canberra', continent: 'Oceania', x: 838, y: 368, flag: 'au', fact: 'Home to kangaroos, koalas, and the Great Barrier Reef.' }
];

// Simple Crisp SVG Flag Generator for Atlas & Where in the World?
window.renderFlagSVG = function(code, w = 64, h = 42) {
  const s = (inner) => `<svg width="${w}" height="${h}" viewBox="0 0 60 40" style="border-radius:4px;border:1px solid rgba(0,0,0,0.2);display:block;">${inner}</svg>`;
  const flags = {
    us: s(`<rect width="60" height="40" fill="#fff"/>${[0,1,2,3,4,5,6].map(i=>`<rect y="${i*6.15}" width="60" height="3.1" fill="#c92434"/>`).join('')}<rect width="26" height="21.5" fill="#1d3c7a"/><g fill="#fff"><circle cx="6" cy="5" r="1.4"/><circle cx="13" cy="5" r="1.4"/><circle cx="20" cy="5" r="1.4"/><circle cx="9.5" cy="10.5" r="1.4"/><circle cx="16.5" cy="10.5" r="1.4"/><circle cx="6" cy="16" r="1.4"/><circle cx="13" cy="16" r="1.4"/><circle cx="20" cy="16" r="1.4"/></g>`),
    ca: s(`<rect width="60" height="40" fill="#fff"/><rect width="15" height="40" fill="#d8202c"/><rect x="45" width="15" height="40" fill="#d8202c"/><path d="M30 8 L33 16 L39 14 L36 21 L41 24 L33 25 L31 32 L29 32 L27 25 L19 24 L24 21 L21 14 L27 16 Z" fill="#d8202c"/>`),
    mx: s(`<rect width="20" height="40" fill="#007a3d"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce1126"/><circle cx="30" cy="20" r="5" fill="#8b5a2b"/>`),
    br: s(`<rect width="60" height="40" fill="#009c3b"/><polygon points="30,5 54,20 30,35 6,20" fill="#ffdf00"/><circle cx="30" cy="20" r="8" fill="#002776"/><path d="M22.5 18 Q30 16 37.5 22" stroke="#fff" stroke-width="1.8" fill="none"/>`),
    ar: s(`<rect width="60" height="13.3" fill="#74acdf"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.7" width="60" height="13.3" fill="#74acdf"/><circle cx="30" cy="20" r="4.5" fill="#f6b40e"/>`),
    uk: s(`<rect width="60" height="40" fill="#012169"/><path d="M0 0 L60 40 M60 0 L0 40" stroke="#fff" stroke-width="7"/><path d="M0 0 L60 40 M60 0 L0 40" stroke="#c8102e" stroke-width="3.5"/><path d="M30 0 V40 M0 20 H60" stroke="#fff" stroke-width="10"/><path d="M30 0 V40 M0 20 H60" stroke="#c8102e" stroke-width="6"/>`),
    fr: s(`<rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef4135"/>`),
    it: s(`<rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce2b37"/>`),
    de: s(`<rect width="60" height="13.3" fill="#111"/><rect y="13.3" width="60" height="13.4" fill="#dd0000"/><rect y="26.7" width="60" height="13.3" fill="#ffce00"/>`),
    es: s(`<rect width="60" height="10" fill="#c60b1e"/><rect y="10" width="60" height="20" fill="#ffc400"/><rect y="30" width="60" height="10" fill="#c60b1e"/><rect x="13" y="15" width="7" height="10" rx="2" fill="#c60b1e"/>`),
    eg: s(`<rect width="60" height="13.3" fill="#ce1126"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.7" width="60" height="13.3" fill="#111"/><circle cx="30" cy="20" r="3.6" fill="#c09300"/>`),
    et: s(`<rect width="60" height="13.3" fill="#078930"/><rect y="13.3" width="60" height="13.4" fill="#fcdd09"/><rect y="26.7" width="60" height="13.3" fill="#da121a"/><circle cx="30" cy="20" r="7.5" fill="#0f47af"/><polygon points="30,13.5 32,18.5 37,18.5 33,21.5 34.5,26 30,23.2 25.5,26 27,21.5 23,18.5 28,18.5" fill="none" stroke="#fcdd09" stroke-width="1.3"/>`),
    ke: s(`<rect width="60" height="12" fill="#111"/><rect y="12" width="60" height="2" fill="#fff"/><rect y="14" width="60" height="12" fill="#bb0000"/><rect y="26" width="60" height="2" fill="#fff"/><rect y="28" width="60" height="12" fill="#006600"/><ellipse cx="30" cy="20" rx="4.5" ry="9" fill="#bb0000" stroke="#fff" stroke-width="1"/>`),
    za: s(`<rect width="60" height="16" fill="#e03c31"/><rect y="24" width="60" height="16" fill="#001489"/><path d="M0 0 L28 20 L0 40" stroke="#fff" stroke-width="10" fill="none"/><path d="M0 16 H60 V24 H0" fill="#fff"/><path d="M0 0 L26 20 L0 40" stroke="#007749" stroke-width="7" fill="none"/><rect y="17.5" width="60" height="5" fill="#007749"/><polygon points="0,7 17,20 0,33" fill="#ffb81c"/><polygon points="0,10 12,20 0,30" fill="#111"/>`),
    in: s(`<rect width="60" height="13.3" fill="#ff9933"/><rect y="13.3" width="60" height="13.4" fill="#fff"/><rect y="26.7" width="60" height="13.3" fill="#138808"/><circle cx="30" cy="20" r="5" fill="none" stroke="#000080" stroke-width="1.2"/><circle cx="30" cy="20" r="1.5" fill="#000080"/>`),
    cn: s(`<rect width="60" height="40" fill="#de2910"/><polygon points="12,6 14,12 20,12 15,16 17,22 12,18 7,22 9,16 4,12 10,12" fill="#ffde00"/><circle cx="24" cy="7" r="1.6" fill="#ffde00"/><circle cx="27" cy="12" r="1.6" fill="#ffde00"/><circle cx="26" cy="18" r="1.6" fill="#ffde00"/><circle cx="22" cy="22" r="1.6" fill="#ffde00"/>`),
    jp: s(`<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="10.5" fill="#bc002d"/>`),
    au: s(`<rect width="60" height="40" fill="#00008b"/><rect width="26" height="20" fill="#012169"/><path d="M0 0 L26 20 M26 0 L0 20" stroke="#fff" stroke-width="3"/><path d="M13 0 V20 M0 10 H26" stroke="#fff" stroke-width="5"/><path d="M13 0 V20 M0 10 H26" stroke="#c8102e" stroke-width="2.6"/><circle cx="44" cy="12" r="2.2" fill="#fff"/><circle cx="50" cy="20" r="2.2" fill="#fff"/><circle cx="44" cy="30" r="2.2" fill="#fff"/><circle cx="37" cy="21" r="2" fill="#fff"/><circle cx="14" cy="30" r="3.4" fill="#fff"/>`)
  };
  return flags[code] || s(`<rect width="60" height="40" fill="#ddd"/>`);
};

// Timeline Events (for Encarta Timeline & Back in Time game)
window.ENCARTA_TIMELINE = [
  { year: -66000000, label: '66 Million BCE', title: 'Dinosaurs Like T. Rex Roam Earth', emoji: '🦖', desc: 'Tyrannosaurus rex ruled late Cretaceous forests.' },
  { year: -2560, label: '2560 BCE', title: 'Great Pyramid of Giza Built', emoji: '🏜️', desc: 'Ancient Egyptians construct the monumental tomb for Pharaoh Khufu.' },
  { year: -1323, label: '1323 BCE', title: 'King Tutankhamun’s Golden Mask', emoji: '🏺', desc: 'The famous boy pharaoh is buried with dazzling treasures.' },
  { year: -776, label: '776 BCE', title: 'First Ancient Olympic Games', emoji: '🏛️', desc: 'Athletes gather in Olympia, Greece to race and compete.' },
  { year: -221, label: '221 BCE', title: 'Great Wall of China Expanded', emoji: '🧱', desc: 'Dynasties link defensive walls stretching across northern China.' },
  { year: 1440, label: '1440 CE', title: 'Gutenberg’s Printing Press', emoji: '📰', desc: 'Books can finally be printed quickly for everyone to read.' },
  { year: 1503, label: '1503 CE', title: 'Da Vinci Begins the Mona Lisa', emoji: '🎨', desc: 'The world’s most famous Renaissance portrait begins.' },
  { year: 1819, label: '1819 CE', title: 'Bolívar Crosses the Andes', emoji: '🎖️', desc: 'Simón Bolívar leads armies toward South American independence.' },
  { year: 1891, label: '1891 CE', title: 'Basketball Is Invented', emoji: '🏀', desc: 'James Naismith hangs two peach baskets in a gym.' },
  { year: 1903, label: '1903 CE', title: 'Wright Brothers’ First Flight', emoji: '✈️', desc: 'Powered human flight takes off at Kitty Hawk!' },
  { year: 1969, label: '1969 CE', title: 'First Humans Walk on the Moon', emoji: '👨‍🚀', desc: 'Neil Armstrong steps out of Apollo 11 onto lunar dust.' },
  { year: 1993, label: '1993 CE', title: 'Microsoft Encarta Launches', emoji: '💿', desc: 'Multimedia digital encyclopedias bring learning to home PCs!' }
];

// Critter Corner Animal Data
window.ENCARTA_ANIMALS_GAME = [
  { id: 'tiger', name: 'Tiger', emoji: '🐯', habitat: 'jungle', clue: 'I have unique orange-and-black stripes and I love to swim!' },
  { id: 'elephant', name: 'Elephant', emoji: '🐘', habitat: 'savanna', clue: 'My trunk has 40,000 muscles and I live in wise family herds.' },
  { id: 'penguin', name: 'Penguin', emoji: '🐧', habitat: 'polar', clue: 'I huddle with friends in Antarctica and swim like a rocket.' },
  { id: 'camel', name: 'Camel', emoji: '🐪', habitat: 'desert', clue: 'I store energy-rich fat in my hump and walk across sandy dunes.' },
  { id: 'dolphin', name: 'Dolphin', emoji: '🐬', habitat: 'ocean', clue: 'I am a smart swimming mammal that clicks and whistles.' },
  { id: 'toucan', name: 'Toucan', emoji: '🦜', habitat: 'jungle', clue: 'My bright colorful beak helps me reach tropical canopy fruit.' },
  { id: 'polarbear', name: 'Polar Bear', emoji: '🐻‍❄️', habitat: 'polar', clue: 'My thick white fur keeps me cozy on Arctic sea ice.' },
  { id: 'giraffe', name: 'Giraffe', emoji: '🦒', habitat: 'savanna', clue: 'I am the tallest land animal and munch leaves from acacia treetops.' },
  { id: 'octopus', name: 'Octopus', emoji: '🐙', habitat: 'ocean', clue: 'I have 8 clever arms, 3 hearts, and can squirt ink!' },
  { id: 'scorpion', name: 'Desert Scorpion', emoji: '🦂', habitat: 'desert', clue: 'I hide under warm desert rocks and even glow under UV light!' },
  { id: 'monkey', name: 'Spider Monkey', emoji: '🐒', habitat: 'jungle', clue: 'I swing through rainforest trees using my tail like an extra hand.' },
  { id: 'lion', name: 'African Lion', emoji: '🦁', habitat: 'savanna', clue: 'We live in groups called prides across sunny grassy plains.' }
];

window.ENCARTA_HABITATS = [
  { id: 'jungle', name: 'Rainforest / Jungle', emoji: '🌴' },
  { id: 'savanna', name: 'African Savanna', emoji: '🌾' },
  { id: 'polar', name: 'Polar Ice', emoji: '🧊' },
  { id: 'desert', name: 'Hot Desert', emoji: '🏜️' },
  { id: 'ocean', name: 'Deep Ocean', emoji: '🌊' }
];

// Word Play Word Bank
window.ENCARTA_WORDS = [
  { word: 'SATURN', cat: 'Science', clue: 'Ringed gas giant planet', articleId: 'saturn' },
  { word: 'TIGER', cat: 'Animals', clue: 'Largest striped wild cat', articleId: 'tiger' },
  { word: 'PYRAMID', cat: 'History', clue: 'Ancient stone tomb in Egypt', articleId: 'pyramids' },
  { word: 'VOLCANO', cat: 'Science', clue: 'Mountain that erupts hot lava', articleId: 'volcanoes' },
  { word: 'PENGUIN', cat: 'Animals', clue: 'Swimming bird of Antarctica', articleId: 'penguin' },
  { word: 'ORIGAMI', cat: 'The Arts', clue: 'Japanese art of paper folding', articleId: 'japan' },
  { word: 'SOCCER', cat: 'Sports', clue: 'World sport with 11 players per side', articleId: 'soccer' },
  { word: 'MELODY', cat: 'The Arts', clue: 'The hummable tune of a song', articleId: 'music-notes' },
  { word: 'LIBRARY', cat: 'Reading', clue: 'Place to borrow free books', articleId: 'libraries' },
  { word: 'ETHIOPIA', cat: 'Places', clue: 'Land of Origins in East Africa', articleId: 'ethiopia' },
  { word: 'GRAVITY', cat: 'Science', clue: 'Force keeping planets in orbit', articleId: 'solar-system' },
  { word: 'FOSSIL', cat: 'History', clue: 'Ancient plant or dino print in rock', articleId: 'trex' },
  { word: 'OLYMPICS', cat: 'Sports', clue: 'Global games with 5 rings', articleId: 'olympics' },
  { word: 'FABLE', cat: 'Reading', clue: 'Short story with a moral lesson', articleId: 'folktales' },
  { word: 'RAINBOW', cat: 'The Arts', clue: 'Colorful arc after rain and sun', articleId: 'painting' }
];

// Icky and Scary Pictures Gallery
window.ENCARTA_ICKY = [
  { id: 'dungbeetle', name: 'Dung Beetle', emoji: '🪲', eww: 96, tag: 'Gross but Helpful!', closeup: 'Super-strong shiny armor roller', fact: 'Dung beetles can roll balls of poop over 1,000 times their own body weight — and they even navigate by the Milky Way!' },
  { id: 'tarantula', name: 'Giant Tarantula', emoji: '🕷️', eww: 90, tag: 'Hairy Creepy-Crawly', closeup: 'Eight furry legs & tiny eyes', fact: 'Despite looking spooky, most tarantulas are shy and their bite is usually no worse than a bee sting!' },
  { id: 'anglerfish', name: 'Deep-Sea Anglerfish', emoji: '🐡', eww: 88, tag: 'Glowing Ocean Monster', closeup: 'Built-in glowing fishing rod', fact: 'Living miles beneath the waves in pitch blackness, anglerfish dangle a glowing bacteria lure right above their giant teeth!' },
  { id: 'cockroach', name: 'Madagascar Hissing Cockroach', emoji: '🪳', eww: 94, tag: 'Noisy Bug!', closeup: 'Air-powered hiss from its sides', fact: 'Instead of hissing from its mouth, it pushes air through tiny breathing holes called spiracles!' },
  { id: 'flytrap', name: 'Venus Flytrap', emoji: '🪴', eww: 75, tag: 'Meat-Eating Plant', closeup: 'Trigger hairs inside pink jaws', fact: 'If an unlucky bug bumps two trigger hairs within 20 seconds, this plant snaps shut like a trap in under a second!' },
  { id: 'slime', name: 'Slime Mold', emoji: '🦠', eww: 92, tag: 'Brain-Free Solver', closeup: 'Bright yellow creeping blob', fact: 'It’s not a plant, animal, or fungus — yet yellow slime mold can solve mazes to find oatmeal!' },
  { id: 'hagfish', name: 'Slime-Making Hagfish', emoji: '🐍', eww: 99, tag: 'Eww Champion!', closeup: 'Buckets of instant goo', fact: 'When scared, one tiny hagfish can turn an entire bucket of ocean water into thick stretchy slime in seconds!' },
  { id: 'bat', name: 'Vampire Bat', emoji: '🦇', eww: 82, tag: 'Night Flyer', closeup: 'Heat-sensing tiny nose', fact: 'They share food with hungry friends in their cave — talk about surprising teamwork!' }
];

// Huge Trivia Bank for MindMaze & Totally Tough Trivia (linked to Encarta articles!)
window.ENCARTA_TRIVIA = [
  { cat: 'Animals', q: 'Which wild cat has a unique stripe pattern even on its skin?', options: ['Lion', 'Tiger', 'Cheetah', 'Jaguar'], a: 1, articleId: 'tiger' },
  { cat: 'Animals', q: 'How many muscles are inside an elephant’s trunk?', options: ['About 400', 'About 4,000', 'Over 40,000', 'Just 12'], a: 2, articleId: 'elephant' },
  { cat: 'Animals', q: 'Who keeps the Emperor penguin egg warm during the icy winter?', options: ['The mother', 'The father', 'A sea lion', 'An albatross'], a: 1, articleId: 'penguin' },
  { cat: 'Animals', q: 'What is the closest living relative to Tyrannosaurus rex today?', options: ['Crocodiles', 'Frogs', 'Birds', 'Whales'], a: 2, articleId: 'trex' },
  { cat: 'Science', q: 'Which planet in our solar system would float if placed in a giant bathtub?', options: ['Mars', 'Saturn', 'Venus', 'Mercury'], a: 1, articleId: 'saturn' },
  { cat: 'Science', q: 'What is the largest planet in our solar system?', options: ['Earth', 'Neptune', 'Jupiter', 'Saturn'], a: 2, articleId: 'solar-system' },
  { cat: 'Science', q: 'Melted rock AFTER it erupts onto Earth’s surface is called:', options: ['Magma', 'Lava', 'Basalt', 'Ash'], a: 1, articleId: 'volcanoes' },
  { cat: 'Science', q: 'How many bones does an adult human skeleton have?', options: ['150', '206', '280', '412'], a: 1, articleId: 'human-body' },
  { cat: 'Science', q: 'Which step of the water cycle forms clouds in the sky?', options: ['Evaporation', 'Condensation', 'Collection', 'Melting'], a: 1, articleId: 'water-cycle' },
  { cat: 'Science', q: 'Where is Olympus Mons, the tallest volcano in the solar system?', options: ['Earth', 'Venus', 'Mars', 'Jupiter'], a: 2, articleId: 'volcanoes' },
  { cat: 'Sports', q: 'What did James Naismith nail up as the very first basketball hoops?', options: ['Metal rings', 'Wooden peach baskets', 'Buckets', 'Straw hats'], a: 1, articleId: 'basketball' },
  { cat: 'Sports', q: 'How many interlocking rings appear on the Olympic flag?', options: ['Three', 'Four', 'Five', 'Six'], a: 2, articleId: 'olympics' },
  { cat: 'Sports', q: 'How many players from one team play on the field in standard soccer?', options: ['7', '9', '11', '13'], a: 2, articleId: 'soccer' },
  { cat: 'The Arts', q: 'Who painted the mysterious Mona Lisa?', options: ['Picasso', 'Leonardo da Vinci', 'Van Gogh', 'Monet'], a: 1, articleId: 'da-vinci' },
  { cat: 'The Arts', q: 'What secondary color do you get from mixing yellow and blue?', options: ['Orange', 'Purple', 'Green', 'Brown'], a: 2, articleId: 'painting' },
  { cat: 'The Arts', q: 'What kind of air vibrations make a high-pitched musical note?', options: ['Slow', 'Fast', 'Frozen', 'Tiny'], a: 1, articleId: 'music-notes' },
  { cat: 'Reading', q: 'What is a short story with talking animals that teaches a moral called?', options: ['Biography', 'Fable', 'Atlas', 'Index'], a: 1, articleId: 'folktales' },
  { cat: 'Reading', q: 'Who built Europe’s famous movable-type printing press around 1440?', options: ['Archimedes', 'Gutenberg', 'Galileo', 'Columbus'], a: 1, articleId: 'printing-press' },
  { cat: 'Reading', q: 'Which ancient Egyptian city was famous for its Great Library?', options: ['Alexandria', 'Cairo', 'Luxor', 'Giza'], a: 0, articleId: 'libraries' },
  { cat: 'People', q: 'Which South American country is named after Simón Bolívar?', options: ['Peru', 'Colombia', 'Bolivia', 'Chile'], a: 2, articleId: 'bolivar' },
  { cat: 'People', q: 'What Apollo mission landed Neil Armstrong on the Moon in 1969?', options: ['Apollo 7', 'Apollo 11', 'Apollo 13', 'Apollo 17'], a: 1, articleId: 'armstrong' },
  { cat: 'People', q: 'Marie Curie became the first person to win Nobel Prizes in how many sciences?', options: ['Two', 'Three', 'Four', 'One'], a: 0, articleId: 'curie' },
  { cat: 'Places', q: 'What does Ethiopia’s capital name “Addis Ababa” mean?', options: ['High Hill', 'New Flower', 'Bright Sun', 'Blue River'], a: 1, articleId: 'ethiopia' },
  { cat: 'Places', q: 'Which major river flows through Egypt?', options: ['Amazon', 'Nile', 'Danube', 'Volga'], a: 1, articleId: 'egypt' },
  { cat: 'Places', q: 'What iconic snow-capped volcano stands in Japan?', options: ['Mount Fuji', 'Mount Blanc', 'Mount Kenya', 'Vesuvius'], a: 0, articleId: 'japan' },
  { cat: 'Places', q: 'What is the main language spoken in Brazil?', options: ['Spanish', 'Portuguese', 'Italian', 'Dutch'], a: 1, articleId: 'brazil' },
  { cat: 'History', q: 'About how old was King Tutankhamun when he became pharaoh?', options: ['5 years old', '9 years old', '19 years old', '35 years old'], a: 1, articleId: 'pyramids' },
  { cat: 'History', q: 'Which ancient Greek city pioneered early democracy?', options: ['Sparta', 'Athens', 'Crete', 'Troy'], a: 1, articleId: 'ancient-greece' },
  { cat: 'Social Studies', q: 'Which branch of government makes the laws?', options: ['Judicial', 'Executive', 'Legislative', 'Postal'], a: 2, articleId: 'government' },
  { cat: 'Social Studies', q: 'How many hours does Earth take to spin completely around once?', options: ['12', '24', '36', '48'], a: 1, articleId: 'world-clocks' }
];
