<p align="center"><img src="docs/pictures/721-studios-logo.svg" width="360" alt="721 Studios"></p>

# Roby's Space Game

### [▶ Play the game in your browser](https://stinehart.github.io/roby-space-game/)

One or two players. Plays on a PC with a keyboard, a touch screen, or a Nintendo Switch or PS5 controller, and on iPhone, iPad and Android with touch buttons. On a phone, turn it sideways. Turn the sound on.

**A cinematic 3D platformer that runs in a browser tab: a custom real-time renderer, procedurally built worlds and an original symphonic score, with no game engine and no build step.**

A rocket crashes on the moon. A little robot named Roby has to cross the Moon, Mars, Mercury and Pluto, rescue 60 caged aliens, beat four bosses and bring the astronauts home. The story, characters and rules are a child's own ideas, followed as written. The goal was to give them the production values of a film.

## The idea: a toy, a child and Christmas

It started with a remote control toy robot at Christmas. In a child's hands it stopped being a toy: it was an explorer who falls out of a crashed rocket, crosses four planets and stands up to four bad-guy brothers. I wanted to know what happens when you take that imagination seriously.

So the child became the writer, and I became the art and technical director. The toy became Roby, tank treads and all. Its remote control became a flying sidekick with powers of its own. The child's rules became the game's rules. This project is my study of how play, robotics, art and code can bring a child's imagination to life.

| | |
|---|---|
| ![Moon](docs/pictures/moon.jpg) | ![Mars](docs/pictures/mars.jpg) |
| ![Mercury](docs/pictures/mercury.jpg) | ![Pluto](docs/pictures/pluto.jpg) |

## Credits

| Role | |
|---|---|
| Written and created by | Stephen |
| Art and technical direction | **Brian Stinehart** |
| Produced by | **Brian Stinehart and 721 Studios** |
| Engineering partner | Claude by Anthropic (AI-assisted development) |

**What I did:** set the creative and visual direction, chose the target hardware and quality bar, directed the look, motion, music and voices through repeated review, and made the product decisions. The code was written with Claude under that direction.

## About Brian Stinehart

**Robotics specialist, trained artist, teacher and technical communicator.** I have repaired industrial robots, taught oil painting and coached support teams. This project is where those three worlds meet.

**Robotics**
- **Stäubli Robotics, Robotics Specialist.** Repaired robot controllers and arms, and directed technicians to customer sites across the USA. Diagnosed critical faults and coordinated the repairs to keep customers' downtime short.
- Led the TÜV certification compliance project for medical robotics, and led the North American robotics division in parts sales in the first quarter of 2024.
- Working toward SOLIDWORKS certifications (CSWA, CSWP and Surfacing).

**Art**
- **BFA in Illustration, University of Oklahoma**, including 3D animation and colour theory. More than 10 years of illustration and classical painting.
- **Art teacher.** Taught studio art and art history to middle and high school students, and led summer oil painting classes at the South Carolina Governor's School for the Arts and Humanities.
- **721 Studios.** Project manager and artist for eight years.

**Technology and communication**
- **Apple, Senior Technical Advisor, Trainer and Coach.** Solved the hard cases and coached the people who take the calls.
- **IT and support.** Second-tier technical support at Cox Automotive, six years as a freelance IT analyst, and an earlier IT contract at ABB. CompTIA A+ certified.
- **Home lab.** Python automation, virtualization, network security and AI projects.

