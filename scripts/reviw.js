
// Get the submitted form information
const params = new URLSearchParams(window.location.search);

// Check that the required form fields were submitted
const product = params.get("productName");
const rating = params.get("rating");
const installationDate = params.get("installationDate");

// Get the counter element
const counterElement = document.querySelector("#reviewCounter");

if (product && rating && installationDate) {

    // Get the existing review count
    let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

    // Increase the counter
    reviewCount++;

    // Save the updated counter
    localStorage.setItem("reviewCount", reviewCount);

    // Display the updated counter
    counterElement.textContent = reviewCount;

} else {
    // Handle direct visits without a valid submission
    counterElement.textContent =
        Number(localStorage.getItem("reviewCount")) || 0;
}
