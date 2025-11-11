// Wait for DOM ready so element exists
document.addEventListener("DOMContentLoaded", function () {
  const line = document.getElementById("line");

  if (!line) {
    // Defensive: if element is missing, log and stop
    console.error("Element with id 'line' not found.");
    return;
  }

  let angle = 0;

  // Increase by 2 degrees every 20ms as requested
  setInterval(() => {
    angle = (angle + 2) % 360; // keep angle bounded, helps with very large numbers
    // Keep translate part so the element remains centered
    line.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
  }, 20);
});
