
// ========================================
// Count Images Game
// นับรูปภาพแล้วเลือกตัวเลข
// ========================================


// ----------------------------------------
// ตั้งค่าเกม
// ----------------------------------------

const gameConfig = {
    totalQuestions: 5,
    minCount: 1,
    maxCount: 10,
    recentLimit: 20
};


// ----------------------------------------
// คลังสิ่งของ
// ----------------------------------------

const items = [
    {
        item: "🍎",
        name: "แอปเปิล",
        unit: "ลูก"
    },
    {
        item: "🍊",
        name: "ส้ม",
        unit: "ลูก"
    },
    {
        item: "🍌",
        name: "กล้วย",
        unit: "ลูก"
    },
    {
        item: "🍓",
        name: "สตรอว์เบอร์รี",
        unit: "ลูก"
    },
    {
        item: "🍉",
        name: "แตงโม",
        unit: "ลูก"
    },
    {
        item: "🥝",
        name: "กีวี",
        unit: "ลูก"
    },
    {
        item: "🍐",
        name: "ลูกแพร์",
        unit: "ลูก"
    },
    {
        item: "🍒",
        name: "เชอร์รี",
        unit: "ลูก"
    },
    {
        item: "🥭",
        name: "มะม่วง",
        unit: "ลูก"
    },
    {
        item: "🍍",
        name: "สับปะรด",
        unit: "ลูก"
    },
    {
        item: "🍑",
        name: "ลูกพีช",
        unit: "ลูก"
    },
    {
        item: "🍋",
        name: "มะนาวเหลือง",
        unit: "ลูก"
    },
    {
        item: "🍈",
        name: "เมลอน",
        unit: "ลูก"
    },
    {
        item: "🍇",
        name: "องุ่น",
        unit: "พวง"
    },
    {
        item: "🥥",
        name: "มะพร้าว",
        unit: "ลูก"
    },
    {
        item: "🥑",
        name: "อะโวคาโด",
        unit: "ลูก"
    },
    {
        item: "🍅",
        name: "มะเขือเทศ",
        unit: "ลูก"
    },
    {
        item: "🫐",
        name: "บลูเบอร์รี",
        unit: "ลูก"
    },
    {
        item: "🍏",
        name: "แอปเปิลเขียว",
        unit: "ลูก"
    },
    {
        item: "🍊",
        name: "ส้ม",
        unit: "ลูก"
    },
    {
        item: "🍋",
        name: "เลมอน",
        unit: "ลูก"
    },
    {
        item: "🍑",
        name: "พีช",
        unit: "ลูก"
    },
    {
        item: "🍒",
        name: "เชอร์รี",
        unit: "ลูก"
    },
    {
        item: "🥝",
        name: "กีวี",
        unit: "ลูก"
    },
    {
        item: "🍈",
        name: "แคนตาลูป",
        unit: "ลูก"
    },
    {
        item: "🍐",
        name: "แพร์",
        unit: "ลูก"
    },
    {
        item: "🥭",
        name: "มะม่วงสุก",
        unit: "ลูก"
    },
    {
        item: "🍍",
        name: "สับปะรด",
        unit: "ลูก"
    },
    {
        item: "🥥",
        name: "มะพร้าว",
        unit: "ลูก"
    },
    {
        item: "🫐",
        name: "เบอร์รี",
        unit: "ลูก"
    },
    {
        item: "🍇",
        name: "องุ่นเขียว",
        unit: "พวง"
    },
    {
        item: "🍇",
        name: "องุ่นม่วง",
        unit: "พวง"
    },
    {
        item: "🍉",
        name: "แตงโมแดง",
        unit: "ลูก"
    },
    {
        item: "🍓",
        name: "สตรอว์เบอร์รี",
        unit: "ลูก"
    },
    {
        item: "🍎",
        name: "แอปเปิลแดง",
        unit: "ลูก"
    },
    {
        item: "🍏",
        name: "แอปเปิลเขียว",
        unit: "ลูก"
    },
    {
        item: "🍊",
        name: "ส้มเขียวหวาน",
        unit: "ลูก"
    },
    {
        item: "🍋",
        name: "มะนาว",
        unit: "ลูก"
    },
    {
        item: "🥭",
        name: "มะม่วง",
        unit: "ลูก"
    },
    {
        item: "🍌",
        name: "กล้วยหอม",
        unit: "ลูก"
    },
    {
        item: "🥑",
        name: "อะโวคาโด",
        unit: "ลูก"
    },
    {
        item: "🍅",
        name: "มะเขือเทศ",
        unit: "ลูก"
    },
    {
        item: "🫒",
        name: "มะกอก",
        unit: "ลูก"
    },
    {
        item: "🌰",
        name: "เกาลัด",
        unit: "ลูก"
    },
    {
        item: "🥜",
        name: "ถั่วลิสง",
        unit: "เม็ด"
    },
    {
        item: "🌽",
        name: "ข้าวโพด",
        unit: "ฝัก"
    },
    {
        item: "🍠",
        name: "มันเทศ",
        unit: "หัว"
    },
    {
        item: "🥕",
        name: "แครอต",
        unit: "หัว"
    },
    {
        item: "🍆",
        name: "มะเขือม่วง",
        unit: "ลูก"
    }
];


