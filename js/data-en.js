import { W } from './util.js';
export const LETTERS = W(`A|🍎|apple;B|⚽|ball;C|🐱|cat;D|🐶|dog;E|🥚|egg;F|🐟|fish;G|🐐|goat;H|🏠|house;I|🍨|ice cream;J|🧃|juice;K|🪁|kite;L|🦁|lion;M|🥭|mango
N|👃|nose;O|🍊|orange;P|🦜|parrot;Q|👸|queen;R|🐰|rabbit;S|🌞|sun;T|🐯|tiger;U|☂️|umbrella;V|🎻|violin;W|⌚|watch;X|🩻|x-ray;Y|🪀|yo-yo;Z|🦓|zebra`);
export const SOUNDS = W(`ant|🐜;apple|🍎;bee|🐝;ball|⚽;car|🚗;cat|🐱;dog|🐶;duck|🦆;egg|🥚;elephant|🐘;fish|🐟;fox|🦊;goat|🐐;grapes|🍇;hat|🎩;hen|🐔;insect|🐞;igloo|🧊
jug|🏺;jeans|👖;kite|🪁;key|🔑;lion|🦁;lemon|🍋;mango|🥭;monkey|🐵;nose|👃;nest|🪺;orange|🍊;owl|🦉;pig|🐷;parrot|🦜;queen|👸;rabbit|🐰;ring|💍;sun|🌞;snake|🐍;tiger|🐯;train|🚂
umbrella|☂️;violin|🎻;van|🚐;watch|⌚;whale|🐳;yo-yo|🪀;zebra|🦓`).filter((x) => x.w !== 'igloo' && x.w !== 'jug');
export const CVC = {
  a: W(`cat|🐱;bat|🦇;hat|🎩;van|🚐;bag|👜;man|👨;map|🗺️;pan|🍳;rat|🐀;cap|🧢;tap|🚰;can|🥫`),
  e: W(`hen|🐔;pen|🖊️;bed|🛏️;net|🥅;leg|🦵;ten|🔟;web|🕸️;egg|🥚;gem|💎;red|🔴`),
  i: W(`pig|🐷;pin|📌;six|6️⃣;bin|🗑️;kid|🧒;lip|👄;win|🏆;mix|🥣;fin|🦈;milk|🥛`),
  o: W(`dog|🐶;box|📦;fox|🦊;log|🪵;ox|🐂;pot|🍲;hot|🔥;sock|🧦;lock|🔒;rock|🪨`),
  u: W(`sun|🌞;bus|🚌;cup|☕;bug|🐛;nut|🥜;hut|🛖;tub|🛁;run|🏃;duck|🦆;drum|🥁`),
};
export const PHONICS = {
  sh: W(`ship|🚢;fish|🐟;shell|🐚;sheep|🐑;shoe|👟;shirt|👕;brush|🖌️;shark|🦈`),
  ch: W(`chair|🪑;cheese|🧀;cherry|🍒;chick|🐥;lunch|🍱;beach|🏖️;chess|♟️;peach|🍑`),
  th: W(`three|3️⃣;bath|🛀;tooth|🦷;thumb|👍;path|🛤️;thread|🧵`),
  ee: W(`tree|🌳;bee|🐝;sheep|🐑;queen|👸;feet|👣;sleep|😴;green|🟢;cheese|🧀`),
  oo: W(`moon|🌙;spoon|🥄;boot|👢;broom|🧹;book|📖;tooth|🦷;wood|🪵;food|🍛`),
  ai: W(`train|🚂;rain|🌧️;snail|🐌;tail|🐕;nail|💅;mail|✉️`),
  oa: W(`boat|⛵;goat|🐐;coat|🧥;soap|🧼;road|🛣️;toast|🍞`),
  ar: W(`car|🚗;star|⭐;shark|🦈;jar|🫙;farm|🚜;card|🃏`),
  ow: W(`cow|🐄;owl|🦉;crown|👑;flower|🌸;town|🏘️;brown|🟤`),
  'a-e': W(`cake|🍰;snake|🐍;whale|🐳;plate|🍽️;game|🎮;plane|✈️`),
  'i-e': W(`kite|🪁;bike|🚲;five|5️⃣;nine|9️⃣;ice|🧊;smile|😀`),
  'o-e': W(`rose|🌹;nose|👃;bone|🦴;home|🏠;globe|🌍;phone|📱`),
};
export const THEMES = {
  Animals: W(`lion|🦁;tiger|🐯;monkey|🐵;rabbit|🐰;horse|🐴;camel|🐫;bear|🐻;deer|🦌;zebra|🦓;frog|🐸`),
  Fruits: W(`mango|🥭;banana|🍌;grapes|🍇;apple|🍎;orange|🍊;lemon|🍋;melon|🍉;cherry|🍒;peach|🍑;kiwi|🥝`),
  Vegetables: W(`potato|🥔;tomato|🍅;onion|🧅;carrot|🥕;corn|🌽;garlic|🧄;chilli|🌶️;brinjal|🍆;pea|🫛`),
  'My body': W(`eye|👁️;ear|👂;nose|👃;hand|✋;leg|🦵;foot|🦶;tooth|🦷;lips|👄;tongue|👅`),
  'My family': W(`father|👨;mother|👩;baby|👶;boy|👦;girl|👧;grandpa|👴;grandma|👵`),
  Food: W(`rice|🍚;milk|🥛;bread|🍞;egg|🥚;cake|🍰;honey|🍯;juice|🧃;curry|🍛;cheese|🧀`),
  Clothes: W(`shirt|👕;shoes|👟;cap|🧢;socks|🧦;coat|🧥;saree|🥻;frock|👗;gloves|🧤;jeans|👖`),
  School: W(`book|📖;pen|🖊️;pencil|✏️;bag|🎒;ruler|📏;chair|🪑;school|🏫;crayon|🖍️;clock|🕒`),
  Vehicles: W(`car|🚗;bus|🚌;train|🚂;boat|⛵;ship|🚢;bike|🚲;truck|🚚;auto|🛺;plane|✈️`),
  Home: W(`door|🚪;bed|🛏️;chair|🪑;lamp|🪔;window|🪟;key|🔑;spoon|🥄;broom|🧹;mirror|🪞`),
  Nature: W(`tree|🌳;leaf|🍃;flower|🌸;sun|🌞;moon|🌙;star|⭐;cloud|☁️;rain|🌧️;river|🏞️;hill|⛰️`),
};
// Sight words, each with a sentence to meet it in
const S = (s) => s.trim().split('\n').map((l) => { const [w, x] = l.trim().split('|'); return { w, x }; });
export const SIGHT = [
  S(`the|The sun is hot.\nis|This is my bag.\nI|I am happy.\na|I see a cat.\nmy|My cap is red.\nand|I like tea and milk.\ncan|I can run.\nsee|I see the moon.\nto|I go to school.\nwe|We play ball.`),
  S(`you|You are my friend.\nit|It is a big tree.\nin|The fish is in the pond.\nup|Look up at the sky.\ngo|We go to the park.\nlook|Look at the bird.\nbig|The elephant is big.\nlittle|I have a little puppy.\ncome|Come and play with me.\nfor|This gift is for you.`),
  S(`he|He has a kite.\nshe|She can sing.\nwas|It was a sunny day.\nsaid|Mother said yes.\nhave|I have two hands.\nlike|I like mangoes.\nthis|This is my house.\nthey|They are my friends.\nwith|I play with my sister.\nare|You are kind.`),
  S(`what|What is your name?\nwhere|Where is my shoe?\nwho|Who is at the door?\nwant|I want some water.\nplease|Please give me a pencil.\neat|We eat rice.\ngood|You are a good boy.\nnew|I have a new bag.\nnow|Let us go now.\nout|The cat ran out.`),
  S(`some|I ate some grapes.\nthere|There is a bird on the tree.\nunder|The dog is under the bed.\nwill|I will help you.\nall|All the stars shine.\nate|He ate a banana.\nblack|The crow is black.\nwhite|Milk is white.\nmust|We must wash our hands.\nwell|She sings well.`),
  S(`after|I play after school.\nagain|Say it again.\nevery|I brush my teeth every day.\ngive|Give me the ball.\nhelp|I help my mother.\nknow|I know your name.\nlive|Fish live in water.\nold|My grandpa is old.\nthank|Thank you for the book.\nwalk|We walk to school.`),
];
export const RHYMES = [['cat|🐱', 'hat|🎩', 'bat|🦇', 'rat|🐀'], ['pen|🖊️', 'hen|🐔', 'ten|🔟'], ['fox|🦊', 'box|📦', 'ox|🐂'], ['sun|🌞', 'run|🏃'], ['log|🪵', 'dog|🐶'], ['cake|🍰', 'snake|🐍'], ['moon|🌙', 'spoon|🥄'], ['bee|🐝', 'tree|🌳', 'three|3️⃣', 'key|🔑'], ['nose|👃', 'rose|🌹'], ['goat|🐐', 'boat|⛵', 'coat|🧥'], ['car|🚗', 'star|⭐', 'jar|🫙'], ['king|🤴', 'ring|💍'], ['bug|🐛', 'hug|🤗'], ['sock|🧦', 'lock|🔒', 'clock|🕒', 'rock|🪨'], ['rain|🌧️', 'train|🚂'], ['van|🚐', 'man|👨', 'pan|🍳', 'can|🥫']].map((g) => W(g.join(';')));
export const PLURALS = [['cat', 'cats', '🐱'], ['dog', 'dogs', '🐶'], ['ball', 'balls', '⚽'], ['book', 'books', '📖'], ['car', 'cars', '🚗'], ['star', 'stars', '⭐'], ['egg', 'eggs', '🥚'], ['tree', 'trees', '🌳'], ['cup', 'cups', '☕'], ['bird', 'birds', '🐦'], ['bus', 'buses', '🚌'], ['box', 'boxes', '📦'], ['fox', 'foxes', '🦊'], ['mango', 'mangoes', '🥭'], ['tomato', 'tomatoes', '🍅'], ['baby', 'babies', '👶'], ['tooth', 'teeth', '🦷'], ['foot', 'feet', '🦶'], ['man', 'men', '👨'], ['mouse', 'mice', '🐭']];
export const AN = [['apple', '🍎'], ['egg', '🥚'], ['orange', '🍊'], ['umbrella', '☂️'], ['ant', '🐜'], ['elephant', '🐘'], ['owl', '🦉'], ['ice cream', '🍨'], ['ox', '🐂'], ['onion', '🧅'], ['eye', '👁️'], ['ear', '👂']];
export const A_ = [['ball', '⚽'], ['cat', '🐱'], ['dog', '🐶'], ['kite', '🪁'], ['book', '📖'], ['mango', '🥭'], ['tree', '🌳'], ['bus', '🚌'], ['lion', '🦁'], ['house', '🏠'], ['star', '⭐'], ['fish', '🐟']];
export const OPPOSITES = [['big', 'small', '🐘', '🐜'], ['hot', 'cold', '🔥', '🧊'], ['happy', 'sad', '😀', '😢'], ['day', 'night', '🌞', '🌙'], ['fast', 'slow', '🐆', '🐢'], ['up', 'down', '⬆️', '⬇️'], ['old', 'young', '👴', '👶'], ['open', 'shut', '📖', '📕'], ['wet', 'dry', '🌧️', '🏜️'], ['boy', 'girl', '👦', '👧'], ['full', 'empty', '🥛', '🥣'], ['yes', 'no', '✅', '❌'], ['asleep', 'awake', '😴', '😃'], ['loud', 'quiet', '📢', '🤫'], ['stop', 'go', '🛑', '🟢'], ['left', 'right', '⬅️', '➡️']];
export const NOUNS = { Person: W(`doctor|👩‍⚕️;farmer|👨‍🌾;baby|👶;teacher|👩‍🏫;girl|👧;king|🤴;police|👮;cook|👨‍🍳`), Animal: W(`cow|🐄;lion|🦁;hen|🐔;fish|🐟;monkey|🐵;camel|🐫;frog|🐸;horse|🐴`), Place: W(`school|🏫;house|🏠;beach|🏖️;hospital|🏥;farm|🚜;castle|🏰;park|🏞️;shop|🏪`), Thing: W(`ball|⚽;book|📖;key|🔑;chair|🪑;bag|🎒;cup|☕;clock|🕒;pen|🖊️`) };
export const VERBS = W(`run|🏃;sleep|😴;eat|😋;swim|🏊;sing|🎤;dance|💃;cry|😭;laugh|😂;walk|🚶;ride|🚴;write|✍️;cook|👨‍🍳;climb|🧗;clap|👏;think|🤔;hug|🤗`);
export const ADJ = [['The elephant is', 'big', '🐘', ['tiny', 'thin']], ['The ant is', 'small', '🐜', ['big', 'tall']], ['Ice is', 'cold', '🧊', ['hot', 'soft']], ['Fire is', 'hot', '🔥', ['cold', 'wet']], ['The giraffe is', 'tall', '🦒', ['short', 'small']], ['The turtle is', 'slow', '🐢', ['fast', 'tall']], ['Honey is', 'sweet', '🍯', ['sour', 'salty']], ['The lemon is', 'sour', '🍋', ['sweet', 'hot']], ['Grass is', 'green', '🌿', ['blue', 'red']], ['The rock is', 'hard', '🪨', ['soft', 'wet']], ['The baby is', 'little', '👶', ['old', 'big']], ['The cheetah is', 'fast', '🐆', ['slow', 'cold']], ['The sky is', 'blue', '🌤️', ['green', 'pink']], ['The pillow is', 'soft', '🛏️', ['hard', 'loud']]];
export const PRONOUNS = [['The boy is running.', 'He', 'is running.', '🏃‍♂️'], ['The girl is dancing.', 'She', 'is dancing.', '💃'], ['The dog is barking.', 'It', 'is barking.', '🐕'], ['The children are playing.', 'They', 'are playing.', '👫'], ['Mother is cooking.', 'She', 'is cooking.', '👩‍🍳'], ['Father is driving.', 'He', 'is driving.', '👨'], ['The clock is ticking.', 'It', 'is ticking.', '🕒'], ['The birds are flying.', 'They', 'are flying.', '🐦*3'], ['Grandma is smiling.', 'She', 'is smiling.', '👵'], ['Grandpa is reading.', 'He', 'is reading.', '👴'], ['The bus is late.', 'It', 'is late.', '🚌'], ['The cows are eating.', 'They', 'are eating.', '🐄*3']];
// sentence with ___ , answer, wrong choices, picture
const F = (s) => s.trim().split('\n').map((l) => { const [q, a, x, e] = l.trim().split('|'); return { q, a, x: x.split(','), e }; });
export const FILL = {
  be: F(`I ___ a boy.|am|is,are|👦\nShe ___ a girl.|is|am,are|👧\nWe ___ friends.|are|is,am|👭\nThe sky ___ blue.|is|are,am|🌤️\nI ___ six years old.|am|are,is|🎂\nThey ___ playing.|are|is,am|⚽\nThe mangoes ___ sweet.|are|is,am|🥭\nHe ___ my brother.|is|are,am|👦\nYou ___ very kind.|are|is,am|🤗\nThe cat ___ sleeping.|is|are,am|🐱\nI ___ happy.|am|is,are|😀\nThe stars ___ bright.|are|is,am|⭐`),
  have: F(`I ___ a red bag.|have|has|🎒\nShe ___ a doll.|has|have|🪆\nThe cow ___ four legs.|has|have|🐄\nWe ___ two eyes.|have|has|👀\nHe ___ a new bike.|has|have|🚲\nBirds ___ wings.|have|has|🐦\nThe elephant ___ a trunk.|has|have|🐘\nThey ___ a big house.|have|has|🏠\nYou ___ a nice smile.|have|has|😀\nMy mother ___ a green saree.|has|have|🥻`),
  this: F(`___ is a cow.|This|These|🐄\n___ are books.|These|This|📚\n___ is my pen.|This|These|🖊️\n___ are flowers.|These|This|💐\n___ is an egg.|This|These|🥚\n___ are grapes.|These|This|🍇\n___ is a bus.|This|These|🚌\n___ are shoes.|These|This|👟`),
  end: F(`What is your name ___|?|.|🙋\nI like mangoes ___|.|?|🥭\nWhere is my cap ___|?|.|🧢\nThe dog is brown ___|.|?|🐕\nWho is there ___|?|.|🚪\nWe go to school ___|.|?|🏫\nCan you swim ___|?|.|🏊\nThe bird can fly ___|.|?|🐦\nHow old are you ___|?|.|🎂\nMy mother is kind ___|.|?|👩`),
};
export const CAPS = [['The sun is hot.', 'the sun is hot.', 'The sun is hot'], ['I love my mother.', 'i love my mother.', 'I love my mother'], ['My dog is brown.', 'my dog is brown.', 'My dog is brown'], ['We go to school.', 'we go to school.', 'We go to school'], ['Ravi has a kite.', 'ravi has a kite.', 'Ravi has a kite'], ['She can sing.', 'she can sing.', 'She can sing'], ['The cow gives milk.', 'the cow gives milk.', 'The cow gives milk'], ['He is my friend.', 'he is my friend.', 'He is my friend']];
export const SENTENCES = [
  W(`I am happy.|😀;I see birds.|🐦;Fish can swim.|🐟;Birds can fly.|🦅;I like mangoes.|🥭;It is hot.|🔥;Dogs can run.|🐕;We love India.|#flag;She is kind.|🤗;The baby sleeps.|👶;I drink milk.|🥛;Open the door.|🚪`),
  W(`The sun is hot.|🌞;This is my bag.|🎒;I have a cat.|🐱;The cow eats grass.|🐄;We play with balls.|⚽;My shirt is blue.|👕;The bus is big.|🚌;I can ride bikes.|🚲;Look at the moon.|🌙;She has a doll.|🪆;He reads a book.|📖;The frog can jump.|🐸`),
  W(`The dog is under the bed.|🐶;I go to school every day.|🏫;My mother cooks tasty food.|👩‍🍳;The monkey sits on a tree.|🐵;We fly kites in the sky.|🪁;The rabbit has long white ears.|🐰;I brush my teeth every morning.|🦷;The train goes very fast.|🚂;The farmer works in the field.|👨‍🌾;Stars shine in the night sky.|⭐;I wash my hands with soap.|🧼;The parrot is a green bird.|🦜`),
];
// Original stories written for this app. q: [question, answer, wrong, wrong]
export const STORIES = [
  { t: 'The Red Kite', e: '🪁', s: ['Ravi has a red kite.', 'He runs in the park.', 'The kite goes up and up.', 'It sits on a tall tree.', 'Father helps him get it down.', 'Ravi says thank you.'], q: [['What colour is the kite?', 'red', 'blue', 'green'], ['Where did the kite sit?', 'on a tree', 'on a bus', 'in a pond'], ['Who helped Ravi?', 'Father', 'a dog', 'Teacher']] },
  { t: 'Mina and the Puppy', e: '🐶', s: ['It is raining.', 'Mina sees a little puppy.', 'The puppy is wet and cold.', 'Mina dries it with a towel.', 'She gives it warm milk.', 'The puppy wags its tail.'], q: [['What did Mina see?', 'a puppy', 'a cow', 'a duck'], ['How did the puppy feel?', 'cold', 'hot', 'angry'], ['What did Mina give the puppy?', 'milk', 'tea', 'juice']] },
  { t: 'The Mango Tree', e: '🥭', s: ['Grandpa has a mango tree.', 'The mangoes are green.', 'We wait for many days.', 'Now the mangoes are yellow.', 'Grandpa picks ten mangoes.', 'We eat them together.'], q: [['Who has a mango tree?', 'Grandpa', 'Mina', 'the king'], ['What colour are the ripe mangoes?', 'yellow', 'black', 'blue'], ['How many mangoes did Grandpa pick?', 'ten', 'two', 'five']] },
  { t: 'The Slow Turtle', e: '🐢', s: ['Turtle walks slowly.', 'Rabbit laughs at him.', 'One day the river is full.', 'Rabbit cannot swim.', 'Turtle takes Rabbit on his back.', 'Now they are good friends.'], q: [['Who walks slowly?', 'Turtle', 'Rabbit', 'Lion'], ['Who cannot swim?', 'Rabbit', 'Turtle', 'Fish'], ['Where did Rabbit sit?', 'on Turtle\'s back', 'on a tree', 'on a boat']] },
  { t: 'Lost Tooth', e: '🦷', s: ['Sara has a loose tooth.', 'It moves this way and that way.', 'She bites a red apple.', 'Out comes the tooth!', 'Sara is not sad.', 'A new tooth will grow.'], q: [['What was loose?', 'a tooth', 'a shoe', 'a button'], ['What did Sara bite?', 'an apple', 'a carrot', 'a stone'], ['What will grow?', 'a new tooth', 'a new nose', 'a tree']] },
  { t: 'The Night Sky', e: '🌙', s: ['The sun goes down.', 'The sky is dark.', 'I see the round moon.', 'I count seven stars.', 'An owl says hoot.', 'I say good night.'], q: [['What goes down?', 'the sun', 'the ball', 'the bird'], ['How many stars?', 'seven', 'three', 'ten'], ['Which bird says hoot?', 'owl', 'parrot', 'hen']] },
  { t: 'Clean Hands', e: '🧼', s: ['Ali plays in the mud.', 'His hands are dirty.', 'It is time to eat.', 'Ali washes his hands with soap.', 'Now his hands are clean.', 'He eats rice and dal.'], q: [['Where did Ali play?', 'in the mud', 'in the sky', 'in the bus'], ['What did he use to wash?', 'soap', 'sand', 'paint'], ['When should we wash our hands?', 'before eating', 'before sleeping only', 'never']] },
  { t: 'The Busy Ant', e: '🐜', s: ['A small ant finds some sugar.', 'It is too heavy for one ant.', 'The ant calls her friends.', 'Ten ants come to help.', 'They push and pull together.', 'They take the sugar home.'], q: [['What did the ant find?', 'sugar', 'a shoe', 'a leaf'], ['How many ants came to help?', 'ten', 'one', 'four'], ['How did they move the sugar?', 'together', 'with a truck', 'alone']] },
  { t: 'A Day at School', e: '🏫', s: ['The bell rings.', 'We sit in our class.', 'Our teacher reads a story.', 'We draw and count.', 'We share our lunch.', 'I like my school.'], q: [['What rings?', 'the bell', 'the phone', 'the drum'], ['Who reads a story?', 'our teacher', 'the bus driver', 'a parrot'], ['What do we share?', 'lunch', 'shoes', 'chairs']] },
  { t: 'The Thirsty Crow', e: '🐦‍⬛', s: ['A crow is very thirsty.', 'He finds a pot with a little water.', 'He cannot reach the water.', 'He drops stones into the pot.', 'The water comes up.', 'The clever crow drinks and flies away.'], q: [['What did the crow want?', 'water', 'milk', 'bread'], ['What did he drop into the pot?', 'stones', 'leaves', 'coins'], ['The crow was very', 'clever', 'lazy', 'angry']] },
  { t: 'Rain Boats', e: '⛵', s: ['It rains all day.', 'There is water on the road.', 'We fold paper into boats.', 'My boat is yellow.', 'Your boat is blue.', 'The boats float away.'], q: [['What did we make?', 'paper boats', 'mud pies', 'kites'], ['What colour is my boat?', 'yellow', 'red', 'green'], ['What was on the road?', 'water', 'snow', 'sand']] },
  { t: 'Seed to Plant', e: '🌱', s: ['I put a seed in the soil.', 'I give it water every day.', 'The sun shines on it.', 'A tiny green leaf comes out.', 'The plant grows tall.', 'One day it gives a flower.'], q: [['Where did I put the seed?', 'in the soil', 'in a box', 'in my bag'], ['What did I give it every day?', 'water', 'toys', 'bread'], ['What came out first?', 'a green leaf', 'a mango', 'a bird']] },
  { t: 'The Lion and the Mouse', e: '🦁', s: ['A lion catches a little mouse.', 'Please let me go, says the mouse.', 'The kind lion lets her go.', 'One day the lion is stuck in a net.', 'The mouse bites the net.', 'The lion is free!'], q: [['Who was stuck in a net?', 'the lion', 'the mouse', 'a bird'], ['Who bit the net?', 'the mouse', 'the lion', 'a man'], ['The lion was', 'kind', 'silly', 'sleepy']] },
  { t: 'Grandma\'s Kitchen', e: '👵', s: ['Grandma makes hot dosas.', 'I sit near her.', 'One dosa for Father.', 'One dosa for Mother.', 'Two dosas for me!', 'I say, Grandma, please eat too.'], q: [['What does Grandma make?', 'dosas', 'cakes', 'tea'], ['How many dosas for me?', 'two', 'one', 'six'], ['Who should eat too?', 'Grandma', 'the cat', 'the crow']] },
  { t: 'Red Means Stop', e: '🚦', s: ['We are going to the market.', 'The light is red.', 'All the cars stop.', 'I hold Father\'s hand.', 'We look left and right.', 'We cross the road safely.'], q: [['What does the red light mean?', 'stop', 'go', 'jump'], ['Whose hand do I hold?', 'Father\'s', 'a teacher\'s', 'nobody\'s'], ['Before crossing we look', 'left and right', 'up and down', 'at our shoes']] },
  { t: 'The Little Star', e: '⭐', s: ['A little star feels very small.', 'Nobody can see me, she says.', 'A sailor is lost at night.', 'He looks up at the little star.', 'The star shows him the way.', 'Small things can help too.'], q: [['Who was lost?', 'a sailor', 'a star', 'a fish'], ['When was he lost?', 'at night', 'in the morning', 'at lunch'], ['Who showed the way?', 'the star', 'the moon', 'a bird']] },
];
