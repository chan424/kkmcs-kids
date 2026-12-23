import { W } from './util.js';
// Topic cards: word|picture|one simple spoken fact
export const TOPICS = {
  senses: W(`eyes|👀|We see with our eyes.;ears|👂|We hear with our ears.;nose|👃|We smell with our nose.;tongue|👅|We taste with our tongue.;skin|✋|We feel with our skin.`),
  body: W(`brain|🧠|The brain helps us think.;heart|🫀|The heart pumps blood.;bones|🦴|Bones make our body strong.;teeth|🦷|Teeth help us chew food.;legs|🦵|Legs help us walk and run.;hands|🙌|Hands help us hold things.;lungs|🫁|Lungs help us breathe.`),
  wild: W(`lion|🦁|The lion roars loudly.;tiger|🐯|The tiger is the national animal of India.;elephant|🐘|The elephant is the biggest animal on land.;giraffe|🦒|The giraffe has a very long neck.;zebra|🦓|The zebra has black and white stripes.;monkey|🐵|Monkeys love to climb trees.;bear|🐻|Bears love honey.;deer|🦌|The deer runs very fast.`),
  farm: W(`cow|🐄|The cow gives us milk.;hen|🐔|The hen lays eggs.;goat|🐐|The goat eats leaves.;sheep|🐑|Sheep give us wool.;horse|🐴|The horse can run fast.;duck|🦆|Ducks swim in the pond.;ox|🐂|The ox helps the farmer.;dog|🐕|The dog guards our house.`),
  sea: W(`fish|🐟|Fish breathe under water.;whale|🐳|The whale is the biggest animal of all.;octopus|🐙|The octopus has eight arms.;crab|🦀|The crab walks sideways.;dolphin|🐬|Dolphins are very clever.;turtle|🐢|The turtle has a hard shell.;shark|🦈|The shark has sharp teeth.`),
  birds: W(`peacock|🦚|The peacock is the national bird of India.;parrot|🦜|The parrot can copy our words.;owl|🦉|The owl is awake at night.;crow|🐦‍⬛|The crow is black.;eagle|🦅|The eagle flies very high.;penguin|🐧|The penguin cannot fly but it swims well.;swan|🦢|The swan has a long white neck.`),
  insects: W(`ant|🐜|Ants work together.;bee|🐝|Bees make honey.;butterfly|🦋|A butterfly was once a caterpillar.;mosquito|🦟|Mosquito bites can make us sick.;spider|🕷️|A spider has eight legs.;ladybird|🐞|A ladybird has spots.;snail|🐌|The snail carries its home.`),
  fruits: W(`mango|🥭|The mango is the national fruit of India.;banana|🍌|Bananas give us energy.;apple|🍎|Apples keep us healthy.;grapes|🍇|Grapes grow in bunches.;orange|🍊|Oranges have vitamin C.;watermelon|🍉|Watermelon is full of water.;coconut|🥥|Coconuts grow on tall trees.;pineapple|🍍|Pineapple has spiky skin.`),
  vegetables: W(`carrot|🥕|Carrots grow under the ground.;potato|🥔|Potatoes grow under the ground.;tomato|🍅|Tomatoes are red and juicy.;onion|🧅|Cutting onions makes us cry.;corn|🌽|Corn has yellow seeds.;brinjal|🍆|Brinjal is purple.;chilli|🌶️|Chillies are hot and spicy.;peas|🫛|Peas grow in pods.`),
  plants: W(`seed|🌰|A plant grows from a seed.;leaf|🍃|Leaves make food for the plant.;flower|🌸|Flowers turn into fruits.;tree|🌳|Trees give us shade and clean air.;sun|🌞|Plants need sunlight.;water|💧|Plants need water.;lotus|🪷|The lotus is the national flower of India.`),
  land: W(`car|🚗|A car runs on the road.;bus|🚌|A bus carries many people.;train|🚂|A train runs on tracks.;bicycle|🚲|We pedal a bicycle.;auto|🛺|An auto has three wheels.;truck|🚚|A truck carries heavy things.;tractor|🚜|A tractor works on the farm.`),
  fly: W(`plane|✈️|A plane flies in the sky.;helicopter|🚁|A helicopter has spinning blades.;rocket|🚀|A rocket goes to space.;boat|⛵|A boat sails on water.;ship|🚢|A ship is a very big boat.;ambulance|🚑|An ambulance takes sick people to hospital.;fire engine|🚒|A fire engine helps put out fires.`),
  helpers: W(`doctor|👩‍⚕️|A doctor makes us well.;teacher|👩‍🏫|A teacher helps us learn.;farmer|👨‍🌾|A farmer grows our food.;police|👮|The police keep us safe.;firefighter|👨‍🚒|A firefighter puts out fires.;cook|👨‍🍳|A cook makes tasty food.;soldier|💂|A soldier guards our country.;mechanic|👨‍🔧|A mechanic repairs vehicles.`),
  places: W(`school|🏫|We learn at school.;hospital|🏥|We go to hospital when we are sick.;post office|🏤|We send letters from the post office.;bank|🏦|We keep money safe in a bank.;shop|🏪|We buy things at a shop.;park|🏞️|We play in the park.;airport|🛫|Planes fly from the airport.;farm|🚜|Food grows on a farm.`),
  weather: W(`sunny|🌞|On a sunny day we wear a cap.;rainy|🌧️|On a rainy day we use an umbrella.;windy|🌬️|On a windy day we fly kites.;cloudy|☁️|Clouds cover the sun on a cloudy day.;stormy|⛈️|Stay inside when it is stormy.;rainbow|🌈|A rainbow has seven colours.`),
  sky: W(`sun|🌞|The sun gives us light and heat.;moon|🌙|The moon shines at night.;stars|⭐|Stars twinkle at night.;earth|🌍|We live on the planet Earth.;rocket|🚀|Astronauts travel in a rocket.;astronaut|👨‍🚀|An astronaut works in space.`),
  india: W(`flag|#flag|The flag of India has three colours and a blue wheel.;tiger|🐯|Our national animal is the tiger.;peacock|🦚|Our national bird is the peacock.;lotus|🪷|Our national flower is the lotus.;mango|🥭|Our national fruit is the mango.;banyan|🌳|Our national tree is the banyan.;rupee|💵|Our money is called the rupee.`),
  festivals: W(`Diwali|🪔|We light lamps on Diwali.;Holi|🎨|We play with colours on Holi.;Eid|🌙|People share sweets and hugs on Eid.;Christmas|🎄|We decorate a tree at Christmas.;Sankranti|🪁|We fly kites on Sankranti.;Independence Day|#flag|We celebrate Independence Day on the fifteenth of August.;Birthday|🎂|We cut a cake on our birthday.`),
  music: W(`drum|🥁|We beat a drum.;guitar|🎸|A guitar has strings.;violin|🎻|We play the violin with a bow.;trumpet|🎺|We blow a trumpet.;piano|🎹|A piano has black and white keys.;bell|🔔|A bell goes ding dong.;flute|🪈|We blow a flute.`),
  sports: W(`cricket|🏏|Cricket is played with a bat and a ball.;football|⚽|We kick a football.;hockey|🏑|Hockey is played with a stick.;badminton|🏸|Badminton uses a shuttlecock.;chess|♟️|Chess is played on a board.;swimming|🏊|We swim in a pool.;kabaddi|🤼|Kabaddi is a game from India.`),
  home: W(`clock|🕒|A clock tells the time.;fridge|🧊|A fridge keeps food cold.;bed|🛏️|We sleep on a bed.;broom|🧹|A broom sweeps the floor.;umbrella|☂️|An umbrella keeps us dry.;telephone|☎️|We talk on a telephone.;television|📺|We watch television.;computer|💻|We learn on a computer.`),
};
// question|picture|right|wrong|wrong
const Q = (s) => s.trim().split('\n').map((l) => { const [q, e, a, x, y] = l.trim().split('|'); return { q, e, a, x: [x, y] }; });
export const QUIZ = {
  senses: Q(`What do we use to see?||👀|👂|👃\nWhat do we use to hear?||👂|👅|👀\nWhat do we use to smell a flower?|🌸|👃|👂|✋\nWhat do we use to taste ice cream?|🍨|👅|👀|👂\nHow many eyes do you have?||2|1|4\nHow many fingers are on one hand?|✋|5|3|10\nWhat helps us think?||🧠|🦶|👂\nWhat helps us chew food?||🦷|👃|👁️`),
  homes: Q(`Who lives in a nest?|🪺|🐦|🐟|🐄\nWho lives in water?|🌊|🐟|🐔|🐒\nWho lives in a web?|🕸️|🕷️|🐝|🐸\nWho lives in the desert?|🏜️|🐫|🐧|🐳\nWho lives on the ice?|🧊|🐧|🐫|🦁\nWho lives on a farm?|🚜|🐄|🦈|🐅\nWho lives in a hive?|🍯|🐝|🐜|🐢\nWho lives in the jungle?|🌲|🐯|🐳|🐓`),
  babies: Q(`Whose baby is the chick?|🐥|🐔|🐄|🐶\nWhose baby is the puppy?|🐶|🐕|🐱|🦁\nWhose baby is the calf?|🐮|🐄|🐑|🐴\nWhose baby is the kitten?|🐱|🐈|🐕|🐰\nWhose baby is the lamb?|🐑|🐏|🐐|🐂\nWho was once a caterpillar?|🐛|🦋|🐜|🐝\nWho was once a tadpole?|💧|🐸|🐟|🦆`),
  gives: Q(`Who gives us milk?|🥛|🐄|🦁|🐒\nWho gives us eggs?|🥚|🐔|🐕|🐴\nWho gives us honey?|🍯|🐝|🦋|🐜\nWho gives us wool?|🧶|🐑|🐘|🐍\nWhat gives us fruit?|🍎|🌳|🪨|🚗\nWhat gives us light in the day?||🌞|🌙|🪨`),
  helpers: Q(`Who helps us when we are sick?|🤒|👩‍⚕️|👨‍🌾|👨‍🍳\nWho grows our food?|🌾|👨‍🌾|👮|👩‍🏫\nWho puts out fires?|🔥|👨‍🚒|👩‍⚕️|👨‍🍳\nWho teaches us at school?|🏫|👩‍🏫|👨‍🔧|💂\nWho repairs the car?|🚗|👨‍🔧|👩‍🏫|👨‍🌾\nWhere do we go to learn?|🎒|🏫|🏥|🏦\nWhere do sick people go?|🤒|🏥|🏪|🏫\nWhere do we keep money safe?|💰|🏦|🏞️|🏥`),
  vehicles: Q(`Which one flies in the sky?|☁️|✈️|🚌|🚢\nWhich one sails on water?|🌊|🚢|🚂|🚗\nWhich one runs on tracks?|🛤️|🚂|🚌|✈️\nWhich one helps put out fires?|🔥|🚒|🚚|🚲\nWhich one takes sick people to hospital?|🏥|🚑|🚜|🛺\nWhich one goes to space?|🌌|🚀|🚁|⛵\nHow many wheels does an auto have?|🛺|3|2|4\nHow many wheels does a bicycle have?|🚲|2|3|4`),
  safety: Q(`Which light means stop?|🚦|🔴|🟢|🔵\nWhich light means go?|🚦|🟢|🔴|🟣\nWhat do we wear on a bike?|🏍️|⛑️|👗|🧦\nWhere do we cross the road?|🛣️|on the zebra crossing|between cars|with eyes shut\nCan we touch fire?|🔥|No, never|Yes|Only once\nWho should give us medicine?|💊|our parents|our friends|the cat\nWhat should you do if you are lost?|😟|ask the police|hide|go with a stranger\nWhat should we wear in a car?|🚗|a seat belt|a crown|a blanket`),
  habits: Q(`What do we do before eating?|🍽️|wash hands|sleep|run\nHow many times a day should we brush our teeth?|🦷|2|0|9\nWhere do we throw rubbish?|🍌|🗑️|🛏️|🎒\nWhat do we say when we get a gift?|🎁|Thank you|Go away|Nothing\nWhat do we say when we make a mistake?|😔|Sorry|Hurray|Good night\nWhat do we say when we ask for something?|🙋|Please|No|Bye\nWhat helps us clean our hands?|✋|🧼|🍫|🖍️\nHow do we keep our body strong?|💪|play and eat well|watch TV all day|never sleep`),
  feelings: Q(`Who is happy?||😀|😢|😡\nWho is sad?||😢|😂|😴\nWho is angry?||😡|😊|😴\nWho is surprised?||😮|😴|😢\nWho is sleepy?||😴|😀|😡\nYour friend is crying. What can you do?|😭|give a hug|laugh|run away\nYou feel angry. What can help?|😡|take slow breaths|hit someone|break a toy\nYou got a new toy. How do you feel?|🧸|😀|😢|😡`),
  weather: Q(`What do we use in the rain?|🌧️|☂️|🕶️|🪁\nWhat do we wear when it is cold?|❄️|🧥|👙|🩴\nWhat do we eat to feel cool in summer?|🌞|🍨|🍲|☕\nHow many colours are in a rainbow?|🌈|7|3|10\nWhat do we fly on a windy day?|🌬️|🪁|🧱|🛏️\nWhich season is the hottest?|🥵|summer|winter|rainy season\nIn which season do we use umbrellas most?|☂️|rainy season|winter|summer`),
  sky: Q(`What do we see in the sky at night?||🌙|🌞|🌈\nWhat gives us light and heat?||🌞|⭐|🌙\nWhere do we live?||🌍|🌙|🌞\nWhere does the sun rise?|🌅|in the east|in the west|in the north\nWhere does the sun set?|🌇|in the west|in the east|in the south\nWho travels to space?|🚀|👨‍🚀|👨‍🌾|👮`),
  india: Q(`What is the national animal of India?|#flag|🐯|🐘|🐴\nWhat is the national bird of India?|#flag|🦚|🦜|🦢\nWhat is the national flower of India?|#flag|🪷|🌹|🌻\nWhat is the national fruit of India?|#flag|🥭|🍎|🍌\nWhat is the capital of India?|#flag|New Delhi|Mumbai|Chennai\nWhat is the capital of Telangana?|🏙️|Hyderabad|Kolkata|Jaipur\nWhat is the capital of Andhra Pradesh?|🏙️|Amaravati|Hyderabad|Bengaluru\nWhat is our money called?|💵|rupee|dollar|pound\nWhich colour is at the top of our flag?|#flag|saffron|green|blue\nWhat is in the middle of our flag?|#flag|a blue wheel|a star|a moon`),
  festivals: Q(`When do we light lamps?|🪔|Diwali|Holi|Christmas\nWhen do we play with colours?|🎨|Holi|Eid|Diwali\nWhen do we decorate a tree?|🎄|Christmas|Sankranti|Holi\nWhen do many people fly kites?|🪁|Sankranti|Christmas|Diwali\nWhen is Independence Day?|#flag|15 August|26 January|14 November\nWhen is Republic Day?|#flag|26 January|15 August|2 October\nWhen is Children's Day?|🧒|14 November|15 August|1 April`),
  leaders: Q(`Who is called the Father of the Nation?|#flag|Mahatma Gandhi|Sachin Tendulkar|Tenali Raman\nWho was the first Prime Minister of India?|#flag|Jawaharlal Nehru|A. P. J. Abdul Kalam|Rakesh Sharma\nWho was the first Indian to go to space?|🚀|Rakesh Sharma|Mahatma Gandhi|Jawaharlal Nehru\nWho was called the Missile Man of India?|🚀|A. P. J. Abdul Kalam|Rabindranath Tagore|Sachin Tendulkar\nWho wrote our national anthem?|🎵|Rabindranath Tagore|Rakesh Sharma|Mahatma Gandhi`),
  water: Q(`Which one needs water to live?||🌱|🪨|🧸\nWhat should we do after washing hands?|🚰|close the tap|leave it open|break it\nWhere does rain come from?|🌧️|☁️|🪨|🏠\nWhat does water become when it is very cold?|💧|🧊|🔥|🍞\nHow do we save water?|💧|use only what we need|play with the tap|waste it`),
  count: Q(`How many days are in a week?|📅|7|5|10\nHow many months are in a year?|🗓️|12|7|10\nHow many legs does a spider have?|🕷️|8|6|4\nHow many legs does a cow have?|🐄|4|2|6\nHow many legs does a hen have?|🐔|2|4|3\nHow many legs does an ant have?|🐜|6|8|4\nHow many arms does an octopus have?|🐙|8|5|2\nHow many players are in a cricket team?|🏏|11|5|20\nHow many letters are in the English alphabet?|🔤|26|20|10`),
};
// two baskets
export const SORTS = {
  living: ['Living', 'Not living', ['🐶', '🌳', '🐟', '🐦', '🌸', '🐘'], ['🪨', '🚗', '🪑', '⚽', '📖', '🔑']],
  landwater: ['Lives on land', 'Lives in water', ['🐘', '🦁', '🐴', '🐐', '🐵', '🦒'], ['🐟', '🐳', '🐙', '🦈', '🐬', '🐡']],
  canfly: ['Can fly', 'Cannot fly', ['🦅', '🦋', '🐝', '✈️', '🚁', '🦜'], ['🐘', '🚗', '🐢', '🐍', '🚂', '🐶']],
  fruitveg: ['Fruits', 'Vegetables', ['🥭', '🍌', '🍇', '🍎', '🍍', '🍉'], ['🥕', '🥔', '🧅', '🍆', '🥦', '🌽']],
  daynight: ['Day', 'Night', ['🌞', '🏫', '🌻', '🌅', '🕶️'], ['🌙', '⭐', '🦉', '😴', '🌃']],
  hotcold: ['Hot', 'Cold', ['🔥', '☕', '🌞', '🍲', '♨️'], ['🧊', '🍨', '❄️', '⛄', '🍦']],
  healthy: ['Eat every day', 'Eat sometimes', ['🥕', '🍎', '🥛', '🍚', '🥚', '🍌'], ['🍫', '🍭', '🍟', '🍩', '🍬', '🥤']],
  clothes: ['Summer', 'Winter', ['👕', '🕶️', '🩳', '🩴', '👒'], ['🧥', '🧣', '🧤', '🧦', '🧶']],
  inout: ['Indoors', 'Outdoors', ['🛏️', '📺', '🛋️', '♟️', '🛁'], ['🌳', '🚲', '🏏', '🪁', '⛰️']],
  farmwild: ['Farm animals', 'Wild animals', ['🐄', '🐔', '🐐', '🐑', '🦆', '🐴'], ['🦁', '🐯', '🐻', '🦓', '🦒', '🐺']],
  roadsky: ['On the road', 'In the sky', ['🚗', '🚌', '🚲', '🚚', '🛺'], ['✈️', '🚁', '🚀', '🪂', '🎈']],
  goodbad: ['Good habit', 'Not a good habit', ['Brush teeth', 'Share toys', 'Say thank you', 'Wash hands', 'Help at home'], ['Waste water', 'Throw rubbish', 'Shout at people', 'Skip breakfast', 'Hit others']],
};
// things in order: what comes first → last
export const STEPS = [
  { q: 'How does a plant grow? Put the pictures in order.', s: ['🌰', '🌱', '🪴', '🌳'] },
  { q: 'How does a hen grow? Put the pictures in order.', s: ['🥚', '🐣', '🐥', '🐔'] },
  { q: 'How do people grow? Put the pictures in order.', s: ['👶', '👦', '👨', '👴'] },
  { q: 'How does a butterfly grow? Put the pictures in order.', s: ['🥚', '🐛', '🦋'] },
  { q: 'Put the day in order, from morning to night.', s: ['🌅', '🌞', '🌇', '🌙'] },
  { q: 'What do we do in the morning? Put them in order.', s: ['😴', '🪥', '🍽️', '🏫'] },
  { q: 'Put them in order from small to big.', s: ['🐜', '🐭', '🐕', '🐘'] },
  { q: 'Put them in order from slow to fast.', s: ['🐌', '🚶', '🚗', '🚀'] },
];
export const DAYS = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
export const MONTHS = 'January February March April May June July August September October November December'.split(' ');
export const COLOURS = [['red', '#D7263D'], ['yellow', '#FFC21A'], ['green', '#1E9E5A'], ['blue', '#2B5BD7'], ['orange', '#FF8A1F'], ['purple', '#8A3FC4'], ['pink', '#FF7DB3'], ['brown', '#8a5a33'], ['black', '#1d1b26'], ['white', '#ffffff']];
export const MIX = [['red', 'yellow', 'orange'], ['blue', 'yellow', 'green'], ['red', 'blue', 'purple'], ['red', 'white', 'pink']];