// ----------------------------------------
// ตัวแปรเกม
// ----------------------------------------

let questions = [];

let currentRound = 0;
let score = 0;
let correctCount = 0;
let answered = false;

let recentQuestions = [];


// ----------------------------------------
// สร้างโจทย์
// ----------------------------------------

function createQuestion() {

    let question;

    do {

        const randomItem =
            items[
                Math.floor(
                    Math.random() * items.length
                )
            ];

        const count =
            Math.floor(
                Math.random() *
                (
                    gameConfig.maxCount -
                    gameConfig.minCount +
                    1
                )
            ) +
            gameConfig.minCount;

        question = {
            item: randomItem.item,
            name: randomItem.name,
            unit: randomItem.unit,
            count: count,
            question:
                `มี${randomItem.name}กี่${randomItem.unit}?`
        };

    } while (
        recentQuestions.some(q =>
            q.item === question.item &&
            q.count === question.count
        )
    );


    recentQuestions.push(question);


    if (
        recentQuestions.length >
        gameConfig.recentLimit
    ) {
        recentQuestions.shift();
    }


    return question;
}


// ----------------------------------------
// สร้างชุดโจทย์
// ----------------------------------------

function createQuestions(total) {

    const result = [];

    while (result.length < total) {

        const question =
            createQuestion();

        const duplicate =
            result.some(q =>
                q.item === question.item &&
                q.count === question.count
            );

        if (!duplicate) {
            result.push(question);
        }
    }

    return result;
}


// ----------------------------------------
// สุ่มตัวเลือก
// ----------------------------------------

function createChoices(correctAnswer) {

    const choices = [
        correctAnswer
    ];


    const min =
        Math.max(
            gameConfig.minCount,
            correctAnswer - 3
        );


    const max =
        Math.min(
            gameConfig.maxCount,
            correctAnswer + 3
        );


    while (choices.length < 4) {

        const number =
            Math.floor(
                Math.random() *
                (max - min + 1)
            ) +
            min;


        if (!choices.includes(number)) {
            choices.push(number);
        }
    }


    return choices;
}


// ----------------------------------------
// สลับตำแหน่งข้อมูล
// ----------------------------------------

function shuffle(array) {

    return array.sort(() =>
        Math.random() - 0.5
    );
}


// ----------------------------------------
// โหลดโจทย์
// ----------------------------------------

function loadQuestion() {

    if (
        currentRound >=
        questions.length
    ) {
        finishGame();
        return;
    }


    answered = false;


    const question =
        questions[currentRound];


    // ----------------------------------------
    // อัปเดตข้อมูลข้อสอบ
    // ----------------------------------------

    document.getElementById("round").innerText =
        currentRound + 1;


    document.getElementById("questionText").innerText =
        question.question;


    // ----------------------------------------
    // ล้างผลลัพธ์จากข้อก่อน
    // ----------------------------------------

    document.getElementById("resultMessage").innerText =
        "";


    document.getElementById("feedbackImage").innerHTML =
        "";


    // ----------------------------------------
    // แสดงรูปสิ่งของ
    // ----------------------------------------

    renderImages(
        question.item,
        question.count
    );


    // ----------------------------------------
    // สร้างตัวเลือกใหม่
    // ----------------------------------------

    renderChoices(
        question.count
    );
}


// ----------------------------------------
// แสดงรูปภาพ
// ----------------------------------------

function renderImages(item, count) {

    let html = "";


    for (
        let i = 0;
        i < count;
        i++
    ) {

        html += `
            <span>${item}</span>
        `;
    }


    document.getElementById("questionImages").innerHTML =
        html;
}


// ----------------------------------------
// แสดงตัวเลือก
// ----------------------------------------

function renderChoices(correctAnswer) {

    const choices =
        shuffle(
            createChoices(correctAnswer)
        );


    let html = "";


    choices.forEach(number => {

        html += `
            <button
                class="btn btn-primary choice-btn"
                type="button"
                onclick="checkAnswer(${number})">
                ${number}
            </button>
        `;

    });


    document.getElementById("choicesArea").innerHTML =
        html;
}


