const radios = document.querySelectorAll("input[name='plan']");
const priceValue = document.getElementById("priceValue");
const planName = document.querySelector(".plan-name");

const proFeature = document.getElementById("proFeature");
const premiumFeature = document.getElementById("premiumFeature");

const plans = {
  1: { price: 12, name: "Starter", pro: false, premium: false },
  2: { price: 19, name: "Pro", pro: true, premium: false },
  3: { price: 29, name: "Team", pro: true, premium: true },
  4: { price: 39, name: "Business", pro: true, premium: true },
  5: { price: 55, name: "Enterprise", pro: true, premium: true }
};

radios.forEach(radio => {
  radio.addEventListener("change", () => {
    const plan = plans[radio.value];

    priceValue.textContent = plan.price;
    priceValue.style.transform = "scale(1.2)";
    setTimeout(() => priceValue.style.transform = "scale(1)", 180);

    planName.textContent = plan.name;

    proFeature.classList.toggle("show", plan.pro);
    premiumFeature.classList.toggle("show", plan.premium);
  });
});
