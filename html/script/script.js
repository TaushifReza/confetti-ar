document.addEventListener("DOMContentLoaded", () => {
    // Camera permission check
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(function (stream) {
            console.log('Camera access granted');
            // Stop the stream since we just needed permission
            stream.getTracks().forEach(track => track.stop());
        })
        .catch(function (error) {
            console.error('Camera access denied', error);
            alert("Permission denied: Please enable camera access.");
        });

    // Get model elements
    const confettiModel = document.getElementById('confettiModel');
    const balloonModel = document.getElementById('balloonModel');
    const target = document.getElementById('target');
    const arScene = document.getElementById('arScene');

    // Track if animations have been triggered
    let animationsTriggered = false;

    // Setup target detection events
    target.addEventListener('targetFound', event => {
        console.log('🎯 Target Found - Showing Models!');

        // Show both models when target is detected
        confettiModel.setAttribute('visible', 'true');
        balloonModel.setAttribute('visible', 'true');

        // Confetti entrance animation
        confettiModel.setAttribute('animation__entrance', {
            property: 'scale',
            from: '0.1 0.1 0.1',
            to: '3.5 3.5 3.5',
            dur: 1000,
            easing: 'easeOutBack'
        });

        // Confetti rotation animation
        confettiModel.setAttribute('animation__rotate', {
            property: 'rotation',
            from: '0 0 0',
            to: '0 360 0',
            dur: 8000,
            easing: 'linear',
            loop: true
        });

        // Balloon rising animation - from bottom to top (one-time)
        balloonModel.setAttribute('animation__rise', {
            property: 'position.y',
            from: '-3',
            to: '2',
            dur: 4000,
            easing: 'easeOutQuad'
        });

        // Balloon floating at top - gentle drift
        setTimeout(() => {
            balloonModel.setAttribute('animation__float', {
                property: 'position.x',
                from: '-0.8',
                to: '0.8',
                dur: 3000,
                easing: 'easeInOutSine',
                loop: true,
                dir: 'alternate'
            });

            balloonModel.setAttribute('animation__bob', {
                property: 'position.y',
                from: '2',
                to: '2.5',
                dur: 2500,
                easing: 'easeInOutSine',
                loop: true,
                dir: 'alternate'
            });
        }, 4000); // Start floating after rise animation completes

        // Balloon entrance scale animation
        balloonModel.setAttribute('animation__entrance', {
            property: 'scale',
            from: '0.1 0.1 0.1',
            to: '1 1 1',
            dur: 1500,
            easing: 'easeOutBounce'
        });

        // Optional: Balloon slight rotation for realism
        balloonModel.setAttribute('animation__sway', {
            property: 'rotation',
            from: '0 -10 0',
            to: '0 10 0',
            dur: 3000,
            easing: 'easeInOutSine',
            loop: true,
            dir: 'alternate'
        });

        animationsTriggered = true;
    });

    target.addEventListener('targetLost', event => {
        console.log('Target Lost - Hiding Models');

        // Hide both models when target is lost
        confettiModel.setAttribute('visible', 'false');
        balloonModel.setAttribute('visible', 'false');

        // Remove all animations
        confettiModel.removeAttribute('animation__entrance');
        confettiModel.removeAttribute('animation__rotate');
        balloonModel.removeAttribute('animation__rise');
        balloonModel.removeAttribute('animation__float');
        balloonModel.removeAttribute('animation__bob');
        balloonModel.removeAttribute('animation__entrance');
        balloonModel.removeAttribute('animation__sway');

        animationsTriggered = false;
    });

    // Hide loading screen once the scene has loaded
    arScene.addEventListener('loaded', () => {
        console.log('A-Frame scene loaded');

        // Hide the loading screen
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.style.display = 'none';
    });

    // Model loading event listeners
    confettiModel.addEventListener('model-loaded', () => {
        console.log('✅ Confetti GLB model loaded successfully');
    });

    confettiModel.addEventListener('model-error', (e) => {
        console.error('❌ Error loading confetti model:', e);
    });

    balloonModel.addEventListener('model-loaded', () => {
        console.log('✅ Balloon GLB model loaded successfully');
    });

    balloonModel.addEventListener('model-error', (e) => {
        console.error('❌ Error loading balloon model:', e);
    });
});