// ----------------------------------------
// ตรวจคำตอบ
// ----------------------------------------

function checkAnswer(selected) {

    if (answered) {
        return;
    }


    answered = true;


    // ----------------------------------------
    // ข้อมูลโจทย์ปัจจุบัน
    // ----------------------------------------

    const question =
        questions[currentRound];


    const message =
        document.getElementById("resultMessage");


    const feedback =
        document.getElementById("feedbackImage");


    // ----------------------------------------
    // ตอบถูก
    // ----------------------------------------

    if (
        selected === question.count
    ) {

        score++;
        correctCount++;


        document.getElementById("score").innerText =
            score;


        document.getElementById("correctCount").innerText =
            correctCount;


        message.style.color =
            "#28a745";


        message.innerText =
            "✨ ถูกต้องครับ เก่งมาก!";


        feedback.innerHTML = `
            <img
                src="../../../../Assets/images/feedback/correct.png"
                alt="ดีใจ">
        `;
    }


    // ----------------------------------------
    // ตอบผิด
    // ----------------------------------------

    else {

        message.style.color =
            "#dc3545";


        message.innerText =
            `❌ ไม่เป็นไรนะ คำตอบคือ ${question.count}`;


        feedback.innerHTML = `
            <img
                src="../../../../Assets/images/feedback/wrong.png"
                alt="ลองใหม่">
        `;
    }


    // ----------------------------------------
    // ปิดปุ่มคำตอบ
    // ----------------------------------------

    disableChoices();


    // ----------------------------------------
    // ไปข้อถัดไป
    // ----------------------------------------

    currentRound++;


    // ----------------------------------------
    // รอ 1.5 วินาที
    // แล้วโหลดโจทย์ใหม่
    // ----------------------------------------

    setTimeout(
        loadQuestion,
        1500
    );
}


// ----------------------------------------
// ปิดปุ่มตัวเลือก
// ----------------------------------------

function disableChoices() {

    const buttons =
        document.querySelectorAll(
            ".choice-btn"
        );


    buttons.forEach(button => {

        button.disabled = true;

    });
}


// ----------------------------------------
// จบเกม
// ----------------------------------------

function finishGame() {

    document.getElementById("questionText").innerText =
        "🎉 เล่นจบแล้ว!";


    document.getElementById("questionImages").innerHTML = `
        <div class="game-finished">

            <div class="emoji">🏆</div>

            <h3>เก่งมากครับ!</h3>

            <p>
                คุณตอบถูก
                <strong>${correctCount}</strong>
                จาก
                <strong>${questions.length}</strong>
                ข้อ
            </p>

        </div>
    `;


    document.getElementById("choicesArea").innerHTML = `
        <button
            class="btn btn-success choice-btn"
            type="button"
            onclick="restartGame()">
            🔄 เล่นอีกครั้ง
        </button>
    `;


    document.getElementById("feedbackImage").innerHTML = "";


    document.getElementById("resultMessage").innerText =
        "";


    document.getElementById("round").innerText =
        questions.length;
}


// ----------------------------------------
// เริ่มเกมใหม่
// ----------------------------------------

function restartGame() {

    currentRound = 0;
    score = 0;
    correctCount = 0;
    answered = false;


    // ----------------------------------------
    // ล้างประวัติโจทย์เก่า
    // ----------------------------------------

    recentQuestions = [];


    // ----------------------------------------
    // สร้างโจทย์ชุดใหม่
    // ----------------------------------------

    questions =
        createQuestions(
            gameConfig.totalQuestions
        );


    // ----------------------------------------
    // รีเซ็ตคะแนน
    // ----------------------------------------

    document.getElementById("score").innerText =
        "0";


    document.getElementById("correctCount").innerText =
        "0";


    // ----------------------------------------
    // ล้าง Feedback เก่า
    // ----------------------------------------

    document.getElementById("feedbackImage").innerHTML =
        "";


    document.getElementById("resultMessage").innerText =
        "";


    // ----------------------------------------
    // โหลดข้อแรก
    // ----------------------------------------

    loadQuestion();
}


// ----------------------------------------
// กลับหน้าเมนู
// ----------------------------------------

function goBack() {

    window.location.href =
        "../../../../levels/kindergarten/math/index.html";
}


// ----------------------------------------
// เริ่มเกม (ครอบด้วย DOMContentLoaded)
// ----------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("totalRound").innerText =
        gameConfig.totalQuestions;

    questions =
        createQuestions(
            gameConfig.totalQuestions
        );

    loadQuestion();
});

