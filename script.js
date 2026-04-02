const container = document.querySelector(".container");
const boxs = document.querySelectorAll(".js-box");
const subButton = document.querySelector(".js-sub-button");

let rating = "";

boxs.forEach((box, index) => {
  box.addEventListener("click", () => {
    boxs.forEach((b) => {
      b.style.backgroundColor = "";
      b.style.color = "";
    });
    box.style.backgroundColor = "hsl(0, 100%, 100%)";
    box.style.color = "black";
    console.log(box.textContent);
    rating = box.textContent;
  });
});

subButton.addEventListener("click", () => {
  if (!rating) {
    alert("Please choose rating before submitting");
    return;
  }
  let html = `
     <div class="thanks-card">
            <img src="./images/illustration-thank-you.svg" alt="Thank you sg">
            <section class="user-rating">
                You selected ${rating} out of 5
            </section>
            <h2>Thank you!</h2>
            <p>We appreciate you taking the time to give a rating. If you ever need more support,
                don’t hesitate to get in touch!</p>
        </div>
    `;
  container.innerHTML = html;
});
