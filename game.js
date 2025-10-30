// Get canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

// Game constants
const GRAVITY = 0.6;
const JUMP_FORCE = -12;
const MOVE_SPEED = 5;

// Player class
class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 40;
        this.velocityX = 0;
        this.velocityY = 0;
        this.isJumping = false;
        this.color = '#FF6B6B';
    }

    update() {
        // Apply gravity
        this.velocityY += GRAVITY;

        // Update position
        this.x += this.velocityX;
        this.y += this.velocityY;

        // Ground collision (bottom of canvas)
        if (this.y + this.height >= canvas.height) {
            this.y = canvas.height - this.height;
            this.velocityY = 0;
            this.isJumping = false;
        }

        // Wall collision
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > canvas.width) this.x = canvas.width - this.width;

        // Top collision
        if (this.y < 0) {
            this.y = 0;
            this.velocityY = 0;
        }
    }

    draw() {
        // Body
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // Eyes
        ctx.fillStyle = '#FFF';
        ctx.fillRect(this.x + 8, this.y + 10, 6, 6);
        ctx.fillRect(this.x + 18, this.y + 10, 6, 6);

        // Pupils
        ctx.fillStyle = '#000';
        ctx.fillRect(this.x + 10, this.y + 12, 3, 3);
        ctx.fillRect(this.x + 20, this.y + 12, 3, 3);

        // Mouth
        ctx.fillStyle = '#000';
        ctx.fillRect(this.x + 10, this.y + 25, 12, 2);
    }

    jump() {
        if (!this.isJumping) {
            this.velocityY = JUMP_FORCE;
            this.isJumping = true;
        }
    }
}

// Platform class
class Platform {
    constructor(x, y, width, height, color = '#4ECDC4') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        // Add some detail
        ctx.strokeStyle = '#3DB8AF';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}

// Collectible class (coins)
class Coin {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 12;
        this.collected = false;
        this.rotation = 0;
    }

    draw() {
        if (this.collected) return;

        this.rotation += 0.05;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        // Coin body
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Inner circle
        ctx.fillStyle = '#FFA500';
        ctx.beginPath();
        ctx.arc(0, 0, this.radius - 4, 0, Math.PI * 2);
        ctx.fill();

        // Star shape
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 0);

        ctx.restore();
    }

    checkCollision(player) {
        if (this.collected) return false;

        const dx = (player.x + player.width / 2) - this.x;
        const dy = (player.y + player.height / 2) - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.radius + player.width / 2) {
            this.collected = true;
            return true;
        }
        return false;
    }
}

// Game state
let player = new Player(100, 100);
let platforms = [];
let coins = [];
let score = 0;
let keys = {};

// Initialize level
function initLevel() {
    platforms = [
        // Ground platforms
        new Platform(0, 550, 200, 50),
        new Platform(250, 550, 150, 50),
        new Platform(450, 550, 350, 50),

        // Mid-level platforms
        new Platform(100, 450, 120, 20),
        new Platform(300, 380, 150, 20),
        new Platform(500, 450, 120, 20),
        new Platform(650, 350, 120, 20),

        // Upper platforms
        new Platform(150, 280, 100, 20),
        new Platform(400, 220, 150, 20),
        new Platform(600, 180, 120, 20),

        // High platform
        new Platform(300, 100, 200, 20),
    ];

    coins = [
        new Coin(160, 420),
        new Coin(375, 350),
        new Coin(560, 420),
        new Coin(710, 320),
        new Coin(200, 250),
        new Coin(475, 190),
        new Coin(660, 150),
        new Coin(400, 70),
    ];

    score = 0;
    scoreElement.textContent = score;
}

// Collision detection
function checkPlatformCollision(player, platform) {
    if (player.velocityY > 0 &&
        player.x + player.width > platform.x &&
        player.x < platform.x + platform.width &&
        player.y + player.height >= platform.y &&
        player.y + player.height <= platform.y + platform.height) {

        player.y = platform.y - player.height;
        player.velocityY = 0;
        player.isJumping = false;
        return true;
    }
    return false;
}

// Input handling
document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;

    if (e.key === ' ' || e.key.toLowerCase() === 'w' || e.key === 'ArrowUp') {
        e.preventDefault();
        player.jump();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});

// Game loop
function gameLoop() {
    // Clear canvas
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw clouds
    drawClouds();

    // Handle input
    player.velocityX = 0;
    if (keys['arrowleft'] || keys['a']) {
        player.velocityX = -MOVE_SPEED;
    }
    if (keys['arrowright'] || keys['d']) {
        player.velocityX = MOVE_SPEED;
    }

    // Update player
    player.update();

    // Check platform collisions
    platforms.forEach(platform => {
        checkPlatformCollision(player, platform);
        platform.draw();
    });

    // Check coin collisions
    coins.forEach(coin => {
        if (coin.checkCollision(player)) {
            score += 10;
            scoreElement.textContent = score;
        }
        coin.draw();
    });

    // Draw player
    player.draw();

    // Check win condition
    if (coins.every(coin => coin.collected)) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('YOU WIN!', canvas.width / 2, canvas.height / 2 - 20);

        ctx.fillStyle = '#FFF';
        ctx.font = '24px Arial';
        ctx.fillText('Press R to Restart', canvas.width / 2, canvas.height / 2 + 30);

        if (keys['r']) {
            initLevel();
            player = new Player(100, 100);
        }
    }

    requestAnimationFrame(gameLoop);
}

// Cloud decoration
let clouds = [
    { x: 100, y: 80, size: 40 },
    { x: 400, y: 50, size: 50 },
    { x: 650, y: 100, size: 35 },
];

function drawClouds() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    clouds.forEach(cloud => {
        // Move cloud
        cloud.x += 0.2;
        if (cloud.x > canvas.width + 100) {
            cloud.x = -100;
        }

        // Draw cloud
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
        ctx.arc(cloud.x + cloud.size * 0.8, cloud.y, cloud.size * 0.8, 0, Math.PI * 2);
        ctx.arc(cloud.x + cloud.size * 1.6, cloud.y, cloud.size, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Start game
initLevel();
gameLoop();
