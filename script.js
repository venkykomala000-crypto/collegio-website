// COLLEGIO starter website. Add your deployed Google Apps Script URL below to enable form submissions.
const GOOGLE_SCRIPT_URL = ""; // Example: https://script.google.com/macros/s/DEPLOYMENT_ID/exec

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".course-card").forEach(card => {
  card.addEventListener("click", () => {
    const select = document.querySelector('select[name="course"]');
    if (select) select.value = card.dataset.course;
  });
});

const searchInput = document.querySelector("#collegeSearch");
const courseFilter = document.querySelector("#courseFilter");
function updateSearch() {
  const term = searchInput.value.trim();
  const course = courseFilter.value;
  if (term || course) {
    document.querySelector("#apply").scrollIntoView({behavior:"smooth"});
    const branch = document.querySelector('input[name="branch"]');
    const courseSelect = document.querySelector('select[name="course"]');
    if (branch && term) branch.value = term;
    if (courseSelect && course) courseSelect.value = course;
    document.querySelector("#formMessage").textContent = "Tell us what you are looking for and our team can help you explore suitable options.";
  } else {
    document.querySelector("#college-list").scrollIntoView({behavior:"smooth"});
  }
}
document.querySelector(".search-controls .button").addEventListener("click", e => {
  e.preventDefault();
  updateSearch();
});

document.querySelector("#studentForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.querySelector("#formMessage");
  const button = form.querySelector("button[type=submit]");
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  if (!data.consent) {
    message.textContent = "Please agree to be contacted before submitting.";
    return;
  }
  if (!GOOGLE_SCRIPT_URL) {
    message.textContent = "The form is ready, but the Google Sheets connection is not configured yet. Follow the setup guide in the website folder.";
    message.classList.add("warning");
    return;
  }
  button.disabled = true;
  button.textContent = "Submitting...";
  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type":"application/x-www-form-urlencoded"},
      body: new URLSearchParams(data)
    });
    form.reset();
    message.textContent = "Thank you! Your enquiry has been submitted. Our team will contact you.";
    message.classList.remove("warning");
  } catch (error) {
    message.textContent = "Submission could not be sent. Please try again or contact us directly.";
    message.classList.add("warning");
  } finally {
    button.disabled = false;
    button.innerHTML = 'Submit enquiry <span>↗</span>';
  }
});