More on [LinkedIn](https://www.linkedin.com/in/mrstinehart/).

## Art direction by Brian Stinehart

- **Look:** crisp, close to real worlds with hard, clean shadows, and one signature detail: a tip that shines like a waxed chrome pearl.
- **Destruction:** blasted things break apart and then disintegrate into dust. Defeated characters flatten and crumble away on the wind.
- **Weight:** a slight skid and a soft poof of dust on every landing, felt by the eye but never by the controls.
- **Sound:** a fully symphonic score in the spirit of a big-screen epic, quiet and natural effects, gentle robot voices and a warm storyteller who explains the story as it happens, with small subtitles.
- **Identity:** the 721 Studios name and credits, with a logo made for the project.

## Robotics

![Dot, the robot boss, in his spin attack](docs/pictures/dot.jpg)

I have worked on real robot arms and controllers, so I wanted the robots here to feel like machines with weight, limits and warning lights. A real toy robot is the starting point, and robot thinking runs through the whole project.

- **A tracked robot that moves like one.** Roby's treads roll with the distance he really travels, his body leans and settles, he tilts with the ground under him, and he leaves tread marks behind.
- **Remote control as a game idea.** One key hands control to the flying remote. Roby then switches to autonomous mode: he follows it, checks the edge ahead, picks the next safe rock and works out his own jump.
- **An autonomous test robot.** It senses hazards, decides, acts, and plays the entire game by itself, rescuing all 60 aliens. In boss fights its reaction delay is adjustable, so the difficulty could be tuned for quick and slow players. [`test-robot/`](test-robot/)
- **Robot behaviours as state machines.** Dot, the robot boss, walks, throws, charges up, spins and gets dizzy, and the light in his dome warns what comes next. [`game/mars.js`](game/mars.js)
- **Soft tentacles.** The octopus boss has eight tentacles, each a smooth curve bent again for every frame to reach, grab, throw and wave. [`game/mercury.js`](game/mercury.js)

This is simulation and character robotics: the robots in this project live in software, inspired by a physical toy.

## Under the hood

**Data-driven set pieces.** Each planet is a short list of floating rocks, and a few words on a rock switch on an event: whirlwinds with a guided parachute landing, zip lines, telegraphed meteor strikes, a meteorite chase that tears up the path behind the player, and a flying saucer that locks on before it fires. A camera director blends sweeps, low angles and wide shots. [`game/adventure.js`](game/adventure.js)

**Boss fights that reward nerve.** Strikes only land up close and while the boss is resting. Three in a row trigger a telegraphed shock wave, so the player has to dash in, strike and retreat. The balance was tuned with simulated fights at several reaction speeds, including one that only fires from a distance, which loses.

### Rendering
- **Three.js r159 used as a thin GPU layer.** Bloom, ACES filmic tone mapping, colour grading and grain are a custom post-processing chain.
- **Procedural geometry.** Characters, rocks and terrain are generated in code; the project contains no imported 3D models.
- **Baked terrain lighting.** Height, normal and occlusion data for each world is computed ahead of time and shaded live, so close-up regolith stays crisp.
- **Persistent tread marks.** Roby's tracks are stamped into a scrolling 8192 × 512 render target that the ground shader reads as surface slope, colour and occlusion.
- **Dynamic resolution** driven by measured GPU time, holding 60 fps with roughly 170,000 to 570,000 triangles, depending on the planet, on integrated Intel graphics.

### Disintegration shader
![Disintegration](docs/pictures/disintegration.jpg)

Defeated bosses erode from one side to the other. 3D value noise plus a directional gradient drives a per-pixel discard with a charred, glowing rim, while up to 14,000 flakes, sampled by area from the live meshes and coloured from their materials, drift off in a vertex-shader wind field. Every shader is compiled before play starts, so the effect causes no mid-game stall. [`game/ash.js`](game/ash.js)

### Game feel
![Landing](docs/pictures/landing.jpg)

Landing skids, body lean, tread lock and soft dust are a presentation-only layer. The same recorded inputs give identical positions and velocities with the effect on and off. [`game/skid.js`](game/skid.js)

### An orchestra in code
The score is original: 18 pieces written as data (themes, chord progressions, orchestration), then performed offline by a custom sampler in the Web Audio API.
- Measures the true pitch of the recorded string, brass, woodwind and choir samples by autocorrelation and corrects octave and tuning errors.
- Evens out loudness, finds note onsets and builds crossfaded sustain loops.
- Seats each section across the stereo field and sends it to a synthesised concert hall.
- Folds the final reverb tail back into the opening bar, so each piece loops without a gap.

The hero theme returns inverted as the last boss's theme. [`music-studio/`](music-studio/)

### One game, every screen
The same link plays on a PC and on a phone. A touch layer lays out thumb-sized controls around the notch, lets a thumb slide between the arrows, pauses when the phone is upright and turns key hints into icons. On phones the camera moves closer, spoken lines are unpacked only when needed to save memory, and the resolution follows what the device can keep smooth. [`game/touch.js`](game/touch.js)

### Controllers, TV and sound
Pair a controller once and press any button: the game recognizes it, shows a picture of what each button does, and redraws every on-screen hint to match. Options has a Big TV setting that finds the sharpest picture the PC keeps smooth. Meteors, ships and bosses are heard from where they are, with separate mixes for a laptop, a TV and headphones. [`game/pad.js`](game/pad.js), [`game/options.js`](game/options.js), [`game/sound.js`](game/sound.js)

### Tested by a robot
An automated player finishes all four planets, saving all 60 aliens and beating every boss, while logging frame times, stalls and health. The same bot is used to retest the game as it changes. [`test-robot/`](test-robot/)

## Play

**[Play online](https://stinehart.github.io/roby-space-game/)**, or download the project and open `index.html` in Chrome on a PC. An internet connection is needed for Three.js and the fonts.

| Key | |
|---|---|
| W A S D | Move. W also jumps, S drops fast. They fly the remote control guy too |
| Space | Jump, up to three times |
| X | Laser |
| E | Punch |
| F | Flip |
| Q | Switch between Roby and the remote control guy |
| C | Elf hat |
| 1, 2 | Water and lava powers |
| O | Options |
| M | Sound on or off |

The arrow keys, J and B work too.

**Two players:** press P, or choose 2 Players in Options. One is Roby and one is the remote control guy, together on one screen. Use two controllers, a Joy-Con each, a controller and the keyboard, or one keyboard: W A S D side for Roby, and arrows, K (water) and L (lava) for the remote control guy.

## Layout

```
game/           the game: engine.js, one file per planet, opening, ending, sound
game/music/     finished music, voices and stingers
music-studio/   the score as data and the orchestra that performs it
test-robot/     the player that finishes the game by itself
docs/pictures/  pictures and logo
```

## Third-party material

See [NOTICE.md](NOTICE.md). This is a family fan project. It is not affiliated with or endorsed by SpaceX.
