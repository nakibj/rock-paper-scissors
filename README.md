# Rock Paper Scissors

An interactive Rock Paper Scissors game featuring custom hand-drawn artwork and smooth animations. Challenge the computer in this classic game with a modern twist!

## Features

- **Custom Hand-Drawn Artwork** - All hand illustrations drawn in MS Paint
- **Smooth Animations** - 3.5-second anticipation animation with floating fist effect
- **Multi-Screen Flow** - Seamless transitions between game states
- **VS Battle Display** - Shows both player and computer choices side-by-side
- **Clean UI** - Simple, intuitive interface with visual feedback
- **Instant Replay** - Play again button to restart immediately

## Demo

🔗 **[Live Demo](https://nakibj.github.io/rock-paper-scissors/)**

## How to Play

1. Click the "Play!" button to start
2. Choose Rock, Paper, or Scissors
3. Watch the animated fist shake as the computer makes its choice
4. See the result: Did you win, lose, or draw?
5. Click "Play Again?" to start a new round

## Game Rules

- Rock beats Scissors ✊ > ✌️
- Paper beats Rock ✋ > ✊
- Scissors beats Paper ✌️ > ✋
- Same choice = Draw

## Technologies Used

- HTML5
- CSS3 (Keyframe Animations)
- Vanilla JavaScript
- Custom MS Paint illustrations

## What I Learned

- Creating multi-screen flows by dynamically creating/removing DOM elements
- CSS keyframe animations combining translation and rotation
- Using `setTimeout()` to create anticipation and pacing in games
- Managing game state across different screens
- Professional UX design: Building tension before revealing results
- Creating custom artwork to add personality to projects
- Element lifecycle management (createElement, appendChild, remove)
- Dynamic image loading based on game state

## Code Highlights

### Dynamic element creation for screen management:
```javascript