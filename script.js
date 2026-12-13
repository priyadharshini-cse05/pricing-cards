
// Get the billing toggle
const billingToggle = document.getElementById("billingToggle");

// Get all pricing elements
const prices = document.querySelectorAll(".price");

// Change prices when toggle is clicked
billingToggle.addEventListener("change", function () {

    // Check billing cycle
    const isYearly = billingToggle.checked;

    // Update each pricing card
    prices.forEach(function (price) {

        // Get monthly and yearly prices
        const monthlyPrice = price.getAttribute("data-monthly");
        const yearlyPrice = price.getAttribute("data-yearly");

        // Change price based on selection
        if (isYearly) {

            price.innerHTML = "₹" + yearlyPrice + " <span>/ year</span>";

        } else {

            price.innerHTML = "₹" + monthlyPrice + " <span>/ month</span>";

        }

    });

});
