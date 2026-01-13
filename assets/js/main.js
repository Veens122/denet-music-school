// Enhanced Services Tabs
const serviceTabs = document.querySelectorAll(".service-tab");
const serviceContents = document.querySelectorAll(".service-content");

serviceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active class from all tabs and contents
    serviceTabs.forEach((t) => t.classList.remove("active"));
    serviceContents.forEach((c) => c.classList.remove("active"));

    // Add active class to clicked tab
    tab.classList.add("active");

    // Show corresponding content
    const serviceType = tab.getAttribute("data-service");
    document.getElementById(`${serviceType}-content`).classList.add("active");
  });
});

// Testimonial Slider
const slidesContainer = document.getElementById("slidesContainer");
const sliderButtons = document.querySelectorAll(".slider-btn");
let currentSlide = 0;

function showSlide(slideIndex) {
  // Update slide position
  if (slidesContainer) {
    slidesContainer.style.transform = `translateX(-${slideIndex * 100}%)`;
  }

  // Update active button
  sliderButtons.forEach((btn, index) => {
    if (index === slideIndex) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  currentSlide = slideIndex;
}

// Initialize testimonial slider only if elements exist
if (slidesContainer && sliderButtons.length > 0) {
  // Add click events to slider buttons
  sliderButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      showSlide(index);
    });
  });

  // Auto-advance slides every 5 seconds
  setInterval(() => {
    let nextSlide = currentSlide + 1;
    if (nextSlide >= sliderButtons.length) {
      nextSlide = 0;
    }
    showSlide(nextSlide);
  }, 5000);
}

// FAQ Toggle Functionality
function toggleFAQ(index) {
  const faqItems = document.querySelectorAll(".faq-item");

  if (faqItems.length > index) {
    const faqItem = faqItems[index];
    const faqQuestion = faqItem.querySelector(".faq-question");
    const faqAnswer = faqItem.querySelector(".faq-answer");
    const faqToggle = faqItem.querySelector(".faq-toggle");

    // Close all other FAQ items
    document.querySelectorAll(".faq-item").forEach((item, i) => {
      if (i !== index) {
        item.querySelector(".faq-question").classList.remove("active");
        item.querySelector(".faq-answer").classList.remove("active");
        item.querySelector(".faq-toggle").textContent = "+";
      }
    });

    // Toggle current FAQ item
    faqQuestion.classList.toggle("active");
    faqAnswer.classList.toggle("active");
    faqToggle.textContent = faqQuestion.classList.contains("active")
      ? "−"
      : "+";
  }
}

// Add event listeners to FAQ questions if they exist
document.querySelectorAll(".faq-question").forEach((question, index) => {
  question.addEventListener("click", () => toggleFAQ(index));
});

// Enrollment Form Submission
const enrollmentForm = document.getElementById("enrollmentForm");
if (enrollmentForm) {
  enrollmentForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("enroll-name").value;
    const phone = document.getElementById("enroll-phone").value;
    const interest = document.getElementById("enroll-interest").value;
    const level = document.getElementById("enroll-level").value;

    // In a real application, you would send this data to a server
    // For this example, we'll just show an alert
    alert(
      `Thank you ${name}! Your enrollment request for ${interest} lessons (${level} level) has been received. We will contact you at ${phone} within 24 hours to complete your registration.`
    );

    // Reset form
    enrollmentForm.reset();
  });
}

// Initialize service tabs if they exist
if (serviceTabs.length > 0 && serviceContents.length > 0) {
  // Set default active tab on page load
  document.querySelector('[data-service="music-school"]').click();
}
