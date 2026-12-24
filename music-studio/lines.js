// Everything that is spoken. who: which character; say: how it is spelled for the voice, when that differs; dur: the longest it may last, in seconds.
// Brian (2026-12-24): the storyteller is a warm woman, nobody has a British accent, and she says what is happening in the story.
const CAST = {
  narrator: { mix: { af_heart: 1 }, speed: 1, pitch: 1, hall: 0.07, low: 1, bright: 2, air: 2 },
  helper: { mix: { am_michael: 1 }, speed: 1.05, pitch: 1.12, hall: 0.06, bright: 2, air: 2 },
  roby: { mix: { am_puck: 1 }, speed: 1.05, pitch: 1.24, hall: 0.06, bright: 1, air: 1 },
  alien: { mix: { af_bella: 1 }, speed: 1, pitch: 1.16, hall: 0.1, bright: 1, air: 1 },
  astronaut: { mix: { am_michael: 1 }, speed: 1, pitch: 0.98, hall: 0.1, bright: 3, air: 2 },
  octopus: { mix: { am_fenrir: 1 }, speed: 0.95, pitch: 0.9, hall: 0.2, low: 2, bright: 3, air: 3 },
  genius: { mix: { am_onyx: 1 }, speed: 0.92, pitch: 1.04, hall: 0.2, low: 0, bright: 8, air: 7 },
  joke: { mix: { am_fenrir: 1 }, speed: 0.88, pitch: 0.82, hall: 0.4, low: 3, bright: 3, air: 3, twin: 1 },
};
const N = (...l) => l.map(t => ['narrator', t]);
const LINES = [
  // the opening
  ...N('Breaking news!', 'The astronauts are testing a new rocket!', 'And Roby is on board!', 'Three!', 'Two!', 'One!', 'Blast off!', 'It is flying to the moon!', 'Oh no! Something is wrong!', 'Crash! The rocket is on the moon!'),
  ['helper', 'Roby! We are on the moon!'], ['helper', "Let's go!"], ['alien', 'Help! We can help you!'], ['alien', 'Wake up! We can help you!'], ['astronaut', 'Build a new rocket! Fast!'], ['astronaut', 'Everybody in!'], ['astronaut', 'Thank you, Roby!'],
  ['octopus', 'Got you!'], ['genius', 'I have all the powers!'], ['joke', 'Our joke wins!'],
  ...N('And so, one little robot brought them all home.', 'The end.'),
  // the start of every planet, from Stephen's story; the wording is suggested
  ...N('The rocket crashed, and Roby fell out. Now he has to cross four planets to get back to the astronauts.', "And there is trouble. An evil genius is stealing the aliens' planets. He locked the aliens in cages!", 'Pick up the little remote controls. Four of them open one cage.'),
  ...N('Welcome to Mars! The Evil Genius took this planet too, and fifteen more aliens are trapped here.', 'Watch out for the whirlwinds. They throw you way up high!', 'His second brother is waiting at the end. His name is Dot.'),
  ...N('This is Mercury, right next to the sun. It is boiling hot!', 'Fifteen aliens need you here. Hold on tight to the zip lines.', 'And the third brother is hungry. He is a giant octopus!'),
  ...N('Pluto. The last planet. This is where the Evil Genius lives.', 'Save the last fifteen aliens, and then the astronauts can go home.', "He has all of his brothers' powers. Be brave, Roby!"),
  // while playing
  ...N('Look! An alien in a cage. Go get him out!', 'You need four remotes to open this cage.', 'He is free! Aliens ride home through the top of Roby\'s head.', 'Five aliens are safe. Keep going!', 'Ten aliens are safe. Only five more!', 'All fifteen aliens are safe! Now, who is that up ahead?'),
  ...N('Now you are the remote control guy. Fly anywhere, and Roby will follow you.', 'Water! It cools Roby down, stops the bad guys, and sneaks into cracks.', 'Lava! It drips fire on the bad guys.'),
  ...N('Look out above!', 'Run, Roby! Run!', 'A flying saucer! Dodge the laser!', 'Up, up, and away!', 'Hold on tight!', 'Roby is hurt. Find a heart, quick!', 'Oh no! Roby is out of hearts. Let us try this planet again!', 'Oh no! Roby fell into the void. Let us try this planet again!', 'You need ten remotes to fly to the next planet.'),
  // the four bad brothers
  ...N('It is Prezi the present, the first bad brother! Jump over his shock waves. When he stops, get close and hit him!', 'Prezi is beaten! One brother down, three to go. Next stop, Mars!'),
  ...N('It is Dot the robot, the second bad brother! When he spins, hide or jump. When he gets dizzy, hit him!', 'Dot is beaten! Two brothers down. Next stop, Mercury!'),
  ...N('It is the alien octopus, the third bad brother! Dodge his bombs, and do not let him grab you!', 'The octopus is beaten! Only the Evil Genius is left.'),
  ...N('There he is! The Evil Genius! Dodge everything. When he rests, hit him!', 'He ate the super star! Now he is even stronger!', 'You did it, Roby! You beat all four bad brothers!'),
  // Roby himself, funny on purpose
  ...['Ouch! Getting hot!', 'Hot! Hot! Hot!', 'Ahh! All cool.', 'Oh no! Ouch!', 'Yikes!', 'Hey! That hurt!', 'Uh oh. That was a big one!', 'Ahh! That feels good.'].map(t => ['roby', t]),
  // the ending, so the story is clear
  ...N('The aliens bring the astronauts back to life!', 'Together, they build a brand new rocket.', 'But wait. Something strange is happening to the aliens.', 'It was a trick all along! The aliens were the bad guys!'),
  // new lines go at the end, because the recordings are numbered
  ...N('Oh no! Roby is out of hearts. Get up, Roby, and fight him again!', 'Two players! One is Roby, and one is the remote control guy.'),
];
