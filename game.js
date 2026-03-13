// Game state
let model = null;
let isModelReady = false;
let isPlaying = false;
let playerScore = 0;
let computerScore = 0;

// DOM elements
const webcam = document.getElementById('webcam');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const playButton = document.getElementById('playButton');
const resetButton = document.getElementById('resetButton');
const detectionStatus = document.getElementById('detectionStatus');
const gestureDisplay = document.getElementById('gestureDisplay');
const playerChoice = document.getElementById('playerChoice');
const computerChoice = document.getElementById('computerChoice');
const resultDiv = document.getElementById('result');
const countdownDiv = document.getElementById('countdown');
const playerScoreDiv = document.getElementById('playerScore');
const computerScoreDiv = document.getElementById('computerScore');

const choices = ['rock', 'paper', 'scissors'];
const emojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

// Initialize the app
async function init() {
    detectionStatus.textContent = 'Loading camera...';
    
    try {
        // Setup webcam
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: 640, 
                height: 480 
            } 
        });
        webcam.srcObject = stream;
        
        await new Promise((resolve) => {
            webcam.onloadedmetadata = () => {
                canvas.width = webcam.videoWidth;
                canvas.height = webcam.videoHeight;
                resolve();
            };
        });

        detectionStatus.textContent = 'Loading AI model...';
        
        // Load HandPose model
        model = await handpose.load();
        isModelReady = true;
        
        detectionStatus.textContent = '✓ Ready to play!';
        detectionStatus.style.background = 'rgba(34, 197, 94, 0.9)';
        
        playButton.disabled = false;
        
        // Start continuous hand detection
        detectHands();
        
    } catch (error) {
        console.error('Error initializing:', error);
        detectionStatus.textContent = '❌ Error: ' + error.message;
        detectionStatus.style.background = 'rgba(239, 68, 68, 0.9)';
    }
}

// Detect hands continuously
async function detectHands() {
    if (!isModelReady) return;
    
    try {
        const predictions = await model.estimateHands(webcam);
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (predictions.length > 0) {
            // Draw hand keypoints
            drawHand(predictions[0]);
            
            // Detect gesture when not playing
            if (!isPlaying) {
                const gesture = detectGesture(predictions[0]);
                if (gesture) {
                    gestureDisplay.textContent = `${emojis[gesture]} ${gesture.toUpperCase()}`;
                } else {
                    gestureDisplay.textContent = '';
                }
            }
        } else {
            gestureDisplay.textContent = '';
        }
        
    } catch (error) {
        console.error('Detection error:', error);
    }
    
    // Continue detection
    requestAnimationFrame(detectHands);
}

// Draw hand keypoints and connections
function drawHand(hand) {
    const keypoints = hand.landmarks;
    
    // Draw connections
    const fingers = [
        [0, 1, 2, 3, 4],        // Thumb
        [0, 5, 6, 7, 8],        // Index
        [0, 9, 10, 11, 12],     // Middle
        [0, 13, 14, 15, 16],    // Ring
        [0, 17, 18, 19, 20]     // Pinky
    ];
    
    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 2;
    
    fingers.forEach(finger => {
        for (let i = 0; i < finger.length - 1; i++) {
            const start = keypoints[finger[i]];
            const end = keypoints[finger[i + 1]];
            
            ctx.beginPath();
            ctx.moveTo(start[0], start[1]);
            ctx.lineTo(end[0], end[1]);
            ctx.stroke();
        }
    });
    
    // Draw keypoints
    keypoints.forEach(point => {
        ctx.beginPath();
        ctx.arc(point[0], point[1], 5, 0, 2 * Math.PI);
        ctx.fillStyle = '#ff0000';
        ctx.fill();
    });
}

// Detect gesture from hand landmarks
function detectGesture(hand) {
    const keypoints = hand.landmarks;
    
    // Get finger tip and base positions
    const thumbTip = keypoints[4];
    const indexTip = keypoints[8];
    const middleTip = keypoints[12];
    const ringTip = keypoints[16];
    const pinkyTip = keypoints[20];
    
    const indexBase = keypoints[6];
    const middleBase = keypoints[10];
    const ringBase = keypoints[14];
    const pinkyBase = keypoints[18];
    const wrist = keypoints[0];
    
    // Calculate which fingers are extended
    const indexExtended = indexTip[1] < indexBase[1];
    const middleExtended = middleTip[1] < middleBase[1];
    const ringExtended = ringTip[1] < ringBase[1];
    const pinkyExtended = pinkyTip[1] < pinkyBase[1];
    
    // Count extended fingers
    const extendedFingers = [indexExtended, middleExtended, ringExtended, pinkyExtended]
        .filter(x => x).length;
    
    // Scissors: only index and middle fingers extended
    if (indexExtended && middleExtended && !ringExtended && !pinkyExtended) {
        return 'scissors';
    }
    
    // Paper: all fingers extended
    if (extendedFingers >= 3) {
        return 'paper';
    }
    
    // Rock: no fingers extended (fist)
    if (extendedFingers === 0) {
        return 'rock';
    }
    
    return null;
}

// Play one round
async function playRound() {
    if (!isModelReady || isPlaying) return;
    
    isPlaying = true;
    playButton.disabled = true;
    resultDiv.textContent = '';
    resultDiv.className = 'result';
    playerChoice.textContent = '❓';
    computerChoice.textContent = '❓';
    
    // Countdown
    for (let i = 3; i > 0; i--) {
        countdownDiv.textContent = i;
        await sleep(1000);
    }
    countdownDiv.textContent = 'SHOW!';
    
    // Capture player gesture
    await sleep(500);
    const predictions = await model.estimateHands(webcam);
    let playerGesture = null;
    
    if (predictions.length > 0) {
        playerGesture = detectGesture(predictions[0]);
    }
    
    if (!playerGesture) {
        resultDiv.textContent = '❌ No gesture detected! Try again.';
        resultDiv.className = 'result lose';
        countdownDiv.textContent = '';
        playButton.disabled = false;
        isPlaying = false;
        return;
    }
    
    // Computer makes random choice
    const computerGesture = choices[Math.floor(Math.random() * choices.length)];
    
    // Display choices
    playerChoice.textContent = emojis[playerGesture];
    computerChoice.textContent = emojis[computerGesture];
    
    // Determine winner
    const winner = determineWinner(playerGesture, computerGesture);
    
    await sleep(500);
    
    if (winner === 'player') {
        playerScore++;
        playerScoreDiv.textContent = playerScore;
        resultDiv.textContent = '🎉 You Win!';
        resultDiv.className = 'result win';
    } else if (winner === 'computer') {
        computerScore++;
        computerScoreDiv.textContent = computerScore;
        resultDiv.textContent = '💻 Computer Wins!';
        resultDiv.className = 'result lose';
    } else {
        resultDiv.textContent = '🤝 It\'s a Draw!';
        resultDiv.className = 'result draw';
    }
    
    countdownDiv.textContent = '';
    playButton.disabled = false;
    isPlaying = false;
}

// Determine winner
function determineWinner(player, computer) {
    if (player === computer) return 'draw';
    
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'player';
    }
    
    return 'computer';
}

// Reset scores
function resetScores() {
    playerScore = 0;
    computerScore = 0;
    playerScoreDiv.textContent = '0';
    computerScoreDiv.textContent = '0';
    playerChoice.textContent = '❓';
    computerChoice.textContent = '❓';
    resultDiv.textContent = '';
    resultDiv.className = 'result';
    countdownDiv.textContent = '';
}

// Helper function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Event listeners
playButton.addEventListener('click', playRound);
resetButton.addEventListener('click', resetScores);

// Start the app
init();
