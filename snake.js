// Get the canvas element and its drawing context
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

// Size of each grid box
const box = 20;

// Initialize the snake with one segment
let snake = [{x: 10 * box, y: 10 * box}];

// Initial direction
let direction = 'RIGHT';

// Place the first food randomly on the grid
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

// Initialize score
let score = 0;

// Define fixed obstacles (example positions)
const obstacles = [
  {x: 5 * box, y: 5 * box},
  {x: 15 * box, y: 10 * box},
  {x: 10 * box, y: 15 * box},
  {x: 7 * box, y: 7 * box}
];

// Listen for arrow key presses to change direction
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
  if (e.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
  if (e.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
  if (e.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
});

// Main game loop
function draw() {
  // Draw gradient background
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, '#232a34');
  gradient.addColorStop(1, '#3a506b');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw obstacles with colorful style
  for (let i = 0; i < obstacles.length; i++) {
    ctx.save();
    ctx.shadowColor = '#ffb703';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#fb8500';
    ctx.beginPath();
    ctx.roundRect(obstacles[i].x, obstacles[i].y, box, box, 6);
    ctx.fill();
    ctx.restore();
  }

  // Draw the snake with rounded corners
  for (let i = 0; i < snake.length; i++) {
    ctx.save();
    ctx.shadowColor = i === 0 ? '#00ff00' : '#fff';
    ctx.shadowBlur = i === 0 ? 12 : 6;
    ctx.fillStyle = i === 0 ? '#38b000' : '#fff';
    ctx.beginPath();
    ctx.roundRect(snake[i].x, snake[i].y, box, box, 8);
    ctx.fill();
    ctx.restore();
  }

  // Draw the food with glow effect
  ctx.save();
  ctx.shadowColor = '#ff006e';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#ff006e';
  ctx.beginPath();
  ctx.arc(food.x + box / 2, food.y + box / 2, box / 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Calculate new head position
  let head = {x: snake[0].x, y: snake[0].y};
  if (direction === 'LEFT') head.x -= box;
  if (direction === 'RIGHT') head.x += box;
  if (direction === 'UP') head.y -= box;
  if (direction === 'DOWN') head.y += box;

  // Wrap snake around walls
  if (head.x < 0) head.x = canvas.width - box;
  if (head.x >= canvas.width) head.x = 0;
  if (head.y < 0) head.y = canvas.height - box;
  if (head.y >= canvas.height) head.y = 0;

  // Check for collision with self or obstacles
  if (
    snake.some(segment => segment.x === head.x && segment.y === head.y) ||
    obstacles.some(obstacle => obstacle.x === head.x && obstacle.y === head.y)
  ) {
    clearInterval(game);
    alert('Game Over! Score: ' + score);
    return;
  }

  // Add new head to the snake
  snake.unshift(head);

  // Check if snake eats the food
  if (head.x === food.x && head.y === food.y) {
    score++;
    // Place new food randomly
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };
  } else {
    // Remove tail if no food eaten
    snake.pop();
  }

  // Update the score in the HTML element above the canvas
  const scoreDiv = document.getElementById('score');
  if (scoreDiv) {
    scoreDiv.textContent = 'Score: ' + score;
  }
}

// Start the game loop, calling draw every 100ms
const game = setInterval(draw, 100);
