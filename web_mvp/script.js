document.addEventListener('DOMContentLoaded', () => {
    const statusEl = document.getElementById('t-status');
    const speedEl = document.getElementById('t-speed');
    const feedStatus = document.getElementById('feed-status');
    const aiBox = document.getElementById('ai-detect-box');
    
    // Buttons
    const btnUp = document.getElementById('btn-up');
    const btnDown = document.getElementById('btn-down');
    const btnLeft = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');
    const btnStop = document.getElementById('btn-stop');
    const btnAiSim = document.getElementById('btn-ai-sim');

    let currentSpeed = 0;
    let isMoving = false;
    let aiSimActive = false;

    function updateTelemetry(statusText, speedVal, statusClass) {
        statusEl.textContent = statusText;
        statusEl.className = 't-val ' + statusClass;
        speedEl.textContent = speedVal + ' cm/s';
    }

    function moveRobot(direction) {
        if(aiSimActive) return; // Block manual if AI override is active
        isMoving = true;
        currentSpeed = 50;
        updateTelemetry(`MOVING ${direction.toUpperCase()}`, currentSpeed, 'moving');
        feedStatus.textContent = `Tracking motion: ${direction}...`;
    }

    function stopRobot(reason = 'MANUAL STOP') {
        isMoving = false;
        currentSpeed = 0;
        updateTelemetry(reason, currentSpeed, 'stopped');
        if(!aiSimActive) feedStatus.textContent = 'Awaiting Object Detection...';
    }

    // Event Listeners
    btnUp.addEventListener('click', () => moveRobot('forward'));
    btnDown.addEventListener('click', () => moveRobot('backward'));
    btnLeft.addEventListener('click', () => moveRobot('left'));
    btnRight.addEventListener('click', () => moveRobot('right'));
    btnStop.addEventListener('click', () => stopRobot());

    // AI Simulation
    btnAiSim.addEventListener('click', () => {
        if(aiSimActive) return;
        
        aiSimActive = true;
        moveRobot('forward (AI Mode)');
        feedStatus.textContent = 'AI Vision: Scanning...';
        btnAiSim.textContent = 'Simulating...';
        btnAiSim.style.opacity = '0.7';

        // Simulate finding a stop sign after 2 seconds
        setTimeout(() => {
            aiBox.classList.remove('hidden');
            feedStatus.textContent = 'AI Alert: STOP SIGN DETECTED!';
            feedStatus.style.color = '#ff003c';
            stopRobot('AI EMERGENCY STOP');
            
            // Reset after 3 seconds
            setTimeout(() => {
                aiBox.classList.add('hidden');
                aiSimActive = false;
                feedStatus.textContent = 'Awaiting Object Detection...';
                feedStatus.style.color = '#00f0ff';
                btnAiSim.textContent = 'Simulate AI Detection';
                btnAiSim.style.opacity = '1';
                stopRobot('IDLE');
            }, 3000);
        }, 2000);
    });
});
