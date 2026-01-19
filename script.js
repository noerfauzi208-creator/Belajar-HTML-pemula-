let waktu = 120;
let timerInterval;

window.onload = function () {
    mulaiTimer();
};

function mulaiTimer() {
    timerInterval = setInterval(function () {
        waktu--;
        document.getElementById("timer").textContent =
            `⏱️ Waktu: ${waktu} detik`;

        if (waktu <= 0) {
            clearInterval(timerInterval);
            cekJawaban();
            nonaktifkanPilihan();
            document.getElementById("timer").textContent =
                "⏰ Waktu habis!";
        }
    }, 1000);
}

function cekJawaban() {
    clearInterval(timerInterval);

    let skor = 0;
    const kunci = {
        q1: "b",
        q2: "c",
        q3: "b",
        q4: "c",
        q5: "c"
    };

    for (let soal in kunci) {
        const jawaban = document.querySelector(
            `input[name="${soal}"]:checked`
        );
        if (jawaban && jawaban.value === kunci[soal]) {
            skor += 20;
        }
    }

    let status = skor < 70 ? "TIDAK LULUS" : "LULUS";

    document.getElementById("hasil").innerHTML =
        `Skor Anda: ${skor}<br>Status: ${status}`;

    nonaktifkanPilihan();
}

function nonaktifkanPilihan() {
    const inputs = document.querySelectorAll('input[type="radio"]');
    inputs.forEach(input => input.disabled = true);
}

function ulangKuis() {
    clearInterval(timerInterval);
    document.getElementById("quizForm").reset();
    document.getElementById("hasil").innerHTML = "";
    waktu = 60;
    document.getElementById("timer").textContent =
        "⏱️ Waktu: 60 detik";

    const inputs = document.querySelectorAll('input[type="radio"]');
    inputs.forEach(input => input.disabled = false);

    mulaiTimer();
}