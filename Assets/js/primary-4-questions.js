(function (root) {
    "use strict";

    const roundSize = 10;

    function randomInt(min, max, rng) {
        return min + Math.floor((rng || Math.random)() * (max - min + 1));
    }

    function shuffle(values, rng) {
        const copy = values.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = randomInt(0, i, rng);
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function choiceQuestion(prompt, answer, wrong, explanation, rng, visual) {
        const correct = String(answer);
        const alternatives = Array.from(new Set(wrong.map(String))).filter(value => value !== correct);
        const question = {
            format: "choice",
            prompt,
            answer: correct,
            choices: shuffle([correct, ...shuffle(alternatives, rng).slice(0, 3)], rng),
            explanation
        };
        if (visual) question.visual = visual;
        return question;
    }

    function inputQuestion(prompt, answer, explanation, visual) {
        const question = { format: "input", prompt, answer: String(answer), explanation };
        if (visual) question.visual = visual;
        return question;
    }

    function orderQuestion(prompt, values, ordered, explanation, rng, visual) {
        const question = {
            format: "order",
            prompt,
            items: shuffle(values.map(String), rng),
            answerOrder: ordered.map(String),
            explanation
        };
        if (visual) question.visual = visual;
        return question;
    }

    function matchingQuestion(prompt, pairs, explanation, rng, visual) {
        const question = {
            format: "match",
            prompt,
            pairs: pairs.map(pair => ({ left: String(pair.left), right: String(pair.right) })),
            rightOptions: shuffle(pairs.map(pair => String(pair.right)), rng),
            explanation
        };
        if (visual) question.visual = visual;
        return question;
    }

    function pick(values, rng) {
        return values[randomInt(0, values.length - 1, rng)];
    }

    function thaiDigits(value) {
        return String(value).replace(/\d/g, digit => "๐๑๒๓๔๕๖๗๘๙"[Number(digit)]);
    }

    function thaiNumberWords(value) {
        const digitWords = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
        if (value === 0) return digitWords[0];
        if (value >= 1000000) {
            const millions = Math.floor(value / 1000000);
            const remainder = value % 1000000;
            return `${thaiNumberWords(millions)}ล้าน${remainder ? thaiNumberWords(remainder) : ""}`;
        }
        let result = "";
        let remainder = value;
        const places = [[100000, "แสน"], [10000, "หมื่น"], [1000, "พัน"], [100, "ร้อย"]];
        places.forEach(([factor, name]) => {
            const digit = Math.floor(remainder / factor);
            if (digit) result += `${digitWords[digit]}${name}`;
            remainder %= factor;
        });
        const tens = Math.floor(remainder / 10);
        const ones = remainder % 10;
        if (tens === 1) result += "สิบ";
        else if (tens === 2) result += "ยี่สิบ";
        else if (tens > 2) result += `${digitWords[tens]}สิบ`;
        if (ones) result += ones === 1 && (tens > 0 || result.length > 0) ? "เอ็ด" : digitWords[ones];
        return result;
    }

    function formatDecimal(thousandths) {
        const whole = Math.floor(thousandths / 1000);
        const fraction = String(thousandths % 1000).padStart(3, "0").replace(/0+$/, "");
        return fraction ? `${whole}.${fraction}` : String(whole);
    }

    function gcd(a, b) {
        while (b) [a, b] = [b, a % b];
        return a;
    }

    function fractionText(numerator, denominator) {
        return `${numerator}/${denominator}`;
    }

    function simplify(numerator, denominator) {
        const divisor = gcd(numerator, denominator);
        return fractionText(numerator / divisor, denominator / divisor);
    }

    function roundNumber(value, place) {
        return Math.floor(value / place + 0.5) * place;
    }

    function numbersRead(rng) {
        const value = randomInt(100001, 99999999, rng);
        return inputQuestion(`เขียน ${value.toLocaleString("en-US")} เป็นคำอ่านภาษาไทย`, thaiNumberWords(value), "อ่านค่าจากหลักล้าน แสน หมื่น พัน ร้อย สิบ และหน่วยตามลำดับ");
    }

    function numbersThaiDigits(rng) {
        const value = randomInt(100001, 99999999, rng);
        return inputQuestion(`เขียน ${thaiDigits(value)} เป็นตัวเลขฮินดูอารบิก`, value, "แทนเลขไทยแต่ละหลักด้วยเลขฮินดูอารบิกที่มีค่าเดียวกัน");
    }

    function numbersWordsToDigits(rng) {
        const value = randomInt(100001, 99999999, rng);
        const answer = thaiNumberWords(value);
        return choiceQuestion(`คำอ่าน “${answer}” เขียนเป็นตัวเลขฮินดูอารบิกข้อใด`, value,
            [value + 10, value - 100, value + 1000], `คำอ่านดังกล่าวแทนจำนวน ${value.toLocaleString("en-US")}`, rng);
    }

    function numbersPlaceValue(rng) {
        const value = randomInt(100000, 99999999, rng);
        const places = [[10000000, "สิบล้าน"], [1000000, "ล้าน"], [100000, "แสน"], [10000, "หมื่น"], [1000, "พัน"], [100, "ร้อย"], [10, "สิบ"], [1, "หน่วย"]];
        const [factor, label] = pick(places, rng);
        const digit = Math.floor(value / factor) % 10;
        return choiceQuestion(`จำนวน ${value.toLocaleString("en-US")} เลขโดดในหลัก${label}มีค่าเท่าใด`, digit * factor,
            [digit, digit * factor + factor, Math.max(0, digit * factor - factor)],
            `${digit} อยู่ในหลัก${label} จึงมีค่า ${(digit * factor).toLocaleString("en-US")}`, rng);
    }

    function numbersExpanded(rng) {
        const value = randomInt(100000, 9999999, rng);
        const terms = String(value).split("").map((digit, index, digits) => Number(digit) * 10 ** (digits.length - index - 1)).filter(term => term);
        const wrong = [`${value + 100}`, `${value - 100}`, `${value.toLocaleString("en-US")}`];
        return choiceQuestion(`จำนวน ${value.toLocaleString("en-US")} เขียนในรูปกระจายข้อใด`,
            terms.map(term => term.toLocaleString("en-US")).join(" + "), wrong,
            `แยกเลขโดดแต่ละหลักเป็นค่าประจำหลักแล้วบวกกัน`, rng);
    }

    function numbersCompare(rng) {
        const a = randomInt(100001, 99999999, rng), b = randomInt(100001, 99999999, rng);
        const answer = a === b ? "=" : a > b ? ">" : "<";
        return choiceQuestion(`${a.toLocaleString("en-US")} □ ${b.toLocaleString("en-US")} ควรเติมเครื่องหมายใด`, answer,
            ["<", ">", "="], `เปรียบเทียบจากหลักที่มีค่ามากที่สุดก่อน`, rng);
    }

    function numbersOrder(rng) {
        const base = randomInt(100001, 99990000, rng);
        const list = [
            base,
            base + randomInt(1, 100, rng),
            base + randomInt(101, 200, rng),
            base + randomInt(201, 300, rng)
        ];
        const sorted = list.slice().sort((a, b) => a - b).map(value => value.toLocaleString("en-US"));
        return orderQuestion(`เรียงจำนวนจากน้อยไปมาก: ${list.map(v => v.toLocaleString("en-US")).join(" · ")}`,
            list.map(v => v.toLocaleString("en-US")), sorted, "เปรียบเทียบจากหลักซ้ายสุดและเรียงค่าจากน้อยไปมาก", rng);
    }

    function numbersRound(rng) {
        const options = [[10, "สิบ"], [100, "ร้อย"], [1000, "พัน"], [10000, "หมื่น"], [100000, "แสน"], [1000000, "ล้าน"]];
        const [place, label] = pick(options, rng);
        const value = randomInt(100001, 99999999, rng);
        const answer = roundNumber(value, place);
        return choiceQuestion(`ปัดเศษ ${value.toLocaleString("en-US")} เป็นจำนวนเต็ม${label}`, answer,
            [answer - place, answer + place, value], `ดูเลขโดดทางขวาของหลัก${label}; ตั้งแต่ 5 ปัดขึ้น ต่ำกว่า 5 ปัดลง`, rng);
    }

    function numbersEstimateUse(rng) {
        const a = randomInt(12000, 89999), b = randomInt(11000, 89999);
        const exact = a + b;
        const estimate = roundNumber(a, 10000) + roundNumber(b, 10000);
        return choiceQuestion(`ร้านมีดินสอ ${a.toLocaleString("en-US")} แท่ง รับเพิ่ม ${b.toLocaleString("en-US")} แท่ง ค่าประมาณใกล้เคียงโดยปัดแต่ละจำนวนเป็นหมื่นคือเท่าใด`,
            estimate, [exact, estimate - 10000, estimate + 10000], "ปัดแต่ละจำนวนเป็นหมื่นก่อน แล้วจึงบวก", rng);
    }

    function operationsAdd(rng) {
        const a = randomInt(100001, 99999999), b = randomInt(100001, 99999999);
        return inputQuestion(`${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} = □`, a + b, "บวกจากหลักหน่วยไปทางซ้าย พร้อมทดเมื่อผลรวมหลักตั้งแต่ 10");
    }

    function operationsSubtract(rng) {
        const a = randomInt(200000, 99999999), b = randomInt(100001, a);
        return inputQuestion(`${a.toLocaleString("en-US")} − ${b.toLocaleString("en-US")} = □`, a - b, "ลบจากหลักหน่วยไปทางซ้าย และกระจายจากหลักถัดไปเมื่อจำเป็น");
    }

    function operationsMissingAdd(rng) {
        const a = randomInt(100001, 89999999), b = randomInt(100000, 99999999);
        return inputQuestion(`${a.toLocaleString("en-US")} + □ = ${(a + b).toLocaleString("en-US")}`, b, "นำผลบวกตั้งลบด้วยจำนวนที่ทราบ");
    }

    function operationsMissingSubtract(rng) {
        const answer = randomInt(100001, 89999999), subtrahend = randomInt(100000, 99999999);
        return inputQuestion(`${(answer + subtrahend).toLocaleString("en-US")} − □ = ${answer.toLocaleString("en-US")}`,
            subtrahend, "หาตัวลบโดยนำตัวตั้งลบด้วยผลลบ");
    }

    function operationsEstimateSum(rng) {
        const a = randomInt(100001, 99999999), b = randomInt(100001, 99999999);
        const estimate = roundNumber(a, 1000000) + roundNumber(b, 1000000);
        return choiceQuestion(`ประมาณผลบวก ${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} โดยปัดเป็นจำนวนเต็มล้าน`,
            estimate, [a + b, estimate - 1000000, estimate + 1000000], "ปัดจำนวนแต่ละจำนวนเป็นล้านก่อนบวก", rng);
    }

    function operationsEstimateDifference(rng) {
        const a = randomInt(2000000, 99999999), b = randomInt(100000, a - 1);
        const estimate = roundNumber(a, 1000000) - roundNumber(b, 1000000);
        return choiceQuestion(`ประมาณผลต่าง ${a.toLocaleString("en-US")} − ${b.toLocaleString("en-US")} โดยปัดเป็นจำนวนเต็มล้าน`,
            estimate, [a - b, estimate - 1000000, estimate + 1000000], "ปัดทั้งสองจำนวนเป็นล้านก่อนแล้วจึงลบ", rng);
    }

    function operationsCalculator(rng) {
        const a = randomInt(120000, 9000000), b = randomInt(110000, 9000000);
        const total = a + b;
        const candidates = [total, total + 1000, total - 1000, total + 10000];
        return choiceQuestion(`หาผลลัพธ์ของ ${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} ด้วยเครื่องคิดเลข แล้วเลือกคำตอบ`,
            total, candidates, "กดจำนวนแรก เครื่องหมายบวก จำนวนที่สอง แล้วกดเท่ากับ", rng);
    }

    function multiplicationSingle(rng) {
        const a = randomInt(10001, 999999), b = randomInt(2, 9);
        return inputQuestion(`${a.toLocaleString("en-US")} × ${b} = □`, a * b, "คูณเลขโดดกับจำนวนแต่ละหลัก พร้อมทด");
    }

    function multiplicationTens(rng) {
        const a = randomInt(101, 99999), b = randomInt(2, 9) * 10;
        return inputQuestion(`${a.toLocaleString("en-US")} × ${b} = □`, a * b, "คูณด้วยเลขหลักสิบ แล้วคำนึงถึงค่าประจำหลักของตัวคูณ");
    }

    function multiplicationPowers(rng) {
        const a = randomInt(101, 99999), b = pick([100, 1000, 10000], rng);
        return inputQuestion(`${a.toLocaleString("en-US")} × ${b.toLocaleString("en-US")} = □`, a * b,
            "คูณด้วย 1 แล้วเติมศูนย์ตามจำนวนหลักศูนย์ของตัวคูณ");
    }

    function multiplicationTwoDigits(rng) {
        const a = randomInt(101, 9999), b = randomInt(11, 99);
        return inputQuestion(`${a.toLocaleString("en-US")} × ${b} = □`, a * b, "แยกตัวคูณเป็นหลักสิบและหลักหน่วย แล้วรวมผลคูณย่อย");
    }

    function multiplicationLarge(rng) {
        const a = randomInt(101, 99999), b = randomInt(101, 999);
        return inputQuestion(`${a.toLocaleString("en-US")} × ${b.toLocaleString("en-US")} = □`, a * b,
            "หาผลคูณย่อยตามค่าประจำหลักของตัวคูณแล้วนำมาบวก");
    }

    function multiplicationMissing(rng) {
        const a = randomInt(101, 9999), b = randomInt(101, 999);
        return inputQuestion(`${a.toLocaleString("en-US")} × □ = ${(a * b).toLocaleString("en-US")}`, b,
            "นำผลคูณหารด้วยจำนวนที่ทราบ");
    }

    function multiplicationEstimate(rng) {
        const a = randomInt(1200, 99999), b = randomInt(11, 99);
        const aa = roundNumber(a, 1000), bb = roundNumber(b, 10);
        const estimate = aa * bb;
        return choiceQuestion(`หาผลคูณที่ใกล้เคียงโดยประมาณของ ${a.toLocaleString("en-US")} × ${b} (ปัดจำนวนแรกเป็นพันและจำนวนที่สองเป็นสิบ)`,
            estimate, [a * b, estimate - 10000, estimate + 10000], `ประมาณเป็น ${aa.toLocaleString("en-US")} × ${bb}`, rng);
    }

    function multiplicationStory(rng) {
        const perBox = randomInt(120, 950), boxes = randomInt(11, 85);
        return inputQuestion(`มีสมุด ${boxes} กล่อง กล่องละ ${perBox} เล่ม มีสมุดทั้งหมดกี่เล่ม`, boxes * perBox,
            "จำนวนกล่อง × จำนวนสมุดต่อกล่อง");
    }

    function divisionOneDigit(rng) {
        const divisor = randomInt(2, 9), quotient = randomInt(12001, 999999);
        return inputQuestion(`${(divisor * quotient).toLocaleString("en-US")} ÷ ${divisor} = □`, quotient, "ใช้ความสัมพันธ์การคูณกับการหาร");
    }

    function divisionRemainder(rng) {
        const divisor = randomInt(2, 9), quotient = randomInt(10001, 300000), remainder = randomInt(1, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return choiceQuestion(`${dividend.toLocaleString("en-US")} ÷ ${divisor} ได้ผลหารและเศษเท่าใด`,
            `${quotient} เศษ ${remainder}`, [`${quotient + 1} เศษ ${divisor - remainder}`, `${quotient} เศษ ${divisor - remainder}`, `${quotient - 1} เศษ ${remainder}`],
            `เพราะ ${divisor} × ${quotient} + ${remainder} = ${dividend}`, rng);
    }

    function divisionTens(rng) {
        const divisor = randomInt(2, 9) * 10, quotient = randomInt(100, 9999);
        return inputQuestion(`${(divisor * quotient).toLocaleString("en-US")} ÷ ${divisor} = □`, quotient,
            "ตัดศูนย์ที่เป็นตัวประกอบร่วมก่อน แล้วตรวจด้วยการคูณ");
    }

    function divisionTwoDigits(rng) {
        const divisor = randomInt(11, 99), quotient = randomInt(101, 4000), remainder = randomInt(0, divisor - 1);
        const dividend = divisor * quotient + remainder;
        return choiceQuestion(`${dividend.toLocaleString("en-US")} ÷ ${divisor} ได้ผลหารและเศษเท่าใด`,
            `${quotient} เศษ ${remainder}`, [`${quotient + 1} เศษ ${remainder}`, `${quotient} เศษ ${Math.max(0, remainder - 1)}`, `${quotient - 1} เศษ ${remainder + divisor}`],
            `${divisor} × ${quotient} + ${remainder} = ${dividend}`, rng);
    }

    function divisionThreeDigits(rng) {
        const divisor = randomInt(101, 999), quotient = randomInt(101, 9999);
        return inputQuestion(`${(divisor * quotient).toLocaleString("en-US")} ÷ ${divisor} = □`, quotient,
            "ประมาณผลหารก่อน แล้วหารจากหลักซ้ายไปขวาและตรวจคำตอบด้วยการคูณ");
    }

    function divisionUnknownDividend(rng) {
        const divisor = randomInt(101, 999), quotient = randomInt(101, 9999);
        return inputQuestion(`□ ÷ ${divisor} = ${quotient}`, divisor * quotient, "ตัวตั้ง = ตัวหาร × ผลหาร");
    }

    function divisionUnknownDivisor(rng) {
        const divisor = randomInt(101, 999), quotient = randomInt(101, 9999);
        return inputQuestion(`${divisor * quotient} ÷ □ = ${quotient}`, divisor, "ตัวหาร = ตัวตั้ง ÷ ผลหาร");
    }

    function divisionStory(rng) {
        const groups = randomInt(105, 840), per = randomInt(101, 999);
        return inputQuestion(`จัดลูกปัด ${groups * per} เม็ดใส่ถุง ถุงละ ${per} เม็ด จะได้กี่ถุง`, groups,
            "จำนวนลูกปัดทั้งหมด ÷ จำนวนลูกปัดต่อถุง");
    }

    function mixedNoParentheses(rng) {
        const a = randomInt(20, 200), b = randomInt(2, 9), c = randomInt(5, 50);
        const answer = a + b * c;
        return inputQuestion(`${a} + ${b} × ${c} = □`, answer, "คูณก่อนบวกเมื่อไม่มีวงเล็บ");
    }

    function mixedOneParentheses(rng) {
        const a = randomInt(100, 999), b = randomInt(10, 99), c = randomInt(2, 9);
        const answer = (a + b) * c;
        return inputQuestion(`(${a} + ${b}) × ${c} = □`, answer, "คำนวณในวงเล็บก่อน แล้วคูณ");
    }

    function mixedTwoParentheses(rng) {
        const a = randomInt(20, 99), b = randomInt(10, 50), c = randomInt(2, 9), d = randomInt(2, 9);
        const answer = (a + b) * (c + d);
        return inputQuestion(`(${a} + ${b}) × (${c} + ${d}) = □`, answer, "หาผลในวงเล็บแต่ละชุดก่อนแล้วจึงคูณ");
    }

    function mixedOrderChoice(rng) {
        const a = randomInt(40, 200), b = randomInt(2, 9), c = randomInt(2, 9), d = randomInt(10, 90);
        const answer = a + b * c - d;
        return choiceQuestion(`${a} + ${b} × ${c} − ${d} = ?`, answer, [a + b * c - d + b, (a + b) * c - d, a + b * (c - d)],
            "ทำการคูณก่อน แล้วบวกและลบจากซ้ายไปขวา", rng);
    }

    function mixedFourStepStory(rng) {
        const boxes = randomInt(20, 55), each = randomInt(80, 160), donated = randomInt(250, 800);
        const returned = randomInt(100, 400), packs = randomInt(10, 25);
        const total = boxes * each - donated + returned;
        const answer = Math.floor(total / packs);
        const remainder = total % packs;
        return choiceQuestion(
            `ร้านมีขนม ${boxes} ลัง ลังละ ${each} ชิ้น ส่งให้โรงเรียน ${donated} ชิ้น แล้วได้รับคืน ${returned} ชิ้น นำที่เหลือแบ่งใส่ถุง ${packs} ถุงเท่า ๆ กัน แต่ละถุงได้กี่ชิ้นและเหลือกี่ชิ้น`,
            `${answer} ชิ้น เหลือ ${remainder} ชิ้น`,
            [`${answer + 1} ชิ้น เหลือ ${remainder} ชิ้น`, `${answer} ชิ้น เหลือ ${packs - remainder} ชิ้น`, `${Math.floor(boxes * each / packs)} ชิ้น เหลือ ${remainder} ชิ้น`],
            `คำนวณ ${boxes} × ${each} − ${donated} + ${returned} แล้วหารด้วย ${packs}`, rng);
    }

    function mixedCreateStory(rng) {
        const a = randomInt(120, 999), b = randomInt(110, 999);
        return choiceQuestion(`ประโยคสัญลักษณ์ ${a} × 4 − ${b} = □ ควรใช้สถานการณ์ใด`,
            `มีของ 4 กล่อง กล่องละ ${a} ชิ้น แล้วนำออก ${b} ชิ้น`,
            [`มีของ ${a} ชิ้น แบ่ง ${b} กล่อง กล่องละ 4 ชิ้น`, `มีของ ${a} ชิ้น รับเพิ่ม ${b} ชิ้น แล้วแบ่ง 4 กลุ่ม`, `มีของ 4 ชิ้น เพิ่มอีก ${a} ชิ้น แล้วนำออก ${b} ชิ้น`],
            `สถานการณ์ต้องแทนการคูณ ${a} × 4 ก่อน แล้วลบ ${b}`, rng);
    }

    function mixedImageStory(rng) {
        const groups = randomInt(3, 5), each = randomInt(4, 9), removed = randomInt(1, 5);
        const expression = `${groups} × ${each} − ${removed}`;
        return choiceQuestion("จากภาพ เขียนประโยคสัญลักษณ์เพื่อหาจำนวนลูกบอลที่เหลือ",
            expression,
            [`${groups} + ${each} − ${removed}`, `${groups} × (${each} − ${removed})`, `${groups} × ${each} + ${removed}`],
            `มี ${groups} กลุ่ม กลุ่มละ ${each} ลูก แล้วนำออก ${removed} ลูก`,
            rng, { type: "groups", groups, each, removed });
    }

    function fractionsPart(rng) {
        const denominator = randomInt(3, 12), numerator = randomInt(1, denominator - 1);
        return choiceQuestion(`ภาพแสดงส่วนที่ระบายสีเป็นเศษส่วนเท่าใด`,
            fractionText(numerator, denominator),
            [fractionText(denominator - numerator, denominator), fractionText(numerator, denominator + 1), fractionText(denominator, numerator)],
            `ระบายสี ${numerator} ส่วน จากทั้งหมด ${denominator} ส่วน`, rng, { type: "fraction", numerator, denominator });
    }

    function fractionsClassify(rng) {
        const cases = [
            { n: randomInt(1, 5), d: randomInt(6, 12), type: "เศษส่วนแท้" },
            { n: randomInt(7, 16), d: randomInt(3, 6), type: "เศษเกิน" },
            { whole: randomInt(1, 5), n: randomInt(1, 5), d: randomInt(2, 8), type: "จำนวนคละ" }
        ];
        const item = pick(cases, rng);
        const shown = item.type === "จำนวนคละ" ? `${item.whole} ${item.n}/${item.d}` : fractionText(item.n, item.d);
        return choiceQuestion(`${shown} เป็นจำนวนชนิดใด`, item.type, ["เศษส่วนแท้", "เศษเกิน", "จำนวนคละ"],
            "เศษส่วนแท้มีเศษน้อยกว่าส่วน; เศษเกินมีเศษไม่น้อยกว่าส่วน; จำนวนคละมีจำนวนนับกับเศษส่วน", rng);
    }

    function fractionsConvert(rng) {
        const denominator = randomInt(2, 9), whole = randomInt(1, 8), numerator = randomInt(1, denominator - 1);
        const answer = fractionText(whole * denominator + numerator, denominator);
        return choiceQuestion(`เขียน ${whole} ${numerator}/${denominator} เป็นเศษเกิน`,
            answer, [fractionText(whole + numerator, denominator), fractionText(whole * denominator - numerator, denominator), fractionText(whole * denominator + numerator, denominator + 1)],
            `คำนวณ ${whole} × ${denominator} + ${numerator} เป็นตัวเศษ`, rng);
    }

    function fractionsImproperToMixed(rng) {
        const denominator = randomInt(2, 9), whole = randomInt(2, 8), numerator = randomInt(1, denominator - 1);
        const value = whole * denominator + numerator;
        return choiceQuestion(`เขียน ${value}/${denominator} เป็นจำนวนคละ`,
            `${whole} ${numerator}/${denominator}`,
            [`${whole + 1} ${numerator}/${denominator}`, `${whole} ${denominator}/${numerator}`, `${value} ${numerator}/${denominator}`],
            `${value} ÷ ${denominator} ได้ผลหาร ${whole} และเศษ ${numerator}`, rng);
    }

    function fractionsEquivalentMultiply(rng) {
        const n = randomInt(1, 8), d = randomInt(n + 1, 12), factor = randomInt(2, 6);
        return inputQuestion(`เติมเศษส่วนที่เท่ากัน: ${n}/${d} = □/${d * factor}`, n * factor,
            "คูณทั้งตัวเศษและตัวส่วนด้วยจำนวนเดียวกัน");
    }

    function fractionsEquivalentDivide(rng) {
        const baseN = randomInt(1, 9), baseD = randomInt(baseN + 1, 12), factor = randomInt(2, 6);
        const n = baseN * factor, d = baseD * factor;
        return inputQuestion(`ทำ ${n}/${d} ให้เป็นเศษส่วนที่เท่ากันโดยหารทั้งสองจำนวนด้วย ${factor}: □`,
            fractionText(baseN, baseD), `หารทั้งตัวเศษและตัวส่วนด้วย ${factor}`);
    }

    function fractionsSimplest(rng) {
        const n = randomInt(1, 10), d = randomInt(n + 1, 12), factor = pick([2, 3, 4, 5], rng);
        const top = n * factor, bottom = d * factor;
        return choiceQuestion(`เศษส่วนอย่างต่ำของ ${top}/${bottom} คือข้อใด`,
            simplify(top, bottom), [fractionText(top / factor, bottom), fractionText(top, bottom / factor), fractionText(top - 1, bottom - 1)],
            `หารตัวเศษและตัวส่วนด้วยตัวประกอบร่วม ${factor}`, rng);
    }

    function fractionsCompare(rng) {
        const d = randomInt(3, 12), a = randomInt(1, d - 1), b = randomInt(1, d - 1);
        const answer = a === b ? "=" : a > b ? ">" : "<";
        return choiceQuestion(`${a}/${d} □ ${b}/${d} เติม >, < หรือ =`, answer, ["<", ">", "="],
            "เมื่อส่วนเท่ากัน เปรียบเทียบที่ตัวเศษ", rng);
    }

    function fractionsCompareMixed(rng) {
        const d = randomInt(2, 9), a = randomInt(1, 7), b = randomInt(1, 7);
        const n1 = randomInt(1, d - 1), n2 = randomInt(1, d - 1);
        const left = a * d + n1, right = b * d + n2;
        const answer = left === right ? "=" : left > right ? ">" : "<";
        return choiceQuestion(`${a} ${n1}/${d} □ ${b} ${n2}/${d} เติม >, < หรือ =`, answer, ["<", ">", "="],
            "เปรียบเทียบจำนวนเต็มก่อน หากเท่ากันจึงเปรียบเทียบเศษส่วน", rng);
    }

    function fractionsOrder(rng) {
        const denominator = randomInt(5, 12);
        const numsList = shuffle(Array.from({ length: denominator - 1 }, (_, index) => index + 1), rng).slice(0, 4);
        const values = numsList.map(n => fractionText(n, denominator));
        const ordered = numsList.slice().sort((a, b) => a - b).map(n => fractionText(n, denominator));
        return orderQuestion(`เรียงเศษส่วนจากน้อยไปมาก: ${values.join(" · ")}`, values, ordered,
            "เมื่อส่วนเท่ากัน เรียงตามตัวเศษ", rng);
    }

    function fractionsAddEqual(rng) {
        const d = randomInt(4, 12), a = randomInt(1, d - 1), b = randomInt(1, d - 1);
        const n = a + b, whole = Math.floor(n / d), remainder = n % d;
        const answer = whole ? (remainder ? `${whole} ${remainder}/${d}` : String(whole)) : fractionText(n, d);
        return choiceQuestion(`${a}/${d} + ${b}/${d} = ?`, answer,
            [fractionText(n, d), fractionText(a + b, d * 2), fractionText(Math.abs(a - b), d)],
            "บวกตัวเศษและคงตัวส่วนเดิม จากนั้นเขียนเป็นจำนวนคละถ้าจำเป็น", rng);
    }

    function fractionsSubtractEqual(rng) {
        const d = randomInt(4, 12), a = randomInt(2, d), b = randomInt(1, a - 1);
        return choiceQuestion(`${a}/${d} − ${b}/${d} = ?`, fractionText(a - b, d),
            [fractionText(a - b, d * 2), fractionText(a + b, d), fractionText(b, d)],
            "ลบตัวเศษและคงตัวส่วนเดิม", rng);
    }

    function fractionsAddMultiple(rng) {
        const d1 = pick([2, 3, 4, 5, 6], rng), multiplier = randomInt(2, 4), d2 = d1 * multiplier;
        const a = randomInt(1, d1 - 1), b = randomInt(1, d2 - 1);
        const n = a * multiplier + b, whole = Math.floor(n / d2), rem = n % d2;
        const answer = whole ? (rem ? `${whole} ${rem}/${d2}` : String(whole)) : fractionText(rem, d2);
        return choiceQuestion(`${a}/${d1} + ${b}/${d2} = ?`, answer,
            [fractionText(a + b, d1 + d2), fractionText(a * multiplier + b, d2 * 2), fractionText(Math.abs(a * multiplier - b), d2)],
            `แปลง ${a}/${d1} เป็น ${a * multiplier}/${d2} แล้วบวก`, rng);
    }

    function fractionsSubtractMultiple(rng) {
        const d1 = pick([2, 3, 4, 5, 6], rng), multiplier = randomInt(2, 4), d2 = d1 * multiplier;
        const a = randomInt(1, d1 - 1);
        let b = randomInt(1, d2 - 1);
        const top = a * multiplier;
        if (b === top) b = b === 1 ? 2 : 1;
        const n = Math.abs(top - b), whole = Math.floor(n / d2), rem = n % d2;
        const answer = `${whole ? `${whole} ` : ""}${rem}/${d2}`;
        const left = top >= b;
        return choiceQuestion(`${left ? `${a}/${d1} − ${b}/${d2}` : `${b}/${d2} − ${a}/${d1}`} = ?`,
            answer, [fractionText(n, d1), fractionText(n + 1, d2), fractionText(Math.abs(top + b), d2)],
            `ทำส่วนให้เป็น ${d2} ก่อน แล้วลบตัวเศษ`, rng);
    }

    function fractionsMixedAdd(rng) {
        const d = randomInt(3, 9), w1 = randomInt(1, 4), w2 = randomInt(1, 3);
        const n1 = randomInt(1, d - 1), n2 = randomInt(1, d - 1);
        const totalN = n1 + n2, whole = w1 + w2 + Math.floor(totalN / d), rem = totalN % d;
        const answer = rem ? `${whole} ${rem}/${d}` : String(whole);
        return choiceQuestion(`${w1} ${n1}/${d} + ${w2} ${n2}/${d} = ?`, answer,
            [`${w1 + w2} ${rem}/${d}`, `${whole + 1} ${rem}/${d}`, `${w1 + w2} ${n1 + n2}/${d * 2}`],
            "บวกจำนวนเต็มและเศษส่วน แล้วทดเศษส่วนที่เกินหนึ่ง", rng);
    }

    function fractionsWordProblem(rng) {
        const d = randomInt(4, 12), a = randomInt(1, d - 1), b = randomInt(1, d - 1);
        const sum = a + b;
        const whole = Math.floor(sum / d), remainder = sum % d;
        const answer = whole ? (remainder ? `${whole} ${remainder}/${d}` : String(whole)) : `${sum}/${d}`;
        return choiceQuestion(`ริบบิ้นม้วนหนึ่งใช้ไป ${a}/${d} เมตร และอีก ${b}/${d} เมตร ใช้ไปทั้งหมดกี่เมตร`,
            answer, [`${a + b}/${d * 2}`, `${Math.abs(a - b)}/${d}`, `${sum + d}/${d}`],
            `บวกเศษส่วนที่มีส่วนเท่ากัน: ${a}/${d} + ${b}/${d}`, rng);
    }

    function decimalsRead(rng) {
        const scale = pick([10, 100, 1000], rng), value = randomInt(1, scale - 1);
        const decimal = formatDecimal(value * (1000 / scale));
        return choiceQuestion(`ทศนิยม ${decimal} มีเลขโดดกี่ตำแหน่งหลังจุดทศนิยม`,
            String(decimal.split(".")[1].length), ["1", "2", "3"], "นับจำนวนเลขโดดที่อยู่หลังจุดทศนิยม", rng);
    }

    function decimalsPlace(rng) {
        const value = randomInt(100, 99999), decimal = `${Math.floor(value / 1000)}.${String(value % 1000).padStart(3, "0")}`;
        const digits = decimal.split(".")[1], index = randomInt(0, 2);
        const places = ["ส่วนสิบ", "ส่วนร้อย", "ส่วนพัน"];
        const factor = [100, 10, 1][index];
        const digit = Number(digits[index]);
        const wrong = [1, 2, 3].map(offset => formatDecimal(((digit + offset) % 10) * factor));
        return choiceQuestion(`ใน ${decimal} เลขโดดหลัก${places[index]}มีค่าเท่าใด`,
            formatDecimal(digit * factor), wrong,
            `เลขโดด ${digit} ในหลัก${places[index]} มีค่า ${formatDecimal(digit * factor)}`, rng);
    }

    function decimalsCompare(rng) {
        const a = randomInt(1, 99999), b = randomInt(1, 99999), left = formatDecimal(a), right = formatDecimal(b);
        const answer = a === b ? "=" : a > b ? ">" : "<";
        return choiceQuestion(`${left} □ ${right} เติม >, < หรือ =`, answer, ["<", ">", "="],
            "เติมศูนย์ท้ายทศนิยมให้มีตำแหน่งเท่ากัน แล้วเปรียบเทียบ", rng);
    }

    function decimalsOrder(rng) {
        const base = randomInt(1, 99000, rng);
        const list = [base, base + randomInt(1, 100, rng), base + randomInt(101, 200, rng), base + randomInt(201, 300, rng)];
        const texts = list.map(formatDecimal);
        return orderQuestion(`เรียงทศนิยมจากน้อยไปมาก: ${texts.join(" · ")}`, texts,
            list.slice().sort((a, b) => a - b).map(formatDecimal), "เติมศูนย์ท้ายให้ตำแหน่งเท่ากันแล้วเปรียบเทียบ", rng);
    }

    function decimalsAdd(rng) {
        const a = randomInt(1, 99999), b = randomInt(1, 99999);
        return inputQuestion(`${formatDecimal(a)} + ${formatDecimal(b)} = □`, formatDecimal(a + b),
            "จัดจุดทศนิยมให้ตรงกัน แล้วบวกตามหลัก");
    }

    function decimalsSubtract(rng) {
        const a = randomInt(2, 99999), b = randomInt(1, a - 1);
        return inputQuestion(`${formatDecimal(a)} − ${formatDecimal(b)} = □`, formatDecimal(a - b),
            "จัดจุดทศนิยมให้ตรงกัน เติมศูนย์ท้ายได้ แล้วลบตามหลัก");
    }

    function decimalsMixed(rng) {
        const a = randomInt(100, 50000), b = randomInt(1, 10000);
        const c = randomInt(1, Math.min(5000, a + b), rng);
        const result = a + b - c;
        return inputQuestion(`${formatDecimal(a)} + ${formatDecimal(b)} − ${formatDecimal(c)} = □`,
            formatDecimal(result), "จัดจุดทศนิยมให้ตรงกันแล้วคำนวณจากซ้ายไปขวา");
    }

    function decimalsStory(rng) {
        const a = randomInt(1000, 25000), b = randomInt(100, Math.min(5000, a - 1), rng);
        return inputQuestion(`เชือกยาว ${formatDecimal(a)} เมตร ตัดออก ${formatDecimal(b)} เมตร เหลือเชือกกี่เมตร`,
            formatDecimal(a - b), "นำความยาวเดิมลบด้วยความยาวที่ตัดออก");
    }

    function decimalsMatch(rng) {
        const values = [randomInt(1, 9), randomInt(1, 9), randomInt(1, 9)];
        const positions = shuffle(["ส่วนสิบ", "ส่วนร้อย", "ส่วนพัน"], rng);
        const pairs = positions.map((place, i) => {
            const digit = values[i];
            const value = place === "ส่วนสิบ" ? formatDecimal(digit * 100) : place === "ส่วนร้อย" ? formatDecimal(digit * 10) : formatDecimal(digit);
            return { left: `${digit} ในหลัก${place}`, right: value };
        });
        return matchingQuestion("จับคู่เลขโดดกับค่าของเลขโดด", pairs, "คูณเลขโดดด้วยค่าประจำหลักทศนิยม", rng);
    }

    function geometryLineTypes(rng) {
        const entries = [
            { shown: "A •────• B", answer: "ส่วนของเส้นตรง", wrong: ["เส้นตรง", "รังสี"] },
            { shown: "←────• B", answer: "รังสี", wrong: ["เส้นตรง", "ส่วนของเส้นตรง"] },
            { shown: "←────→", answer: "เส้นตรง", wrong: ["รังสี", "ส่วนของเส้นตรง"] }
        ];
        const item = pick(entries, rng);
        return choiceQuestion(`ภาพ ${item.shown} แทนสิ่งใด`, item.answer, item.wrong,
            "ส่วนของเส้นตรงมีปลายสองด้าน รังสีมีจุดเริ่มหนึ่งจุด และเส้นตรงต่อไปได้สองทิศทาง", rng);
    }

    function geometryAngleType(rng) {
        const entries = [
            { degree: randomInt(25, 85), type: "มุมแหลม" },
            { degree: 90, type: "มุมฉาก" },
            { degree: randomInt(95, 175), type: "มุมป้าน" },
            { degree: 180, type: "มุมตรง" },
            { degree: randomInt(185, 330), type: "มุมกลับ" }
        ];
        const item = pick(entries, rng);
        return choiceQuestion(`มุมขนาด ${item.degree}° เป็นมุมชนิดใด`, item.type,
            ["มุมแหลม", "มุมฉาก", "มุมป้าน", "มุมตรง", "มุมกลับ"],
            "แหลมน้อยกว่า 90°; ฉากเท่ากับ 90°; ป้านอยู่ระหว่าง 90° กับ 180°; ตรงเท่ากับ 180°; กลับมากกว่า 180°", rng,
            { type: "angle", degree: item.degree });
    }

    function geometryMeasureAngle(rng) {
        const degree = pick([35, 45, 60, 75, 90, 110, 120, 135, 150, 210, 240, 270], rng);
        return choiceQuestion(`จากภาพ มุมมีขนาดกี่องศา`, `${degree}°`,
            [`${Math.max(0, degree - 15)}°`, `${degree + 15}°`, `${360 - degree}°`],
            `ขนาดของมุมที่แสดงคือ ${degree}°`, rng, { type: "angle", degree });
    }

    function geometryConstructAngle(rng) {
        const degree = pick([30, 45, 60, 90, 120, 135, 150, 210, 240, 270], rng);
        return choiceQuestion(`หากใช้โพรแทรกเตอร์สร้างมุม ${degree}° ควรเลือกรอยขีดใดบนสเกล`,
            `${degree}°`, [`${Math.max(0, degree - 30)}°`, `${degree + 30}°`, `${360 - degree}°`],
            degree > 180
                ? `สร้างมุมเล็ก ${360 - degree}° แล้วระบุส่วนโค้งด้านนอกเป็นมุมกลับ ${degree}°`
                : "วางจุดกึ่งกลางโพรแทรกเตอร์ที่จุดยอดและอ่านสเกลจากแขนเริ่มต้น", rng);
    }

    function geometryParallel(rng) {
        return choiceQuestion("สัญลักษณ์ใดใช้แสดงว่าเส้นตรงสองเส้นขนานกัน",
            "AB ∥ CD", ["AB ⟂ CD", "AB = CD", "AB ∠ CD"],
            "เส้นขนานเขียนแทนด้วยสัญลักษณ์ ∥", rng, { type: "lines", mode: "parallel" });
    }

    function geometryPerpendicular(rng) {
        return choiceQuestion("เส้นตรงสองเส้นตัดกันเป็นมุมฉาก เขียนสัญลักษณ์ความสัมพันธ์อย่างไร",
            "AB ⟂ CD", ["AB ∥ CD", "AB = CD", "AB ∠ CD"],
            "เส้นตั้งฉากเขียนแทนด้วยสัญลักษณ์ ⟂", rng, { type: "lines", mode: "perpendicular" });
    }

    function geometryQuadrilateral(rng) {
        const options = [
            { name: "รูปสี่เหลี่ยมจัตุรัส", sides: "ด้านทั้งสี่ยาวเท่ากัน และมุมทั้งสี่เป็นมุมฉาก" },
            { name: "รูปสี่เหลี่ยมผืนผ้า", sides: "ด้านตรงข้ามยาวเท่ากัน และมุมทั้งสี่เป็นมุมฉาก" }
        ];
        const item = pick(options, rng);
        return choiceQuestion(`รูปใดมี${item.sides}`, item.name,
            ["รูปสี่เหลี่ยมจัตุรัส", "รูปสี่เหลี่ยมผืนผ้า", "รูปสามเหลี่ยม"],
            "พิจารณาความยาวด้านและชนิดของมุมทั้งสี่", rng);
    }

    function geometryDiagonal(rng) {
        const choices = [
            { name: "รูปสี่เหลี่ยม", answer: "2 เส้น" },
            { name: "รูปสามเหลี่ยม", answer: "ไม่มีเส้นทแยงมุม" }
        ];
        const item = pick(choices, rng);
        return choiceQuestion(`${item.name} มีเส้นทแยงมุมกี่เส้น`, item.answer,
            ["1 เส้น", "2 เส้น", "4 เส้น"], "เส้นทแยงมุมเชื่อมจุดยอดที่ไม่อยู่ติดกัน", rng);
    }

    function geometryAngleMatch(rng) {
        const pairs = [
            { left: "45°", right: "มุมแหลม" },
            { left: "90°", right: "มุมฉาก" },
            { left: "135°", right: "มุมป้าน" },
            { left: "180°", right: "มุมตรง" }
        ];
        return matchingQuestion("จับคู่ขนาดมุมกับชนิดของมุม", pairs, "จำแนกตามขนาดของมุมแต่ละชนิด", rng);
    }

    function geometryConstructShape(rng) {
        const square = rng() < 0.5;
        const side = randomInt(4, 12, rng), width = square ? side : randomInt(2, side - 1, rng);
        const steps = [
            `ลากด้าน AB ยาว ${side} ซม.`,
            "สร้างเส้นตั้งฉากที่จุด A และ B",
            `กำหนด AD และ BC ยาว ${width} ซม.`,
            "ลากเส้นเชื่อม C กับ D ให้ครบรูป"
        ];
        return orderQuestion(`เรียงขั้นตอนสร้างรูปสี่เหลี่ยม${square ? "จัตุรัส" : "ผืนผ้า"}ให้ถูกต้อง`,
            steps, steps, square
                ? "กำหนดด้านเท่ากันทั้งสี่ด้านและสร้างมุมฉาก"
                : "สร้างมุมฉากสี่มุม โดยให้ด้านตรงข้ามยาวเท่ากัน",
            rng, { type: "rectangle", length: side, width, shaded: false });
    }

    function areaPerimeter(rng) {
        const length = randomInt(5, 40), width = randomInt(3, 25);
        return choiceQuestion(`รูปสี่เหลี่ยมผืนผ้ายาว ${length} ซม. กว้าง ${width} ซม. มีความยาวรอบรูปเท่าใด`,
            2 * (length + width), [length * width, length + width, 2 * length + width],
            "รอบรูป = 2 × (ความยาว + ความกว้าง)", rng,
            { type: "rectangle", length, width, shaded: false });
    }

    function areaRectangle(rng) {
        const length = randomInt(5, 40), width = randomInt(3, 25);
        return choiceQuestion(`รูปสี่เหลี่ยมผืนผ้ายาว ${length} ซม. กว้าง ${width} ซม. มีพื้นที่กี่ตารางเซนติเมตร`,
            length * width, [2 * (length + width), length + width, length * (width + 1)],
            "พื้นที่สี่เหลี่ยมผืนผ้า = ความกว้าง × ความยาว", rng,
            { type: "rectangle", length, width, shaded: true });
    }

    function areaSquare(rng) {
        const side = randomInt(4, 30);
        return inputQuestion(`รูปสี่เหลี่ยมจัตุรัสด้านละ ${side} เมตร มีพื้นที่กี่ตารางเมตร`, side * side,
            "พื้นที่สี่เหลี่ยมจัตุรัส = ด้าน × ด้าน", { type: "rectangle", length: side, width: side, shaded: true });
    }

    function areaGrid(rng) {
        const columns = randomInt(3, 9), rows = randomInt(3, 8);
        return inputQuestion(`รูปในตารางเต็ม ${columns} ช่องตามยาวและ ${rows} ช่องตามกว้าง มีพื้นที่กี่ตารางหน่วย`,
            columns * rows, "นับจำนวนช่องทั้งหมด หรือคูณจำนวนแถวกับจำนวนหลัก",
            { type: "grid", columns, rows, full: columns * rows, partial: 0 });
    }

    function areaPartialGrid(rng) {
        const full = randomInt(10, 35), halfPairs = randomInt(1, 6);
        const approximate = full + halfPairs / 2;
        return choiceQuestion(`รูปบนตารางมี ${full} ช่องเต็มและ ${halfPairs} ครึ่งช่อง พื้นที่ประมาณเท่าใด`,
            String(approximate), [String(full), String(full + halfPairs), String(approximate + 1)],
            `ครึ่งช่อง ${halfPairs} ช่องรวมกันได้ ${halfPairs / 2} ช่อง`, rng,
            { type: "grid", columns: 10, rows: 5, full, partial: halfPairs });
    }

    function areaComposite(rng) {
        const a = randomInt(5, 15), b = randomInt(3, 10), c = randomInt(3, 12), d = randomInt(2, 8);
        const answer = a * b + c * d;
        return choiceQuestion(`รูปประกอบแบ่งเป็นสี่เหลี่ยมผืนผ้า 2 รูป: รูปแรก ${a}×${b} ซม. รูปที่สอง ${c}×${d} ซม. พื้นที่รวมเท่าใด`,
            answer, [a * b + c + d, 2 * (a + b + c + d), a * b * c * d],
            `หาพื้นที่แต่ละส่วนแล้วบวก: ${a}×${b} + ${c}×${d}`, rng);
    }

    function areaCompositePerimeter(rng) {
        const a = randomInt(4, 12), b = randomInt(3, 9), c = randomInt(2, 8), d = randomInt(2, b);
        const firstPerimeter = 2 * (a + b), secondPerimeter = 2 * (c + d);
        const answer = firstPerimeter + secondPerimeter - 2 * d;
        return choiceQuestion(`นำสี่เหลี่ยม ${a}×${b} ซม. และ ${c}×${d} ซม. มาติดกัน โดยมีขอบร่วมยาว ${d} ซม. ขอบที่ติดกันอยู่ด้านใน รูปใหม่มีรอบรูปเท่าใด`,
            answer, [firstPerimeter + secondPerimeter, firstPerimeter + secondPerimeter - d, a * b + c * d],
            `นำรอบรูปทั้งสองมาบวกกัน แล้วลบขอบร่วม ${d} ซม. ออกสองครั้ง`, rng);
    }

    function areaUnit(rng) {
        const choices = [
            { prompt: "พื้นที่หน้าปกสมุดควรใช้หน่วยใด", answer: "ตารางเซนติเมตร" },
            { prompt: "พื้นที่พื้นห้องเรียนควรใช้หน่วยใด", answer: "ตารางเมตร" },
            { prompt: "พื้นที่แปลงที่ดินขนาดเล็กนิยมใช้หน่วยใด", answer: "ตารางวา" }
        ];
        const item = pick(choices, rng);
        return choiceQuestion(item.prompt, item.answer,
            ["ตารางเซนติเมตร", "ตารางเมตร", "ตารางวา"], "เลือกหน่วยให้เหมาะกับขนาดของบริเวณ", rng);
    }

    function areaPerimeterWord(rng) {
        const l = randomInt(10, 35), w = randomInt(5, l - 1), path = randomInt(2, 8);
        return inputQuestion(`สวนรูปสี่เหลี่ยมผืนผ้ายาว ${l} ม. กว้าง ${w} ม. ทำรั้วรอบสวนและเว้นประตู ${path} ม. ต้องใช้รั้วยาวกี่เมตร`,
            2 * (l + w) - path, "หาความยาวรอบรูปแล้วลบความกว้างของประตู");
    }

    function patternsAddSubtract(rng) {
        const direction = pick([-1, 1], rng);
        const start = direction < 0 ? randomInt(250, 500, rng) : randomInt(50, 500, rng);
        const step = randomInt(5, 40, rng) * direction;
        const values = [0, 1, 2, 3].map(i => start + i * step);
        return inputQuestion(`หาจำนวนถัดไป: ${values.join(", ")}, □`, start + 4 * step, `แบบรูปเพิ่มหรือลดครั้งละ ${step}`);
    }

    function patternsMultiply(rng) {
        const factor = randomInt(2, 5), start = randomInt(2, 30), values = [start, start * factor, start * factor ** 2];
        return inputQuestion(`หาจำนวนถัดไปของแบบรูป ${values.join(", ")}, □`, start * factor ** 3,
            `แต่ละจำนวนคูณด้วย ${factor}`);
    }

    function patternsDivide(rng) {
        const factor = randomInt(2, 5), end = randomInt(2, 30) * factor, values = [end * factor ** 3, end * factor ** 2, end * factor, end];
        return inputQuestion(`หาจำนวนถัดไปของแบบรูป ${values.join(", ")}, □`, end / factor,
            `แต่ละจำนวนหารด้วย ${factor}`);
    }

    function patternsMissing(rng) {
        const start = randomInt(10, 100), step = randomInt(3, 25), hole = randomInt(1, 3);
        const values = [0, 1, 2, 3, 4].map(i => start + i * step);
        const answer = values[hole];
        values[hole] = "□";
        return inputQuestion(`เติมจำนวนที่หายไป: ${values.join(", ")}`, answer,
            `แบบรูปเพิ่มครั้งละ ${step}`);
    }

    function patternsRule(rng) {
        const factor = randomInt(2, 6), start = randomInt(3, 30);
        return choiceQuestion(`แบบรูป ${start}, ${start * factor}, ${start * factor ** 2}, ... มีกฎอย่างไร`,
            `คูณ ${factor} ทุกครั้ง`, [`บวก ${factor} ทุกครั้ง`, `ลบ ${factor} ทุกครั้ง`, `หาร ${factor} ทุกครั้ง`],
            `แต่ละจำนวนเป็น ${factor} เท่าของจำนวนก่อนหน้า`, rng);
    }

    function patternsWord(rng) {
        const start = randomInt(40, 120), step = randomInt(3, 15), days = randomInt(3, 8);
        return choiceQuestion(`แถวแรกมี ${start} ต้น แถวถัดไปเพิ่มขึ้นแถวละ ${step} ต้น ถ้ามี ${days} แถว แถวสุดท้ายมีกี่ต้น`,
            start + (days - 1) * step, [start + days * step, start * days + step, start + step],
            `เพิ่ม ${step} ซ้ำ ${days - 1} ครั้ง`, rng);
    }

    function timeClock(rng) {
        const hour = randomInt(1, 12), minute = pick([0, 15, 30, 45], rng);
        const answer = `${hour}:${String(minute).padStart(2, "0")}`;
        return choiceQuestion("นาฬิกาแสดงเวลาใด (รูปแบบ ชั่วโมง:นาที)", answer,
            [`${(hour % 12) + 1}:${String(minute).padStart(2, "0")}`, `${hour}:${String((minute + 15) % 60).padStart(2, "0")}`, `${hour}:${String((minute + 30) % 60).padStart(2, "0")}`],
            `เข็มสั้นชี้ชั่วโมง ${hour} และเข็มยาวชี้นาที ${minute}`, rng, { type: "clock", hour, minute });
    }

    function timeConvert(rng) {
        const cases = [
            () => { const m = randomInt(2, 10) * 60 + randomInt(1, 59); return [`${m} นาที เท่ากับกี่ชั่วโมงกี่นาที`, `${Math.floor(m / 60)} ชม. ${m % 60} นาที`]; },
            () => { const s = randomInt(2, 9) * 3600 + randomInt(1, 59) * 60; return [`${s} วินาที เท่ากับกี่นาที`, String(s / 60)]; },
            () => { const days = randomInt(2, 14); return [`${days} วัน เท่ากับกี่ชั่วโมง`, String(days * 24)]; },
            () => { const weeks = randomInt(2, 8); return [`${weeks} สัปดาห์ เท่ากับกี่วัน`, String(weeks * 7)]; },
            () => { const years = randomInt(2, 8); return [`${years} ปี เท่ากับกี่เดือน`, String(years * 12)]; }
        ];
        const [prompt, answer] = pick(cases, rng)();
        return inputQuestion(prompt, answer, "ใช้ความสัมพันธ์ของหน่วยเวลา เช่น 1 ชั่วโมง = 60 นาที และ 1 วัน = 24 ชั่วโมง");
    }

    function timeCompare(rng) {
        const hours = randomInt(1, 5), minutes = randomInt(1, 59);
        const a = hours * 60 + minutes, b = randomInt(90, 400);
        const answer = a === b ? "=" : a > b ? ">" : "<";
        return choiceQuestion(`${hours} ชั่วโมง ${minutes} นาที □ ${b} นาที เติม >, < หรือ =`,
            answer, ["<", ">", "="], "เปลี่ยนทั้งสองระยะเวลาให้เป็นนาทีแล้วเปรียบเทียบ", rng);
    }

    function timeElapsed(rng) {
        const start = randomInt(6 * 60, 18 * 60), duration = randomInt(15, 240), end = start + duration;
        const format = total => `${Math.floor(total / 60) % 24}:${String(total % 60).padStart(2, "0")}`;
        return inputQuestion(`เริ่มกิจกรรมเวลา ${format(start)} ใช้เวลา ${duration} นาที เสร็จเวลาใด`,
            format(end), "บวกจำนวนนาทีกับเวลาเริ่มต้น และทดทุก 60 นาที");
    }

    function timeSchedule(rng) {
        const start = randomInt(7 * 60, 13 * 60), travel = randomInt(20, 80), wait = randomInt(15, 45);
        const answer = start + travel + wait;
        const format = total => `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
        const table = {
            headers: ["รายการ", "เวลา"],
            rows: [["รถออก", format(start)], ["เดินทาง", `${travel} นาที`], ["พักระหว่างทาง", `${wait} นาที`]]
        };
        return inputQuestion("จากตาราง ผู้โดยสารมาถึงสถานีปลายทางเวลาใด",
            format(answer), "บวกเวลาเดินทางและเวลาพักเข้ากับเวลาออกเดินทาง", { type: "table", ...table });
    }

    function timeWordProblem(rng) {
        const hours = randomInt(1, 4), minutes = randomInt(10, 55), breakMins = randomInt(5, 20);
        const total = hours * 60 + minutes - breakMins;
        return inputQuestion(`การแสดงใช้เวลา ${hours} ชั่วโมง ${minutes} นาที พัก ${breakMins} นาที ใช้เวลาจริงกี่นาที`,
            total, "แปลงชั่วโมงเป็นนาที แล้วลบเวลาพัก");
    }

    function timeMultiplyDivide(rng) {
        const each = randomInt(15, 50), count = randomInt(3, 12), total = each * count;
        return choiceQuestion(`กิจกรรมครั้งละ ${each} นาที ทำ ${count} ครั้ง ใช้เวลารวมกี่ชั่วโมงกี่นาที`,
            `${Math.floor(total / 60)} ชั่วโมง ${total % 60} นาที`,
            [`${Math.floor(total / 60) + 1} ชั่วโมง ${total % 60} นาที`, `${Math.floor(total / 60)} ชั่วโมง ${60 - total % 60} นาที`, `${total} ชั่วโมง`],
            `คูณ ${each} × ${count} ได้ ${total} นาที แล้วแปลงเป็นชั่วโมงกับนาที`, rng);
    }

    function timeUnitMatch(rng) {
        return matchingQuestion("จับคู่จำนวนกับหน่วยเวลาที่เท่ากัน", [
            { left: "2 นาที", right: "120 วินาที" },
            { left: "3 ชั่วโมง", right: "180 นาที" },
            { left: "2 วัน", right: "48 ชั่วโมง" },
            { left: "1 สัปดาห์", right: "7 วัน" },
            { left: "1 ปี", right: "12 เดือน" }
        ], "ใช้ความสัมพันธ์ของหน่วยเวลา", rng);
    }

    function statisticsCollect(rng) {
        const cases = [
            { prompt: "ต้องการทราบชนิดผลไม้ที่นักเรียนชอบ ควรเก็บข้อมูลอย่างไร", answer: "สอบถามนักเรียน" },
            { prompt: "ต้องการนับจำนวนรถที่ผ่านหน้าโรงเรียน ควรเก็บข้อมูลอย่างไร", answer: "สังเกตและนับ" },
            { prompt: "ต้องการทราบจำนวนหนังสือในห้องสมุด ควรเก็บข้อมูลอย่างไร", answer: "ตรวจนับหนังสือ" }
        ];
        const item = pick(cases, rng);
        return choiceQuestion(item.prompt, item.answer, ["คาดเดาจากความรู้สึก", "ถามคนเพียงคนเดียว", "นับข้อมูลคนละเรื่อง"],
            "เลือกวิธีเก็บข้อมูลที่ตอบคำถามได้ตรงและครบถ้วน", rng);
    }

    function statisticsClassify(rng) {
        const cases = [
            { prompt: "ข้อมูลจำนวนพี่น้องควรจำแนกตามสิ่งใด", answer: "จำนวนคน" },
            { prompt: "ข้อมูลชนิดผลไม้ควรจำแนกตามสิ่งใด", answer: "ชื่อชนิดผลไม้" },
            { prompt: "ข้อมูลสีที่ชอบควรจำแนกตามสิ่งใด", answer: "สี" }
        ];
        const item = pick(cases, rng);
        return choiceQuestion(item.prompt, item.answer, ["วันในสัปดาห์", "ความยาว", "น้ำหนัก"],
            "จัดกลุ่มข้อมูลตามลักษณะที่ต้องการศึกษา", rng);
    }

    function statisticsBarChart(rng) {
        const names = ["มะม่วง", "กล้วย", "ส้ม", "ฝรั่ง"];
        const values = shuffle(Array.from({ length: 16 }, (_, index) => index + 3), rng).slice(0, 4);
        const max = Math.max(...values), index = values.indexOf(max), rows = names.map((name, i) => ({ name, value: values[i] }));
        return choiceQuestion(`จากแผนภูมิ ผลไม้ชนิดใดมีผู้เลือกมากที่สุด`,
            names[index], names.filter((_, i) => i !== index),
            `${names[index]} มีจำนวน ${max} คน ซึ่งมากที่สุด`, rng, { type: "barChart", rows });
    }

    function statisticsBarDifference(rng) {
        const rows = [
            { name: "กีฬา", value: randomInt(8, 24) },
            { name: "ดนตรี", value: randomInt(3, 10) },
            { name: "ศิลปะ", value: randomInt(11, 25) }
        ];
        const max = Math.max(...rows.map(row => row.value)), min = Math.min(...rows.map(row => row.value));
        return inputQuestion("จากแผนภูมิ จำนวนผู้เลือกกิจกรรมที่มากที่สุดต่างจากน้อยที่สุดกี่คน",
            max - min, `ผลต่าง = ${max} − ${min}`, { type: "barChart", rows });
    }

    function statisticsTwoWay(rng) {
        const boys = [randomInt(4, 14), randomInt(4, 14)], girls = [randomInt(4, 14), randomInt(4, 14)];
        const total = boys[0] + girls[0];
        const table = {
            headers: ["ห้อง", "ชอบฟุตบอล", "ชอบว่ายน้ำ"],
            rows: [["ป.4/1", boys[0], boys[1]], ["ป.4/2", girls[0], girls[1]]]
        };
        return inputQuestion("จากตารางสองทาง นักเรียน ป.4/1 และ ป.4/2 ที่ชอบฟุตบอลรวมกันกี่คน",
            total, `${boys[0]} + ${girls[0]} = ${total}`, { type: "table", ...table });
    }

    function statisticsInterpretTable(rng) {
        const values = [randomInt(10, 30), randomInt(10, 30), randomInt(10, 30)];
        const answer = values[0] + values[2];
        const table = {
            headers: ["วัน", "หนังสือที่ยืม"],
            rows: [["จันทร์", values[0]], ["อังคาร", values[1]], ["พุธ", values[2]]]
        };
        return inputQuestion("จากตาราง ยอดยืมหนังสือวันจันทร์และวันพุธรวมกันกี่เล่ม",
            answer, `${values[0]} + ${values[2]} = ${answer}`, { type: "table", ...table });
    }

    function statisticsWriteTable(rng) {
        const values = [randomInt(5, 9), randomInt(10, 14), randomInt(15, 20)];
        const rows = [{ name: "แดง", value: values[0] }, { name: "น้ำเงิน", value: values[1] }, { name: "เขียว", value: values[2] }];
        const largest = rows.reduce((a, b) => a.value > b.value ? a : b);
        return choiceQuestion(`จากข้อมูลสำหรับสร้างแผนภูมิแท่ง สีแดง ${values[0]} คน สีน้ำเงิน ${values[1]} คน สีเขียว ${values[2]} คน สีใดควรมีแท่งสูงที่สุด`,
            largest.name, rows.filter(row => row.name !== largest.name).map(row => row.name),
            "แท่งสูงที่สุดแทนค่าข้อมูลที่มากที่สุด", rng, { type: "barChart", rows });
    }

    function statisticsMatch(rng) {
        return matchingQuestion("จับคู่วิธีเก็บข้อมูลกับสถานการณ์", [
            { left: "ทราบสีที่ชอบ", right: "สอบถาม" },
            { left: "นับคนเข้าห้อง", right: "สังเกตและนับ" },
            { left: "นับหนังสือบนชั้น", right: "ตรวจนับ" }
        ], "เลือกวิธีที่ได้ข้อมูลโดยตรงและตรงกับสิ่งที่ศึกษา", rng);
    }

    function averageFind(rng) {
        const count = randomInt(3, 5), average = randomInt(8, 35);
        const values = Array(count).fill(average);
        const i = randomInt(0, count - 1), j = (i + 1) % count;
        values[i] += randomInt(1, 6);
        values[j] -= values[i] - average;
        const sum = values.reduce((a, b) => a + b, 0);
        return inputQuestion(`ค่าเฉลี่ยของ ${values.join(", ")} เท่ากับเท่าใด`, sum / count,
            `นำผลรวม ${sum} หารด้วยข้อมูล ${count} จำนวน`);
    }

    function averageMissing(rng) {
        const count = randomInt(3, 5), average = randomInt(10, 40), shown = Array.from({ length: count - 1 }, () => randomInt(average - 5, average));
        const missing = average * count - shown.reduce((a, b) => a + b, 0);
        return inputQuestion(`ข้อมูล ${shown.join(", ")} และอีกหนึ่งจำนวน มีค่าเฉลี่ย ${average} จำนวนที่หายไปคือเท่าใด`,
            missing, `ผลรวมทั้งหมดต้องเป็น ${average} × ${count}; ลบผลรวมข้อมูลที่ทราบ`);
    }

    function averageStory(rng) {
        const count = randomInt(4, 6), avg = randomInt(12, 45), names = ["วันจันทร์", "วันอังคาร", "วันพุธ", "วันพฤหัสบดี", "วันศุกร์", "วันเสาร์"];
        return inputQuestion(`ร้านขายได้เฉลี่ย ${avg} เล่มต่อวัน เป็นเวลา ${count} วัน ขายได้ทั้งหมดกี่เล่ม`,
            avg * count, "ผลรวม = ค่าเฉลี่ย × จำนวนข้อมูล");
    }

    function averageCompare(rng) {
        const avg = randomInt(10, 40), n = randomInt(3, 6), sum = avg * n;
        return choiceQuestion(`คะแนนเฉลี่ยของนักเรียน ${n} คนเท่ากับ ${avg} คะแนน ผลรวมคะแนนเป็นเท่าใด`,
            sum, [sum + n, avg + n, sum - avg], `ผลรวม = ค่าเฉลี่ย ${avg} × จำนวนคน ${n}`, rng);
    }

    const topics = {
        numbers: {
            title: "จำนวนนับและค่าประจำหลัก",
            description: "อ่านเขียนเลขไทยและคำอ่าน · รูปกระจาย · เปรียบเทียบ เรียงลำดับ และประมาณค่า",
            templates: [numbersRead, numbersThaiDigits, numbersWordsToDigits, numbersPlaceValue, numbersExpanded, numbersCompare, numbersOrder, numbersRound, numbersEstimateUse]
        },
        operations: {
            title: "การบวกและการลบจำนวนหลายหลัก",
            description: "คำนวณและหาตัวไม่ทราบค่า · ประมาณผลลัพธ์ · ใช้เครื่องคิดเลข · โจทย์หลายขั้น",
            templates: [operationsAdd, operationsSubtract, operationsMissingAdd, operationsMissingSubtract, operationsEstimateSum, operationsEstimateDifference, operationsCalculator]
        },
        multiplication: {
            title: "การคูณจำนวนหลายหลัก",
            description: "คูณจำนวนหลายหลัก · ตัวคูณหลักสิบถึงหลักหมื่น · ประมาณผลคูณและโจทย์ปัญหา",
            templates: [multiplicationSingle, multiplicationTens, multiplicationPowers, multiplicationTwoDigits, multiplicationLarge, multiplicationMissing, multiplicationEstimate, multiplicationStory]
        },
        division: {
            title: "การหารและโจทย์ปัญหา",
            description: "หารลงตัวและมีเศษ · ตัวหารหนึ่งถึงสามหลัก · ตัวไม่ทราบค่าและสถานการณ์",
            templates: [divisionOneDigit, divisionRemainder, divisionTens, divisionTwoDigits, divisionThreeDigits, divisionUnknownDividend, divisionUnknownDivisor, divisionStory]
        },
        mixed: {
            title: "การคำนวณระคนและโจทย์หลายขั้น",
            description: "ลำดับการคำนวณ · หนึ่งและสองวงเล็บ · วิเคราะห์สถานการณ์สี่ขั้นและสร้างโจทย์",
            templates: [mixedNoParentheses, mixedOneParentheses, mixedTwoParentheses, mixedOrderChoice, mixedFourStepStory, mixedCreateStory, mixedImageStory]
        },
        fractions: {
            title: "เศษส่วนและจำนวนคละ",
            description: "เศษส่วนแท้/เกิน · แปลงจำนวนคละ · เศษส่วนเท่ากันและอย่างต่ำ · เปรียบเทียบ บวก ลบ และโจทย์",
            templates: [fractionsPart, fractionsClassify, fractionsConvert, fractionsImproperToMixed, fractionsEquivalentMultiply, fractionsEquivalentDivide, fractionsSimplest, fractionsCompare, fractionsCompareMixed, fractionsOrder, fractionsAddEqual, fractionsSubtractEqual, fractionsAddMultiple, fractionsSubtractMultiple, fractionsMixedAdd, fractionsWordProblem]
        },
        decimals: {
            title: "ทศนิยมไม่เกินสามตำแหน่ง",
            description: "อ่านตำแหน่งและค่าของเลขโดด · เปรียบเทียบ เรียง บวก ลบ และแก้สถานการณ์",
            templates: [decimalsRead, decimalsPlace, decimalsCompare, decimalsOrder, decimalsAdd, decimalsSubtract, decimalsMixed, decimalsStory, decimalsMatch]
        },
        geometry: {
            title: "เส้น มุม และรูปสี่เหลี่ยม",
            description: "เส้นตรง รังสี ส่วนของเส้นตรง · ชนิดและขนาดมุม · โพรแทรกเตอร์ · ขนาน ตั้งฉาก และเส้นทแยงมุม",
            templates: [geometryLineTypes, geometryAngleType, geometryMeasureAngle, geometryConstructAngle, geometryParallel, geometryPerpendicular, geometryQuadrilateral, geometryDiagonal, geometryAngleMatch, geometryConstructShape]
        },
        area: {
            title: "ความยาวรอบรูปและพื้นที่",
            description: "หน่วยพื้นที่ · นับตาราง · พื้นที่สี่เหลี่ยม · รูปประกอบและสถานการณ์",
            templates: [areaPerimeter, areaRectangle, areaSquare, areaGrid, areaPartialGrid, areaComposite, areaCompositePerimeter, areaUnit, areaPerimeterWord]
        },
        patterns: {
            title: "แบบรูปของจำนวน",
            description: "แบบรูปเพิ่มลดเท่ากัน · แบบรูปคูณหาร · หาจำนวนที่หายไปและอธิบายกฎ",
            templates: [patternsAddSubtract, patternsMultiply, patternsDivide, patternsMissing, patternsRule, patternsWord]
        },
        time: {
            title: "เวลาและตารางเวลา",
            description: "อ่านนาฬิกา · แปลงและเปรียบเทียบหน่วยเวลา · เวลาเริ่มต้น ระยะเวลา และตารางกิจกรรม",
            templates: [timeClock, timeConvert, timeCompare, timeElapsed, timeSchedule, timeWordProblem, timeMultiplyDivide, timeUnitMatch]
        },
        statistics: {
            title: "ข้อมูล แผนภูมิ และตารางสองทาง",
            description: "เก็บและจำแนกข้อมูล · อ่านและสร้างแผนภูมิแท่ง · อ่านตารางและตารางสองทาง",
            templates: [statisticsCollect, statisticsClassify, statisticsBarChart, statisticsBarDifference, statisticsTwoWay, statisticsInterpretTable, statisticsWriteTable, statisticsMatch]
        },
        average: {
            title: "ค่าเฉลี่ย",
            description: "หาค่าเฉลี่ย · หาข้อมูลที่หายไป · ใช้ค่าเฉลี่ยแก้โจทย์สถานการณ์",
            templates: [averageFind, averageMissing, averageStory, averageCompare]
        }
    };

    function createQuestion(topic, rng) {
        const selected = topics[topic] || topics.numbers;
        const random = rng || Math.random;
        return selected.templates[randomInt(0, selected.templates.length - 1, random)](random);
    }

    function createQuestions(topic, count, rng) {
        const selected = topics[topic] || topics.numbers;
        const random = rng || Math.random;
        const size = count === undefined ? roundSize : count;
        const questions = [];
        while (questions.length < size) {
            shuffle(selected.templates, random).slice(0, size - questions.length)
                .forEach(template => questions.push(template(random)));
        }
        return questions;
    }

    const api = { topics, createQuestion, createQuestions, roundSize };
    root.Primary4Questions = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;

    if (!root.document) return;

    function svgElement(tag, attributes) {
        const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.keys(attributes).forEach(key => element.setAttribute(key, attributes[key]));
        return element;
    }

    function renderVisual(container, visual) {
        if (!visual) return;
        if (visual.type === "table") {
            const table = document.createElement("table");
            table.className = "p4-data-table";
            const head = document.createElement("thead"), header = document.createElement("tr");
            visual.headers.forEach(value => {
                const cell = document.createElement("th");
                cell.textContent = value;
                header.appendChild(cell);
            });
            head.appendChild(header);
            const body = document.createElement("tbody");
            visual.rows.forEach(row => {
                const tr = document.createElement("tr");
                row.forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = String(value);
                    tr.appendChild(cell);
                });
                body.appendChild(tr);
            });
            table.append(head, body);
            container.appendChild(table);
            return;
        }
        const svg = svgElement("svg", { viewBox: "0 0 300 190", role: "img", "aria-label": "ภาพประกอบโจทย์" });
        if (visual.type === "fraction") {
            const left = 20, top = 60, width = 260 / visual.denominator;
            for (let i = 0; i < visual.denominator; i++) {
                svg.appendChild(svgElement("rect", {
                    x: left + i * width, y: top, width, height: 48,
                    fill: i < visual.numerator ? "#75b6d2" : "#fff", stroke: "#315a78", "stroke-width": 2
                }));
            }
        } else if (visual.type === "angle") {
            const cx = 145, cy = 125, radius = 72, startX = cx + radius, startY = cy;
            const radians = visual.degree * Math.PI / 180;
            const endX = cx + radius * Math.cos(radians), endY = cy - radius * Math.sin(radians);
            svg.appendChild(svgElement("line", { x1: cx, y1: cy, x2: startX, y2: startY, stroke: "#315a78", "stroke-width": 4 }));
            svg.appendChild(svgElement("line", { x1: cx, y1: cy, x2: endX, y2: endY, stroke: "#315a78", "stroke-width": 4 }));
            const arcRadius = 32, arcEndX = cx + arcRadius * Math.cos(radians), arcEndY = cy - arcRadius * Math.sin(radians);
            const largeArc = visual.degree > 180 ? 1 : 0;
            svg.appendChild(svgElement("path", {
                d: `M ${cx + arcRadius} ${cy} A ${arcRadius} ${arcRadius} 0 ${largeArc} 0 ${arcEndX} ${arcEndY}`,
                fill: "none", stroke: "#e85a71", "stroke-width": 3
            }));
        } else if (visual.type === "lines") {
            if (visual.mode === "parallel") {
                [65, 125].forEach(y => svg.appendChild(svgElement("line", { x1: 55, y1: y, x2: 245, y2: y, stroke: "#315a78", "stroke-width": 4 })));
                [100, 200].forEach(x => svg.appendChild(svgElement("line", { x1: x, y1: 60, x2: x, y2: 130, stroke: "#e85a71", "stroke-width": 2 })));
            } else {
                svg.appendChild(svgElement("line", { x1: 65, y1: 140, x2: 235, y2: 50, stroke: "#315a78", "stroke-width": 4 }));
                svg.appendChild(svgElement("line", { x1: 105, y1: 10, x2: 195, y2: 180, stroke: "#e85a71", "stroke-width": 4 }));
                svg.appendChild(svgElement("rect", { x: 142, y: 90, width: 16, height: 16, fill: "none", stroke: "#315a78", "stroke-width": 2 }));
            }
        } else if (visual.type === "rectangle") {
            const scale = Math.min(190 / visual.length, 110 / visual.width);
            const width = visual.length * scale, height = visual.width * scale, x = (300 - width) / 2, y = 55;
            svg.appendChild(svgElement("rect", {
                x, y, width, height, fill: visual.shaded ? "#c9e8ef" : "#fff",
                stroke: "#315a78", "stroke-width": 3
            }));
            const label = svgElement("text", { x: 150, y: y + height + 24, "text-anchor": "middle", "font-size": 15, fill: "#1d3145" });
            label.textContent = `${visual.length} × ${visual.width}`;
            svg.appendChild(label);
        } else if (visual.type === "grid") {
            const cell = Math.min(26, 210 / visual.columns, 125 / visual.rows);
            const left = (300 - cell * visual.columns) / 2, top = 30;
            for (let row = 0; row < visual.rows; row++) {
                for (let column = 0; column < visual.columns; column++) {
                    svg.appendChild(svgElement("rect", {
                        x: left + column * cell, y: top + row * cell, width: cell, height: cell,
                        fill: row * visual.columns + column < (visual.full || 0) ? "#d8edf2" : "#fff",
                        stroke: "#52758a", "stroke-width": 1
                    }));
                }
            }
            for (let i = 0; i < visual.partial; i++) {
                const index = (visual.full || 0) + i;
                const x = left + (index % visual.columns) * cell, y = top + Math.floor(index / visual.columns) * cell;
                svg.appendChild(svgElement("path", { d: `M ${x} ${y} L ${x + cell} ${y + cell} L ${x} ${y + cell} Z`, fill: "#f0a36f" }));
                svg.appendChild(svgElement("path", { d: `M ${x} ${y} L ${x + cell} ${y} L ${x + cell} ${y + cell} Z`, fill: "#fff" }));
            }
        } else if (visual.type === "groups") {
            const boxWidth = 48, gap = 12, totalWidth = visual.groups * boxWidth + (visual.groups - 1) * gap;
            const left = (300 - totalWidth) / 2, top = 36;
            for (let group = 0; group < visual.groups; group++) {
                const x = left + group * (boxWidth + gap);
                svg.appendChild(svgElement("rect", { x, y: top, width: boxWidth, height: 72, rx: 5, fill: "#edf7fa", stroke: "#315a78", "stroke-width": 2 }));
                for (let item = 0; item < visual.each; item++) {
                    const cx = x + 10 + (item % 3) * 14, cy = top + 14 + Math.floor(item / 3) * 14;
                    svg.appendChild(svgElement("circle", { cx, cy, r: 4, fill: "#56a8b8" }));
                }
                const label = svgElement("text", { x: x + boxWidth / 2, y: top + 92, "text-anchor": "middle", "font-size": 13, fill: "#1d3145" });
                label.textContent = `กลุ่ม ${group + 1}`;
                svg.appendChild(label);
            }
            const removed = svgElement("text", { x: 150, y: 160, "text-anchor": "middle", "font-size": 15, fill: "#a53d4a" });
            removed.textContent = `นำออก ${visual.removed} ลูก`;
            svg.appendChild(removed);
        } else if (visual.type === "clock") {
            const cx = 150, cy = 92, r = 66;
            svg.appendChild(svgElement("circle", { cx, cy, r, fill: "#fff", stroke: "#47617a", "stroke-width": 4 }));
            for (let i = 0; i < 12; i++) {
                const angle = i * Math.PI / 6 - Math.PI / 2;
                const label = svgElement("text", {
                    x: cx + Math.cos(angle) * 50, y: cy + Math.sin(angle) * 50 + 5,
                    "text-anchor": "middle", "font-size": 13, fill: "#1d3145"
                });
                label.textContent = String(i === 0 ? 12 : i);
                svg.appendChild(label);
            }
            const minuteAngle = visual.minute * Math.PI / 30 - Math.PI / 2;
            const hourAngle = ((visual.hour % 12) + visual.minute / 60) * Math.PI / 6 - Math.PI / 2;
            svg.appendChild(svgElement("line", {
                x1: cx, y1: cy, x2: cx + Math.cos(minuteAngle) * 49, y2: cy + Math.sin(minuteAngle) * 49,
                stroke: "#1976d2", "stroke-width": 4, "stroke-linecap": "round"
            }));
            svg.appendChild(svgElement("line", {
                x1: cx, y1: cy, x2: cx + Math.cos(hourAngle) * 31, y2: cy + Math.sin(hourAngle) * 31,
                stroke: "#e85a71", "stroke-width": 6, "stroke-linecap": "round"
            }));
            svg.appendChild(svgElement("circle", { cx, cy, r: 4, fill: "#1d3145" }));
        } else if (visual.type === "barChart") {
            const max = Math.max(...visual.rows.map(row => row.value));
            const left = 38, chartTop = 18, chartHeight = 120, barWidth = 40, gap = 22;
            visual.rows.forEach((row, i) => {
                const x = left + i * (barWidth + gap), height = row.value / max * chartHeight;
                svg.appendChild(svgElement("rect", { x, y: chartTop + chartHeight - height, width: barWidth, height, rx: 3, fill: "#56a8b8" }));
                const number = svgElement("text", { x: x + barWidth / 2, y: chartTop + chartHeight - height - 5, "text-anchor": "middle", "font-size": 12, fill: "#1d3145" });
                number.textContent = String(row.value);
                svg.appendChild(number);
                const label = svgElement("text", { x: x + barWidth / 2, y: chartTop + chartHeight + 19, "text-anchor": "middle", "font-size": 10, fill: "#1d3145" });
                label.textContent = row.name.slice(0, 5);
                svg.appendChild(label);
            });
            svg.appendChild(svgElement("line", { x1: 30, y1: chartTop + chartHeight, x2: 290, y2: chartTop + chartHeight, stroke: "#315a78", "stroke-width": 2 }));
        }
        container.appendChild(svg);
    }

    function renderPrompt(element, prompt) {
        element.replaceChildren();
        prompt.split(/(□)/).forEach(part => {
            if (part === "□") {
                const blank = document.createElement("span");
                blank.className = "answer-blank";
                blank.setAttribute("aria-label", "ช่องว่างสำหรับคำตอบ");
                blank.textContent = part;
                element.appendChild(blank);
            } else {
                element.appendChild(document.createTextNode(part));
            }
        });
    }

    function matchesAnswer(value, expected) {
        const actual = String(value).trim(), answer = String(expected).trim();
        if (/^-?\d+(?:\.\d+)?$/.test(actual) && /^-?\d+(?:\.\d+)?$/.test(answer)) {
            return Number(actual) === Number(answer);
        }
        return actual.toLowerCase().replace(/[\s,]/g, "") === answer.toLowerCase().replace(/[\s,]/g, "");
    }

    function renderQuestion(question, round, score, topic, onAnswered) {
        const prompt = document.getElementById("questionText");
        const explanation = document.getElementById("explanation");
        const answers = document.getElementById("answerArea");
        const result = document.getElementById("resultMessage");
        document.getElementById("topicTitle").textContent = topics[topic].title;
        document.getElementById("progress").textContent = `ข้อ ${round} / ${roundSize} · คะแนน ${score}`;
        renderPrompt(prompt, question.prompt);
        explanation.textContent = "";
        result.textContent = "";
        result.className = "p4-result";
        answers.replaceChildren();
        answers.dataset.answered = "false";
        const visual = document.getElementById("visualArea");
        visual.replaceChildren();
        renderVisual(visual, question.visual);

        const submit = value => {
            if (answers.dataset.answered === "true") return;
            const correct = Array.isArray(question.answerOrder)
                ? value.length === question.answerOrder.length && value.every((item, index) => item === question.answerOrder[index])
                : Array.isArray(question.pairs)
                    ? question.pairs.every((pair, index) => value[index] === pair.right)
                    : matchesAnswer(value, question.answer);
            answers.dataset.answered = "true";
            result.textContent = correct ? "ถูกต้อง เก่งมาก!" : `คำตอบ: ${question.answerOrder ? question.answerOrder.join(" → ") : question.pairs ? question.pairs.map(pair => `${pair.left} = ${pair.right}`).join(" · ") : question.answer}`;
            result.className = `p4-result ${correct ? "is-correct" : "is-incorrect"}`;
            explanation.textContent = question.explanation;
            answers.querySelectorAll("button,input,select").forEach(control => { control.disabled = true; });
            onAnswered(correct);
        };

        if (question.format === "choice") {
            question.choices.forEach(value => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "p4-choice";
                button.textContent = value;
                button.addEventListener("click", () => submit(value));
                answers.appendChild(button);
            });
        } else if (question.format === "input") {
            const form = document.createElement("form");
            form.className = "p4-answer-row";
            const input = document.createElement("input");
            input.type = "text";
            input.inputMode = /^-?\d+(?:\.\d+)?$/.test(question.answer) ? "decimal" : "text";
            input.autocomplete = "off";
            input.setAttribute("aria-label", "คำตอบ");
            input.placeholder = "พิมพ์คำตอบ";
            const button = document.createElement("button");
            button.type = "submit";
            button.className = "p4-submit";
            button.textContent = "ตรวจคำตอบ";
            form.addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
            form.append(input, button);
            answers.appendChild(form);
            input.focus();
        } else if (question.format === "order") {
            const selects = [];
            question.items.forEach((item, index) => {
                const row = document.createElement("label");
                row.className = "p4-sort-row";
                row.appendChild(document.createTextNode(`ลำดับที่ ${index + 1}`));
                const select = document.createElement("select");
                select.setAttribute("aria-label", `ลำดับที่ ${index + 1}`);
                select.add(new Option("เลือกจำนวน", ""));
                question.items.forEach(value => select.add(new Option(value, value)));
                row.appendChild(select);
                answers.appendChild(row);
                selects.push(select);
            });
            const button = document.createElement("button");
            button.type = "button";
            button.className = "p4-submit";
            button.textContent = "ตรวจลำดับ";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        } else if (question.format === "match") {
            const selects = [];
            question.pairs.forEach(pair => {
                const row = document.createElement("label");
                row.className = "p4-match-row";
                const name = document.createElement("span");
                name.textContent = pair.left;
                const select = document.createElement("select");
                select.setAttribute("aria-label", `จับคู่ ${pair.left}`);
                select.add(new Option("เลือกคำตอบ", ""));
                question.rightOptions.forEach(value => select.add(new Option(value, value)));
                row.append(name, select);
                answers.appendChild(row);
                selects.push(select);
            });
            const button = document.createElement("button");
            button.type = "button";
            button.className = "p4-submit";
            button.textContent = "ตรวจการจับคู่";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        }
    }

    function startQuiz() {
        const params = new URLSearchParams(root.location.search);
        const topic = topics[params.get("topic")] ? params.get("topic") : "numbers";
        const questions = createQuestions(topic, roundSize);
        let index = 0, score = 0;
        const startButton = document.getElementById("restartButton");

        function showQuestion() {
            startButton.hidden = true;
            renderQuestion(questions[index], index + 1, score, topic, correct => {
                if (correct) score++;
                if (index + 1 < questions.length) {
                    const next = document.createElement("button");
                    next.type = "button";
                    next.className = "p4-submit p4-next";
                    next.textContent = "ข้อต่อไป";
                    next.addEventListener("click", () => { index++; showQuestion(); });
                    document.getElementById("answerArea").appendChild(next);
                } else {
                    document.getElementById("progress").textContent = `จบชุดฝึก · ได้ ${score} จาก ${roundSize} คะแนน`;
                    startButton.hidden = false;
                }
            });
        }

        startButton.addEventListener("click", () => {
            index = 0;
            score = 0;
            questions.splice(0, questions.length, ...createQuestions(topic, roundSize));
            showQuestion();
        });
        showQuestion();
    }

    if (document.getElementById("questionText")) startQuiz();
})(typeof globalThis !== "undefined" ? globalThis : this);
