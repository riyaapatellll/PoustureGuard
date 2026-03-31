const videoElement = document.getElementsByClassName('input_video')[0];
const canvasElement = document.getElementsByClassName('output_canvas')[0];
const canvasCtx = canvasElement.getContext('2d');

const statusText = document.getElementById('status-text');
const neckAngleText = document.getElementById('neck-angle');
const postureStatus = document.getElementById('posture-status');
const overlay = document.getElementById('status-overlay');
const calibrateBtn = document.getElementById('calibrate-btn');

let calibratedMetrics = null;
let isCalibrating = false;

// We use an audio beep for alerts
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function beep() {
    let oscillator = audioCtx.createOscillator();
    let gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    gainNode.gain.value = 0.1;
    oscillator.frequency.value = 400;
    oscillator.type = "sine";
    oscillator.start();
    setTimeout(() => oscillator.stop(), 200);
}

let lastBeepTime = 0;

function calculateDistance(point1, point2) {
    return Math.sqrt(Math.pow(point1.x - point2.x, 2) + Math.pow(point1.y - point2.y, 2));
}

function onResults(results) {
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

    if (results.poseLandmarks) {
        // Draw Pose
        drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS,
            {color: '#58a6ff', lineWidth: 4});
        drawLandmarks(canvasCtx, results.poseLandmarks,
            {color: '#bc8cff', lineWidth: 2, radius: 4});

        // Points
        const nose = results.poseLandmarks[0];
        const leftShoulder = results.poseLandmarks[11];
        const rightShoulder = results.poseLandmarks[12];
        const leftEar = results.poseLandmarks[7];
        const rightEar = results.poseLandmarks[8];

        // Mid shoulder
        const midShoulder = {
            x: (leftShoulder.x + rightShoulder.x) / 2,
            y: (leftShoulder.y + rightShoulder.y) / 2
        };

        // Current metrics
        const neckLengthList = [
            calculateDistance(nose, leftShoulder),
            calculateDistance(nose, rightShoulder)
        ];
        // Average neck length relative to shoulder width (scale invariant)
        const shoulderWidth = calculateDistance(leftShoulder, rightShoulder);
        const relativeNeckRatio = ((neckLengthList[0] + neckLengthList[1]) / 2) / shoulderWidth;

        // Angle of neck
        const dy = midShoulder.y - nose.y;
        const dx = midShoulder.x - nose.x;
        let neckAngle = Math.abs(Math.atan2(dy, dx) * 180 / Math.PI);
        // Vertical implies angle near 90
        let angleDeviation = Math.abs(90 - neckAngle);
        
        neckAngleText.textContent = `${angleDeviation.toFixed(1)}°`;

        if (isCalibrating) {
            calibratedMetrics = {
                ratio: relativeNeckRatio,
                angle: angleDeviation
            };
            isCalibrating = false;
            statusText.textContent = "Calibrated";
            overlay.style.backgroundColor = "rgba(46, 160, 67, 0.8)";
            setTimeout(() => { overlay.style.display = "none"; }, 2000);
            return;
        }

        if (calibratedMetrics) {
            const ratioDiff = Math.abs(relativeNeckRatio - calibratedMetrics.ratio);
            const angleDiff = Math.abs(angleDeviation - calibratedMetrics.angle);

            // Simple threshold: If user drops head drastically or leans
            if (angleDiff > 15 || ratioDiff > 0.4) {
                postureStatus.textContent = "Slouching Detected!";
                postureStatus.className = "value bad";
                overlay.style.display = "block";
                overlay.style.backgroundColor = "rgba(248, 81, 73, 0.8)";
                statusText.textContent = "Please sit upright!";
                
                const now = Date.now();
                if (now - lastBeepTime > 3000) { 
                    beep(); // alert every 3s
                    lastBeepTime = now;
                }
            } else {
                postureStatus.textContent = "Good Posture";
                postureStatus.className = "value good";
                overlay.style.display = "none";
            }
        } else {
            statusText.textContent = "Please sit upright and click Calibrate";
            overlay.style.display = "block";
            overlay.style.backgroundColor = "rgba(0,0,0,0.6)";
        }
    }
    canvasCtx.restore();
}

const pose = new Pose({locateFile: (file) => {
    return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
}});

pose.setOptions({
    modelComplexity: 1,
    smoothLandmarks: true,
    enableSegmentation: false,
    smoothSegmentation: false,
    minDetectionConfidence: 0.5,
    minTrackingConfidence: 0.5
});

pose.onResults(onResults);

const camera = new Camera(videoElement, {
    onFrame: async () => {
        await pose.send({image: videoElement});
    },
    width: 640,
    height: 480
});

calibrateBtn.addEventListener('click', () => {
    if(audioCtx.state === 'suspended') { audioCtx.resume(); }
    isCalibrating = true;
});

// Start Camera
camera.start();
