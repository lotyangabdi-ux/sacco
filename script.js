const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const backTop = document.getElementById("backTop");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "◐";
});

window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 500);
});

backTop.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

const money = value => new Intl.NumberFormat("en-UG").format(Math.round(value));

document.getElementById("loanForm").addEventListener("submit", event => {
  event.preventDefault();
  const amount = Number(document.getElementById("loanAmount").value);
  const rate = Number(document.getElementById("interestRate").value);
  const months = Number(document.getElementById("loanPeriod").value);

  if (!amount || amount <= 0 || months <= 0 || rate < 0) return;

  // Simple SACCO-style flat interest estimate.
  const interest = amount * (rate / 100);
  const total = amount + interest;
  const monthly = total / months;

  document.getElementById("loanResult").innerHTML = `
    <p>Loan Amount: <strong>UGX ${money(amount)}</strong></p>
    <p>Interest: <strong>UGX ${money(interest)}</strong></p>
    <p>Total Repayment: <strong>UGX ${money(total)}</strong></p>
    <p>Monthly Payment: <strong>UGX ${money(monthly)}</strong></p>
  `;
});

document.getElementById("memberForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const message = document.getElementById("formMessage");
  message.textContent = `✓ Thank you, ${name || "member"}! Your membership application has been received.`;
  event.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
