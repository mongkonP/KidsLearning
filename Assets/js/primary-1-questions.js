(function (root) {
    "use strict";

    const totalQuestions = 5;
    const topics = {
        numbers: {
            title: "นับและรู้จักจำนวน 0–20",
            templates: [countToTen, countToTwenty, arabicToThai, thaiToArabic, numberInDailyLife, tensAndOnes, expandedForm]
        },
        relations: {
            title: "เปรียบเทียบ เรียงลำดับ และตำแหน่ง",
            templates: [equalOrDifferent, compareSize, orderNumbers, missingNumber, numberLinePosition, objectPosition, whatFollows]
        },
        "part-whole": {
            title: "ส่วนย่อยและส่วนรวม",
            templates: [
                rng => findMissingPart(rng, 6, 10),
                rng => findMissingPart(rng, 10, 20),
                combineParts,
                splitWithZero
            ]
        },
        addition: {
            title: "การบวก ผลรวมไม่เกิน 10",
            templates: [addWithinTen, addZero, addOnNumberLine, addPictureGroups, doubles, commutativeAddition, makeTen, additionStory]
        },
        subtraction: {
            title: "การลบจำนวนไม่เกิน 20",
            templates: [subtractNumbers, subtractNumbers, missingSubtrahend, subtractionStory]
        }
    };

    function randomInt(min, max, rng) {
        return min + Math.floor(rng() * (max - min + 1));
    }

    function shuffle(values, rng) {
        const result = values.slice();
        for (let i = result.length - 1; i > 0; i--) {
            const j = randomInt(0, i, rng);
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }

    function numericChoices(answer, rng, min, max) {
        const choices = [String(answer)];
        const candidates = [];
        for (let value = min; value <= max; value++) {
            if (value !== answer) candidates.push(String(value));
        }
        shuffle(candidates, rng).slice(0, 3).forEach(value => choices.push(value));
        return shuffle(choices, rng);
    }

    function textChoices(answer, candidates, rng) {
        const answerText = String(answer);
        const uniqueCandidates = Array.from(new Set(candidates.map(String)))
            .filter(value => value !== answerText);
        return shuffle([answerText, ...shuffle(uniqueCandidates, rng).slice(0, 3)], rng);
    }

    function numericQuestion(prompt, answer, explanation, rng, min, max) {
        return {
            prompt,
            answer: String(answer),
            explanation,
            choices: numericChoices(answer, rng, min, max)
        };
    }

    function textQuestion(prompt, answer, explanation, candidates, rng) {
        return {
            prompt,
            answer: String(answer),
            explanation,
            choices: textChoices(answer, candidates, rng)
        };
    }

    function thaiDigits(value) {
        return String(value).replace(/[0-9]/g, digit => "๐๑๒๓๔๕๖๗๘๙"[Number(digit)]);
    }

    function countToTen(rng) {
        const count = randomInt(0, 10, rng);
        return numericQuestion(
            `${count === 0 ? "ไม่มีลูกส้ม" : "🍊 ".repeat(count)}\nมีลูกส้มทั้งหมดกี่ลูก?`,
            count,
            `นับทีละลูก ได้ทั้งหมด ${count} ลูก`,
            rng, 0, 10
        );
    }

    function countToTwenty(rng) {
        const count = randomInt(11, 20, rng);
        return numericQuestion(
            `มีดินสอ ${"✏️ ".repeat(count)}\nดินสอทั้งหมดกี่แท่ง?`,
            count,
            `นับดินสอทั้งหมด ได้ ${count} แท่ง`,
            rng, 0, 20
        );
    }

    function arabicToThai(rng) {
        const value = randomInt(0, 20, rng);
        const correct = thaiDigits(value);
        const choices = Array.from({ length: 21 }, (_, number) => thaiDigits(number));
        return textQuestion(
            `จำนวน ${value} เขียนเป็นเลขไทยข้อใด?`,
            correct,
            `${value} เขียนเป็นเลขไทยได้ ${correct}`,
            choices, rng
        );
    }

    function thaiToArabic(rng) {
        const value = randomInt(0, 20, rng);
        return numericQuestion(
            `เลขไทย ${thaiDigits(value)} มีค่าเท่าใด?`,
            value,
            `เลขไทย ${thaiDigits(value)} ตรงกับเลข ${value}`,
            rng, 0, 20
        );
    }

    function numberInDailyLife(rng) {
        const value = randomInt(0, 20, rng);
        const settings = [
            "ป้ายเลขที่หน้าบ้าน",
            "หมายเลขบนเสื้อทีมกีฬา",
            "หมายเลขโต๊ะในห้องเรียน"
        ];
        const setting = settings[randomInt(0, settings.length - 1, rng)];
        return numericQuestion(
            `${setting}เขียนด้วยเลขไทย ${thaiDigits(value)}\nถ้าเขียนเป็นเลขอารบิกต้องเขียนอย่างไร?`,
            value,
            `เลขไทย ${thaiDigits(value)} มีค่าเท่ากับ ${value}`,
            rng, 0, 20
        );
    }

    function tensAndOnes(rng) {
        const value = randomInt(11, 20, rng);
        const ones = value % 10;
        return numericQuestion(
            `จำนวน ${value} มีหลักหน่วยเป็นเท่าใด?`,
            ones,
            `${value} มี 1 สิบ กับ ${ones} หน่วย`,
            rng, 0, 9
        );
    }

    function expandedForm(rng) {
        const value = randomInt(10, 20, rng);
        const tens = Math.floor(value / 10) * 10;
        const ones = value % 10;
        return numericQuestion(
            `${value} = ${tens} + □\nเติมจำนวนในช่องว่าง`,
            ones,
            `${value} เขียนเป็น ${tens} + ${ones}`,
            rng, 0, 10
        );
    }

    function equalOrDifferent(rng) {
        const left = randomInt(0, 20, rng);
        const right = rng() < 0.5 ? left : (left + randomInt(1, 20, rng)) % 21;
        const answer = left === right ? "=" : "≠";
        return textQuestion(
            `เติมเครื่องหมายที่ถูกต้อง\n${left} □ ${right}`,
            answer,
            `${left} ${answer} ${right}`,
            ["=", "≠"], rng
        );
    }

    function compareSize(rng) {
        const left = randomInt(0, 19, rng);
        let right = randomInt(0, 20, rng);
        while (right === left) right = randomInt(0, 20, rng);
        const answer = left < right ? "<" : ">";
        return textQuestion(
            `เลือกเครื่องหมายเปรียบเทียบ\n${left} □ ${right}`,
            answer,
            `${left} ${answer} ${right}`,
            ["<", ">", "="], rng
        );
    }

    function orderNumbers(rng) {
        const length = randomInt(3, 5, rng);
        const values = [];
        while (values.length < length) {
            const value = randomInt(10, 20, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ascending = rng() < 0.5;
        const answer = values.slice().sort((a, b) => ascending ? a - b : b - a);
        const shown = shuffle(values, rng).join(", ");
        const correct = answer.join(", ");
        const alternatives = [
            answer.slice().reverse().join(", "),
            answer.slice(1).concat(answer[0]).join(", "),
            answer.slice().sort((a, b) => b - a).join(", ")
        ];
        return textQuestion(
            `เรียงจำนวนจาก${ascending ? "น้อยไปมาก" : "มากไปน้อย"}\n${shown}`,
            correct,
            `เรียงได้เป็น ${correct}`,
            alternatives, rng
        );
    }

    function missingNumber(rng) {
        const value = randomInt(1, 19, rng);
        return numericQuestion(
            `${value - 1}, □, ${value + 1}\nจำนวนที่หายไปคือเท่าใด?`,
            value,
            `นับต่อจาก ${value - 1} ได้ ${value}`,
            rng, 0, 20
        );
    }

    function numberLinePosition(rng) {
        const start = randomInt(0, 15, rng);
        const steps = randomInt(1, 20 - start, rng);
        const answer = start + steps;
        return numericQuestion(
            `บนเส้นจำนวน เริ่มที่ ${start} แล้วเดินไปทางขวา ${steps} ช่อง\nจะถึงจำนวนใด?`,
            answer,
            `นับเพิ่ม ${steps} จาก ${start} ได้ ${answer}`,
            rng, 0, 20
        );
    }

    const positionObjects = [
        { name: "แมว", icon: "🐱" },
        { name: "สุนัข", icon: "🐶" },
        { name: "กระต่าย", icon: "🐰" },
        { name: "เต่า", icon: "🐢" },
        { name: "นก", icon: "🐦" },
        { name: "ปลา", icon: "🐟" }
    ];

    function objectPosition(rng) {
        const line = shuffle(positionObjects, rng).slice(0, randomInt(4, 5, rng));
        const index = randomInt(0, line.length - 1, rng);
        const target = line[index];
        const display = line.map(object => object.icon).join("  ");
        return numericQuestion(
            `เรียงจากซ้ายไปขวา\n${display}\n${target.name}อยู่ลำดับที่เท่าไรจากทางซ้าย?`,
            index + 1,
            `นับจากซ้าย ${index + 1} ตำแหน่ง จะพบ${target.name}`,
            rng, 1, line.length
        );
    }

    function whatFollows(rng) {
        const line = shuffle(positionObjects, rng).slice(0, 5);
        const index = randomInt(0, line.length - 2, rng);
        const target = line[index];
        const answer = line[index + 1];
        const candidates = positionObjects
            .filter(object => object.name !== target.name)
            .map(object => object.name);
        return textQuestion(
            `เรียงจากซ้ายไปขวา\n${line.map(object => object.icon).join("  ")}\nสิ่งใดอยู่ถัดจาก${target.name}ไปทางขวา?`,
            answer.name,
            `${answer.name}อยู่ถัดจาก${target.name}ไปทางขวา`,
            candidates, rng
        );
    }

    function findMissingPart(rng, minTotal, maxTotal) {
        const total = randomInt(minTotal, maxTotal, rng);
        const known = randomInt(0, total, rng);
        const missing = total - known;
        return numericQuestion(
            `ส่วนรวมมี ${total}\n${known} + □ = ${total}\nส่วนที่หายไปมีเท่าใด?`,
            missing,
            `${total} - ${known} = ${missing}`,
            rng, 0, 20
        );
    }

    function combineParts(rng) {
        const first = randomInt(1, 10, rng);
        const second = randomInt(1, 10 - first, rng);
        const total = first + second;
        return numericQuestion(
            `🟠 ${"● ".repeat(first)}  🔵 ${"● ".repeat(second)}\nสองส่วนนี้รวมกันเป็นเท่าใด?`,
            total,
            `${first} + ${second} = ${total}`,
            rng, 0, 10
        );
    }

    function splitWithZero(rng) {
        const total = randomInt(6, 20, rng);
        const missing = rng() < 0.5 ? 0 : total;
        const known = total - missing;
        return numericQuestion(
            `แบ่ง ${total} เป็นสองส่วน\n${known} + □ = ${total}\nช่องว่างมีค่าเท่าใด?`,
            missing,
            `${known} + ${missing} = ${total}`,
            rng, 0, 20
        );
    }

    function addWithinTen(rng) {
        const first = randomInt(0, 10, rng);
        const second = randomInt(0, 10 - first, rng);
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 10
        );
    }

    function addZero(rng) {
        const value = randomInt(0, 10, rng);
        return numericQuestion(
            `${value} + 0 = □`,
            value,
            `บวกศูนย์แล้วจำนวนเดิมไม่เปลี่ยน`,
            rng, 0, 10
        );
    }

    function addOnNumberLine(rng) {
        const start = randomInt(0, 8, rng);
        const hops = randomInt(1, 10 - start, rng);
        const answer = start + hops;
        return numericQuestion(
            `เริ่มที่ ${start} บนเส้นจำนวน แล้วกระโดดไปข้างหน้า ${hops} ครั้ง\nไปหยุดที่จำนวนใด?`,
            answer,
            `${start} นับเพิ่ม ${hops} ครั้ง ได้ ${answer}`,
            rng, 0, 10
        );
    }

    function addPictureGroups(rng) {
        const first = randomInt(1, 5, rng);
        const second = randomInt(1, 10 - first, rng);
        const answer = first + second;
        return numericQuestion(
            `${"🐟 ".repeat(first)} + ${"🐟 ".repeat(second)}\nมีปลาทั้งหมดกี่ตัว?`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 10
        );
    }

    function doubles(rng) {
        const first = randomInt(1, 4, rng);
        const second = first + (rng() < 0.5 ? 0 : 1);
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 10
        );
    }

    function commutativeAddition(rng) {
        const first = randomInt(1, 5, rng);
        const second = randomInt(1, 10 - first, rng);
        return numericQuestion(
            `${first} + ${second} = ${second} + □`,
            first,
            `สลับที่ตัวบวกได้: ${first} + ${second} = ${second} + ${first}`,
            rng, 0, 10
        );
    }

    function makeTen(rng) {
        const first = randomInt(1, 9, rng);
        const missing = 10 - first;
        return numericQuestion(
            `${first} + □ = 10`,
            missing,
            `${first} ต้องเพิ่มอีก ${missing} จึงครบ 10`,
            rng, 0, 10
        );
    }

    function additionStory(rng) {
        const stories = [
            { item: "ลูกโป่ง", unit: "ลูก", icon: "🎈", place: "ในงานวันเกิด" },
            { item: "ดอกไม้", unit: "ดอก", icon: "🌷", place: "ในแจกัน" },
            { item: "คุกกี้", unit: "ชิ้น", icon: "🍪", place: "บนจาน" }
        ];
        const story = stories[randomInt(0, stories.length - 1, rng)];
        const first = randomInt(1, 5, rng);
        const second = randomInt(1, 10 - first, rng);
        const answer = first + second;
        return numericQuestion(
            `${story.place}มี${story.item}${first}${story.unit} แล้วนำมาเพิ่มอีก ${second}${story.unit}\nตอนนี้มี${story.item}ทั้งหมดกี่${story.unit}? ${story.icon}`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 10
        );
    }

    function subtractNumbers(rng) {
        const first = randomInt(1, 20, rng);
        const second = randomInt(1, first, rng);
        const answer = first - second;
        return numericQuestion(
            `${first} - ${second} = □`,
            answer,
            `${first} เอาออก ${second} เหลือ ${answer}`,
            rng, 0, 20
        );
    }

    function missingSubtrahend(rng) {
        const first = randomInt(1, 20, rng);
        const removed = randomInt(1, first, rng);
        const remaining = first - removed;
        return numericQuestion(
            `${first} - □ = ${remaining}\nจำนวนที่นำออกคือเท่าใด?`,
            removed,
            `${first} - ${removed} = ${remaining}`,
            rng, 0, 20
        );
    }

    function subtractionStory(rng) {
        const stories = [
            { item: "สติกเกอร์", unit: "แผ่น", icon: "⭐" },
            { item: "ส้ม", unit: "ผล", icon: "🍊" },
            { item: "ดินสอ", unit: "แท่ง", icon: "✏️" }
        ];
        const story = stories[randomInt(0, stories.length - 1, rng)];
        const first = randomInt(2, 20, rng);
        const removed = randomInt(1, first, rng);
        const answer = first - removed;
        return numericQuestion(
            `มี${story.item}${first}${story.unit} แบ่งให้เพื่อนไป ${removed}${story.unit}\nเหลือ${story.item}กี่${story.unit}? ${story.icon}`,
            answer,
            `${first} - ${removed} = ${answer}`,
            rng, 0, 20
        );
    }

    function createQuestion(topic, rng = Math.random) {
        const selectedTopic = topics[topic] || topics.numbers;
        const template = selectedTopic.templates[randomInt(0, selectedTopic.templates.length - 1, rng)];
        return template(rng);
    }

    function createQuestions(topic, count = totalQuestions, rng = Math.random) {
        const selectedTopic = topics[topic] || topics.numbers;
        const result = [];
        while (result.length < count) {
            const batch = shuffle(selectedTopic.templates, rng);
            batch.slice(0, count - result.length).forEach(template => result.push(template(rng)));
        }
        return result;
    }

    const api = { topics, createQuestion, createQuestions };
    root.Primary1Questions = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;

    function startGame() {
        const params = new URLSearchParams(root.location.search);
        const topicKey = params.get("topic") || "numbers";
        const topic = topics[topicKey] ? topicKey : "numbers";
        const title = topics[topic].title;
        let questions = createQuestions(topic, totalQuestions, Math.random);
        let currentRound = 0;
        let score = 0;
        let answered = false;

        const titleElement = document.getElementById("topicTitle");
        const questionElement = document.getElementById("questionText");
        const choicesElement = document.getElementById("choicesArea");
        const resultElement = document.getElementById("resultMessage");
        const explanationElement = document.getElementById("explanation");
        const restartButton = document.getElementById("restartButton");

        titleElement.textContent = title;
        document.getElementById("totalRound").textContent = String(totalQuestions);

        function showQuestion() {
            if (currentRound >= questions.length) {
                questionElement.textContent = "🎉 ทำครบแล้ว!";
                choicesElement.replaceChildren();
                resultElement.textContent = `ได้ ${score} คะแนน จาก ${questions.length} ข้อ`;
                resultElement.className = "result-message is-correct";
                explanationElement.textContent = "";
                restartButton.hidden = false;
                return;
            }

            answered = false;
            const question = questions[currentRound];
            document.getElementById("round").textContent = String(currentRound + 1);
            document.getElementById("score").textContent = String(score);
            document.getElementById("correctCount").textContent = String(score);
            questionElement.textContent = question.prompt;
            explanationElement.textContent = "";
            resultElement.textContent = "";
            resultElement.className = "result-message";
            choicesElement.replaceChildren();

            question.choices.forEach(choice => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "choice-button";
                button.textContent = choice;
                button.addEventListener("click", () => checkAnswer(choice, question));
                choicesElement.appendChild(button);
            });
        }

        function checkAnswer(selected, question) {
            if (answered) return;
            answered = true;
            const isCorrect = selected === question.answer;
            if (isCorrect) score++;
            document.getElementById("score").textContent = String(score);
            document.getElementById("correctCount").textContent = String(score);
            resultElement.textContent = isCorrect ? "ถูกต้อง เก่งมาก!" : `ยังไม่ถูก คำตอบคือ ${question.answer}`;
            resultElement.className = `result-message ${isCorrect ? "is-correct" : "is-incorrect"}`;
            explanationElement.textContent = question.explanation;
            choicesElement.querySelectorAll("button").forEach(button => {
                button.disabled = true;
            });
            currentRound++;
            root.setTimeout(showQuestion, 900);
        }

        restartButton.addEventListener("click", () => {
            currentRound = 0;
            score = 0;
            questions = createQuestions(topic, totalQuestions, Math.random);
            restartButton.hidden = true;
            showQuestion();
        });

        showQuestion();
    }

    if (typeof document !== "undefined" && document.getElementById("questionText")) {
        document.addEventListener("DOMContentLoaded", startGame);
    }
})(typeof window !== "undefined" ? window : globalThis);
