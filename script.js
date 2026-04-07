document.addEventListener('DOMContentLoaded', () => {
    const rollBtn = document.getElementById('roll-btn');
    const dice = document.getElementById('dice');

    // Mapping of dice number to [rotateX, rotateY] degrees to show that face
    const rotations = {
        1: [0, 0],
        2: [-90, 0],
        3: [0, -90],
        4: [0, 90],
        5: [90, 0],
        6: [0, 180]
    };

    rollBtn.addEventListener('click', () => {
        // Generate random number 1-6
        const randomNumber = Math.floor(Math.random() * 6) + 1;
        const [targetX, targetY] = rotations[randomNumber];

        // Add rolling class for animation
        // We'll reset transform first to ensure animation plays nicely if we want to "wind up"
        // But for a chaos roll, we can just add the class.

        // Reset the dice to a neutral state or keep current? 
        // To re-trigger animation, we might need to remove and re-add class.
        dice.style.animation = 'none';
        dice.offsetHeight; /* trigger reflow */
        dice.style.animation = 'roll 1s ease-in-out';

        // Disable button during roll
        rollBtn.disabled = true;

        setTimeout(() => {
            // Apply the final transform
            // We need to keep the transform that shows the face.
            // But the animation ends at some rotation. The transition handles the smooth snap if we used transition.
            // Since we use animation, we should just set the final transform.

            dice.style.animation = 'none';
            dice.style.transform = `translateZ(-50px) rotateX(${targetX}deg) rotateY(${targetY}deg)`;

            rollBtn.disabled = false;

            // Note: The hidden images logic is still implicitly satisfied because the faces contain the images.
            // The prompt asked for "random image comes", in our case the face comes which contains the image.

        }, 1000); // 1s matches the animation duration
    });
});
