const bookingForm = document.querySelector('.booking-form');
const statusMessage = document.querySelector('.form-status');
const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const formatFormData = (formData) => {
  const entries = Array.from(formData.entries());
  return entries
    .map(([key, value]) => {
      if (!value) return null;
      const label = key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^[a-z]/, (char) => char.toUpperCase());
      return `${label}: ${value}`;
    })
    .filter(Boolean)
    .join('\n');
};

const simulateNetworkRequest = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 1200);
  });

if (bookingForm) {
  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusMessage.textContent = 'Submitting your request...';
    bookingForm.classList.add('is-loading');

    const formData = new FormData(bookingForm);
    const messageBody = formatFormData(formData);

    try {
      await simulateNetworkRequest();
      statusMessage.textContent = 'Request received! Our concierge team will reach out shortly to finalize your service window.';
      bookingForm.reset();
      console.groupCollapsed('Booking submission');
      console.log(messageBody);
      console.groupEnd();
    } catch (error) {
      statusMessage.textContent = 'There was an issue submitting your request. Please try again or call our operations line.';
      console.error(error);
    } finally {
      bookingForm.classList.remove('is-loading');
    }
  });
} 
