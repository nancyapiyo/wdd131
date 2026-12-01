const reviewCountElement = document.querySelector("#reviewCount");
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
reviewCount += 1;
localStorage.setItem("reviewCount", reviewCount);

reviewCountElement.textContent = `Reviews completed: ${reviewCount}`;
