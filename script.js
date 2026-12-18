

function vote(button, choice) {

    const card = button.parentElement;

    if (card.dataset.voted === "true") {
        alert("You have already voted on this debate!");
        return;
    }

    let agree = Number(card.dataset.agree || 0);
    let disagree = Number(card.dataset.disagree || 0);

    if (choice === "agree") {
        agree++;
    } else {
        disagree++;
    }

    card.dataset.agree = agree;
    card.dataset.disagree = disagree;
    card.dataset.voted = "true";

    const total = agree + disagree;

    const agreePercent = Math.round((agree / total) * 100);
    const disagreePercent = 100 - agreePercent;

    card.querySelector(".result").innerText =
        "AGREE: " + agreePercent + "% | DISAGREE: " +
        disagreePercent + "%";

    const buttons = card.querySelectorAll("button");

    buttons.forEach(btn => btn.disabled = true);
}


