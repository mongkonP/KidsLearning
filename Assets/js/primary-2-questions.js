(function (root) {
    "use strict";

    const roundSize = 10;

    const topics = {
        numbers: {
            title: "จำนวนนับและค่าประจำหลักไม่เกิน 1,000",
            description: "นับทีละ 1, 2, 5, 10 และ 100 · หลักร้อย/สิบ/หน่วย · รูปกระจาย · เลขไทย",
            templates: [countByOne, countByTwo, countByFive, countByTen, countByHundred, placeValue, expandedForm, abacusNumber, thaiNumber, numberWords]
        },
        relations: {
            title: "เปรียบเทียบ เรียงลำดับ และแบบรูป",
            description: "เครื่องหมาย < > = · เรียง 4–5 จำนวน · คู่/คี่ · แบบรูปจำนวน",
            templates: [compareNumbers, orderNumbers, evenOdd, numberPattern, numberLine]
        },
        "addition-subtraction": {
            title: "การบวกและการลบไม่เกิน 1,000",
            description: "มี/ไม่มีการทดหรือยืม · เส้นจำนวน · หลายจำนวน · ตัวไม่ทราบค่า",
            templates: [addNoCarry, addCarry, addThreeNumbers, addNumberLine, subtractNoBorrow, subtractBorrow, subtractNumberLine, subtractThreeNumbers, missingOperand, inverseFacts]
        },
        multiplication: {
            title: "การคูณและสูตรคูณ",
            description: "กลุ่มเท่ากัน · ตารางสูตรคูณ 2–12 · คูณหนึ่งหลักกับสองหลัก · สลับที่ · คูณ 0/1",
            templates: [equalGroups, multiplicationFact, multiplyByTens, multiplyTwoDigit, multiplyZeroOne, commutativeMultiplication, multiplicationMatch]
        },
        division: {
            title: "การหารและเศษ",
            description: "แบ่งเท่ากัน · จัดกลุ่ม · หารลงตัว/มีเศษ · เชื่อมโยงคูณกับหาร",
            templates: [shareEqually, divisionFact, divisionWithRemainder, repeatedSubtraction, inverseDivision, divisionMatch, divisionStory]
        },
        mixed: {
            title: "การคำนวณระคน",
            description: "บวก ลบ คูณ หาร · ลำดับการคำนวณ · วงเล็บสองชั้นอย่างง่าย",
            templates: [mixedAddSubtract, mixedMultiplyDivide, mixedOperations, mixedWithParentheses]
        },
        "word-problems": {
            title: "โจทย์ปัญหาและการสร้างโจทย์",
            description: "สถานการณ์หนึ่ง/สองขั้นตอน · เงิน · เวลา · การวัด · เลือกประโยคสัญลักษณ์",
            templates: [twoStepStory, multiplicationStory, divisionStory, missingNumberStory, chooseOperationStory]
        },
        money: {
            title: "เงินไทยและการทอนเงิน",
            description: "เหรียญ/ธนบัตร · แลกเงิน · บาทและสตางค์ · บวก ลบ และโจทย์ปัญหา",
            templates: [coinTotal, moneyChange, decimalMoney, moneyAddition, moneyExchange, coinMatch]
        },
        time: {
            title: "เวลาและปฏิทิน",
            description: "อ่านหน้าปัด/เวลาแบบตัวเลข · ช่วงละ 5 นาที · ระยะเวลา · วัน เดือน ปี",
            templates: [readClock, clockToDigital, elapsedMinutes, timeUnits, calendarMonth, calendarDays, calendarWeekday, dailySchedule]
        },
        length: {
            title: "ความยาวและความสูง",
            description: "ไม้บรรทัด · ไม้เมตร · เซนติเมตร/เมตร · คาดคะเน · เปรียบเทียบ/คำนวณ",
            templates: [rulerMeasure, meterMeasure, estimateLength, convertLength, compareLengths, orderLengths, addLengths, lengthStory]
        },
        weight: {
            title: "น้ำหนักและการชั่ง",
            description: "กิโลกรัม · ขีด · เครื่องชั่ง · คาดคะเน · เปรียบเทียบและแก้โจทย์",
            templates: [weighObject, estimateWeight, convertWeight, compareWeights, addWeights, weightStory]
        },
        capacity: {
            title: "ปริมาตรและความจุ",
            description: "ลิตร · ถ้วย/ช้อนตวง · หน่วยไม่มาตรฐาน · เปรียบเทียบ เรียงลำดับ และคำนวณ",
            templates: [measureCapacity, measureDryCapacity, nonstandardCapacity, compareCapacity, orderCapacity, capacityAddition, capacityStory]
        },
        geometry: {
            title: "เรขาคณิต",
            description: "รูป 2 มิติ/3 มิติ · ด้านและมุม · จุด เส้นตรง รังสี ส่วนของเส้นตรง · มุม",
            templates: [identifyShape, shapeSides, classifySolid, matchObjectSolid, lineTypes, identifyAngle, polygonProperties, closedOpenShape, geoboardShape, geometryInLife]
        },
        patterns: {
            title: "แบบรูปและการสร้างรูป",
            description: "แบบรูปซ้ำ 2–4 รูป · หารูปที่หายไป · แบบรูปจำนวน · สร้างรูปจากเงื่อนไข",
            templates: [shapePatternTwo, shapePatternThree, shapePatternFour, missingShape, numberPattern, makePattern]
        },
        pictographs: {
            title: "แผนภูมิรูปภาพและข้อมูล",
            description: "หนึ่งรูปแทน 1, 2, 5 หรือ 10 หน่วย · อ่าน เปรียบเทียบ รวม และหาผลต่าง",
            templates: [pictographCount, pictographCompare, pictographTotal, pictographDifference, pictographMatch, pictographScale]
        }
    };

    function randomInt(min, max, rng) {
        return min + Math.floor(rng() * (max - min + 1));
    }

    function shuffle(values, rng) {
        const copy = values.slice();
        for (let i = copy.length - 1; i > 0; i--) {
            const j = randomInt(0, i, rng);
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function choiceQuestion(prompt, answer, options, explanation, rng) {
        const correct = String(answer);
        const alternatives = Array.from(new Set(options.map(String))).filter(value => value !== correct);
        const choices = shuffle([correct, ...shuffle(alternatives, rng).slice(0, 3)], rng);
        return { format: "choice", prompt, answer: correct, choices, explanation };
    }

    function numberQuestion(prompt, answer, explanation, min, max) {
        return { format: "input", prompt, answer: String(answer), explanation, min, max };
    }

    function textInputQuestion(prompt, answer, explanation) {
        return { format: "input", prompt, answer: String(answer), explanation };
    }

    function orderingQuestion(prompt, values, ordered, explanation, rng) {
        return {
            format: "order",
            prompt,
            items: shuffle(values.map(String), rng),
            answerOrder: ordered.map(String),
            explanation
        };
    }

    function matchingQuestion(prompt, pairs, explanation, rng) {
        return {
            format: "match",
            prompt,
            pairs: pairs.map(pair => ({ left: String(pair.left), right: String(pair.right) })),
            rightOptions: shuffle(pairs.map(pair => String(pair.right)), rng),
            explanation
        };
    }

    function countByStep(step, rng) {
        const length = randomInt(4, 6, rng);
        const start = randomInt(0, Math.floor((1000 - length * step) / step), rng) * step;
        const gap = randomInt(1, length - 2, rng);
        const sequence = Array.from({ length }, (_, index) => index === gap ? "□" : String(start + index * step));
        const answer = start + gap * step;
        return numberQuestion(
            `เติมจำนวนที่หายไปในแบบรูป เพิ่มทีละ ${step}\n${sequence.join(" , ")}`,
            answer,
            `เพิ่มทีละ ${step}: ${answer - step}, ${answer}, ${answer + step}`,
            0, 1000
        );
    }

    function countByOne(rng) { return countByStep(1, rng); }
    function countByTwo(rng) { return countByStep(2, rng); }
    function countByFive(rng) { return countByStep(5, rng); }
    function countByTen(rng) { return countByStep(10, rng); }
    function countByHundred(rng) { return countByStep(100, rng); }

    function placeValue(rng) {
        const number = randomInt(100, 999, rng);
        const place = ["หลักร้อย", "หลักสิบ", "หลักหน่วย"][randomInt(0, 2, rng)];
        const digit = place === "หลักร้อย" ? Math.floor(number / 100)
            : place === "หลักสิบ" ? Math.floor(number / 10) % 10 : number % 10;
        const answer = place === "หลักร้อย" ? digit * 100 : place === "หลักสิบ" ? digit * 10 : digit;
        return numberQuestion(
            `ในจำนวน ${number} เลขโดดใน${place}มีค่าเท่าใด?`,
            answer,
            `${number} มีเลขโดด ${digit} ใน${place} จึงมีค่า ${answer}`,
            0, 900
        );
    }

    function expandedForm(rng) {
        const number = randomInt(100, 999, rng);
        const hundreds = Math.floor(number / 100) * 100;
        const tens = Math.floor(number / 10) % 10 * 10;
        const ones = number % 10;
        const missing = randomInt(0, 2, rng);
        const parts = [hundreds, tens, ones];
        const answer = parts[missing];
        const shown = parts.map((value, index) => index === missing ? "□" : value);
        return numberQuestion(
            `เติมค่าที่หายในรูปกระจายของ ${number}\n${number} = ${shown.join(" + ")}`,
            answer,
            `${number} = ${hundreds} + ${tens} + ${ones}`,
            0, 900
        );
    }

    function abacusNumber(rng) {
        const hundreds = randomInt(0, 9, rng);
        const tens = randomInt(0, 9, rng);
        const ones = randomInt(0, 9, rng);
        const value = hundreds * 100 + tens * 10 + ones;
        const render = (count, icon) => count ? icon.repeat(count) : "—";
        return numberQuestion(
            `ลูกคิดแสดงจำนวน\nร้อย: ${render(hundreds, "🔴 ")}\nสิบ: ${render(tens, "🟡 ")}\nหน่วย: ${render(ones, "🔵 ")}\nลูกคิดแสดงจำนวนใด?`,
            value,
            `${hundreds} ร้อย ${tens} สิบ ${ones} หน่วย = ${value}`,
            0, 999
        );
    }

    function toThaiDigits(value) {
        return String(value).replace(/[0-9]/g, digit => "๐๑๒๓๔๕๖๗๘๙"[Number(digit)]);
    }

    function thaiNumber(rng) {
        const value = randomInt(0, 1000, rng);
        const answer = toThaiDigits(value);
        const options = [value - 1, value + 1, value + 10, value - 10]
            .filter(number => number >= 0 && number <= 1000)
            .map(toThaiDigits);
        return choiceQuestion(
            `จำนวน ${value} เขียนเป็นเลขไทยข้อใด?`,
            answer,
            options,
            `${value} เขียนเป็นเลขไทยได้ ${answer}`,
            rng
        );
    }

    function numberInThaiWords(value) {
        if (value === 0) return "ศูนย์";
        if (value === 1000) return "หนึ่งพัน";
        let remaining = value, words = "";
        const digitWords = ["", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
        const hundreds = Math.floor(remaining / 100);
        if (hundreds) {
            words += `${digitWords[hundreds]}ร้อย`;
            remaining %= 100;
        }
        const tens = Math.floor(remaining / 10), ones = remaining % 10;
        if (tens === 1) words += "สิบ";
        else if (tens === 2) words += "ยี่สิบ";
        else if (tens > 2) words += `${digitWords[tens]}สิบ`;
        if (ones) words += ones === 1 && value >= 10 ? "เอ็ด" : digitWords[ones];
        return words;
    }

    function numberWords(rng) {
        const value = randomInt(0, 1000, rng);
        const answer = numberInThaiWords(value);
        const options = [value + 1, Math.max(0, value - 1), value === 1000 ? 990 : value + 10]
            .filter(number => number <= 1000)
            .map(numberInThaiWords);
        return choiceQuestion(
            `จำนวน ${value} อ่านเป็นคำภาษาไทยว่าอย่างไร?`,
            answer,
            options,
            `${value} อ่านว่า ${answer}`,
            rng
        );
    }

    function compareNumbers(rng) {
        const left = randomInt(0, 1000, rng);
        const right = rng() < 0.2 ? left : randomInt(0, 1000, rng);
        const answer = left < right ? "<" : left > right ? ">" : "=";
        return choiceQuestion(
            `เติมเครื่องหมายเปรียบเทียบ\n${left} □ ${right}`,
            answer,
            ["<", ">", "="],
            `${left} ${answer} ${right}`,
            rng
        );
    }

    function orderNumbers(rng) {
        const values = [];
        while (values.length < randomInt(4, 5, rng)) {
            const value = randomInt(0, 1000, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ascending = rng() < 0.5;
        const ordered = values.slice().sort((a, b) => ascending ? a - b : b - a);
        return orderingQuestion(
            `เรียงจำนวน ${ascending ? "จากน้อยไปมาก" : "จากมากไปน้อย"}\n${shuffle(values, rng).join(" , ")}`,
            values,
            ordered,
            `ลำดับที่ถูกต้องคือ ${ordered.join(" , ")}`,
            rng
        );
    }

    function evenOdd(rng) {
        const value = randomInt(0, 1000, rng);
        const answer = value % 2 === 0 ? "จำนวนคู่" : "จำนวนคี่";
        return choiceQuestion(
            `${value} เป็นจำนวนคู่หรือจำนวนคี่?`,
            answer,
            ["จำนวนคู่", "จำนวนคี่"],
            value % 2 === 0 ? `${value} หารด้วย 2 ลงตัว จึงเป็นจำนวนคู่` : `${value} หารด้วย 2 เหลือเศษ 1 จึงเป็นจำนวนคี่`,
            rng
        );
    }

    function numberPattern(rng) {
        const step = [2, 5, 10, 100][randomInt(0, 3, rng)];
        const direction = rng() < 0.5 ? 1 : -1;
        const base = randomInt(0, Math.floor(1000 / step) - 5, rng) * step;
        const start = direction > 0 ? base : base + step * 5;
        const sequence = Array.from({ length: 5 }, (_, index) => start + direction * step * index);
        const missing = randomInt(1, 3, rng);
        const shown = sequence.map((value, index) => index === missing ? "□" : value);
        return numberQuestion(
            `เติมจำนวนที่หายในแบบรูป ${direction > 0 ? "เพิ่ม" : "ลด"}ทีละ ${step}\n${shown.join(" , ")}`,
            sequence[missing],
            `ทำตามกฎ ${direction > 0 ? "เพิ่ม" : "ลด"}ทีละ ${step}`,
            0, 1000
        );
    }

    function numberLine(rng) {
        const jump = randomInt(1, 5, rng) * 10;
        const jumps = randomInt(1, 5, rng);
        const start = randomInt(10, 50, rng) * 10;
        const answer = start + jump * jumps;
        return numberQuestion(
            `บนเส้นจำนวน เริ่มที่ ${start} แล้วกระโดดไปทางขวาครั้งละ ${jump} จำนวน ${jumps} ครั้ง\nไปถึงจำนวนใด?`,
            answer,
            `${start} + ${jump} × ${jumps} = ${answer}`,
            0, 1000
        );
    }

    function addNoCarry(rng) {
        const h1 = randomInt(1, 7, rng), t1 = randomInt(0, 9, rng), o1 = randomInt(0, 9, rng);
        const h2 = randomInt(0, 9 - h1, rng), t2 = randomInt(0, 9 - t1, rng), o2 = randomInt(0, 9 - o1, rng);
        const a = h1 * 100 + t1 * 10 + o1, b = h2 * 100 + t2 * 10 + o2;
        return numberQuestion(
            `หาผลบวกโดยไม่ทด\n  ${a}\n+ ${b}\n────`,
            a + b,
            `${a} + ${b} = ${a + b}`,
            0, 999
        );
    }

    function addCarry(rng) {
        const a = randomInt(100, 899, rng);
        const ones = a % 10;
        const addOnes = randomInt(10 - ones, 9, rng);
        const addTens = randomInt(0, Math.min(9, Math.floor((999 - a - addOnes) / 10)), rng);
        const b = addTens * 10 + addOnes;
        return numberQuestion(
            `หาผลบวกโดยมีการทด\n${a} + ${b} = □`,
            a + b,
            `หลักหน่วย ${ones} + ${addOnes} ได้ ${ones + addOnes} จึงทด 1 สิบ; ${a} + ${b} = ${a + b}`,
            0, 999
        );
    }

    function addThreeNumbers(rng) {
        const a = randomInt(100, 400, rng), b = randomInt(100, 400, rng), c = randomInt(0, 1000 - a - b, rng);
        return numberQuestion(
            `หาผลบวกของจำนวนสามจำนวน\n${a} + ${b} + ${c} = □`,
            a + b + c,
            `${a} + ${b} + ${c} = ${a + b + c}`,
            0, 1000
        );
    }

    function addNumberLine(rng) {
        const start = randomInt(10, 60, rng);
        const firstJump = randomInt(1, 3, rng) * 10;
        const secondJump = randomInt(1, 9, rng);
        const answer = start + firstJump + secondJump;
        return numberQuestion(
            `เส้นจำนวนเริ่มที่ ${start} กระโดดไปข้างหน้า ${firstJump} แล้วอีก ${secondJump}\nไปถึงจำนวนใด?`,
            answer,
            `${start} + ${firstJump} + ${secondJump} = ${answer}`,
            0, 999
        );
    }

    function subtractNoBorrow(rng) {
        const h1 = randomInt(1, 9, rng), t1 = randomInt(0, 9, rng), o1 = randomInt(0, 9, rng);
        const h2 = randomInt(0, h1, rng), t2 = randomInt(0, t1, rng), o2 = randomInt(0, o1, rng);
        const a = h1 * 100 + t1 * 10 + o1, b = h2 * 100 + t2 * 10 + o2;
        return numberQuestion(
            `หาผลลบโดยไม่ยืม\n${a} - ${b} = □`,
            a - b,
            `${a} - ${b} = ${a - b}`,
            0, 999
        );
    }

    function subtractBorrow(rng) {
        const hundreds = randomInt(2, 9, rng), tens = randomInt(0, 9, rng), ones = randomInt(0, 8, rng);
        const a = hundreds * 100 + tens * 10 + ones;
        const bHundreds = randomInt(0, hundreds - 1, rng);
        const bTens = randomInt(0, tens, rng);
        const bOnes = randomInt(ones + 1, 9, rng);
        const b = bHundreds * 100 + bTens * 10 + bOnes;
        return numberQuestion(
            `หาผลลบโดยมีการยืม\n${a} - ${b} = □`,
            a - b,
            `ยืม 1 สิบมาเป็น 10 หน่วย แล้วลบตามหลัก; ${a} - ${b} = ${a - b}`,
            0, 999
        );
    }

    function subtractNumberLine(rng) {
        const start = randomInt(20, 100, rng), amount = randomInt(1, start, rng);
        return numberQuestion(
            `เริ่มที่ ${start} บนเส้นจำนวน แล้วกระโดดย้อนกลับ ${amount} หน่วย\nไปถึงจำนวนใด?`,
            start - amount,
            `${start} - ${amount} = ${start - amount}`,
            0, 100
        );
    }

    function subtractThreeNumbers(rng) {
        const a = randomInt(200, 999, rng), b = randomInt(20, Math.min(400, a - 1), rng), c = randomInt(0, a - b, rng);
        return numberQuestion(
            `หาผลลบต่อเนื่อง\n${a} - ${b} - ${c} = □`,
            a - b - c,
            `${a} - ${b} = ${a - b} และ ${a - b} - ${c} = ${a - b - c}`,
            0, 999
        );
    }

    function missingOperand(rng) {
        const total = randomInt(100, 999, rng);
        const known = randomInt(0, total, rng);
        const isAddition = rng() < 0.5;
        if (isAddition) {
            return numberQuestion(
                `เติมจำนวนที่หายไป\n${known} + □ = ${total}`,
                total - known,
                `${total} - ${known} = ${total - known}`,
                0, 999
            );
        }
        const minuend = randomInt(total, 999, rng);
        return numberQuestion(
            `เติมจำนวนที่หายไป\n${minuend} - □ = ${total}`,
            minuend - total,
            `${minuend} - ${minuend - total} = ${total}`,
            0, 999
        );
    }

    function inverseFacts(rng) {
        const a = randomInt(10, 300, rng);
        let b = randomInt(1, 999 - a, rng);
        while (a === b) b = randomInt(1, 999 - a, rng);
        const sum = a + b;
        return matchingQuestion(
            `จับคู่ประโยคบวกกับประโยคลบที่เป็นครอบครัวเดียวกัน\n${a} + ${b} = ${sum}`,
            [
                { left: `${sum} - ${a}`, right: String(b) },
                { left: `${sum} - ${b}`, right: String(a) }
            ],
            `การลบย้อนกลับจากการบวก: ${sum} - ${a} = ${b} และ ${sum} - ${b} = ${a}`,
            rng
        );
    }

    function equalGroups(rng) {
        const groups = randomInt(2, 8, rng), each = randomInt(2, 9, rng), icon = ["🍎", "⭐", "🔵", "🧁"][randomInt(0, 3, rng)];
        const drawing = Array.from({ length: groups }, () => `[${(icon + " ").repeat(each).trim()}]`).join(" ");
        return numberQuestion(
            `${groups} กลุ่ม กลุ่มละ ${each} ชิ้น\n${drawing}\nมีทั้งหมดกี่ชิ้น?`,
            groups * each,
            `${groups} กลุ่ม กลุ่มละ ${each}: ${groups} × ${each} = ${groups * each}`,
            0, 100
        );
    }

    function multiplicationFact(rng) {
        const a = randomInt(2, 12, rng), b = randomInt(2, 12, rng);
        return choiceQuestion(
            `คำนวณ ${a} × ${b}`,
            a * b,
            [a * b + 1, a * b - 1, a + b, a * (b + 1)],
            `${a} × ${b} = ${a * b}`,
            rng
        );
    }

    function multiplyByTens(rng) {
        const a = randomInt(2, 9, rng), tens = randomInt(1, 9, rng) * 10;
        return numberQuestion(
            `${a} × ${tens} = □`,
            a * tens,
            `${a} × ${tens} = ${a * tens}`,
            0, 900
        );
    }

    function multiplyTwoDigit(rng) {
        const a = randomInt(2, 9, rng), b = randomInt(10, 99, rng);
        return numberQuestion(
            `คูณจำนวนหนึ่งหลักกับจำนวนสองหลัก\n${a} × ${b} = □`,
            a * b,
            `${a} × ${b} = ${a * b}`,
            0, 999
        );
    }

    function multiplyZeroOne(rng) {
        const factor = randomInt(2, 12, rng), isZero = rng() < 0.5;
        const a = isZero ? 0 : 1;
        return choiceQuestion(
            `${a} × ${factor} = ?`,
            a * factor,
            [0, factor, factor + 1, 1],
            isZero ? `จำนวนใดคูณ 0 ได้ 0` : `จำนวนใดคูณ 1 ได้จำนวนนั้น`,
            rng
        );
    }

    function commutativeMultiplication(rng) {
        const a = randomInt(2, 9, rng), b = randomInt(2, 9, rng);
        return numberQuestion(
            `${a} × ${b} = ${b} × □`,
            a,
            `สลับที่ตัวคูณได้: ${a} × ${b} = ${b} × ${a}`,
            0, 12
        );
    }

    function multiplicationMatch(rng) {
        const a = randomInt(2, 6, rng), b = randomInt(2, 6, rng);
        let c = randomInt(2, 6, rng), d = randomInt(2, 6, rng);
        while (a * b === c * d) {
            c = randomInt(2, 6, rng);
            d = randomInt(2, 6, rng);
        }
        return matchingQuestion(
            "จับคู่ประโยคคูณกับผลคูณ",
            [
                { left: `${a} × ${b}`, right: String(a * b) },
                { left: `${c} × ${d}`, right: String(c * d) }
            ],
            "คูณจำนวนกลุ่มด้วยจำนวนในแต่ละกลุ่ม",
            rng
        );
    }

    function shareEqually(rng) {
        const groups = randomInt(2, 6, rng), each = randomInt(2, 8, rng), icons = "🍪 ".repeat(groups * each).trim();
        return numberQuestion(
            `แบ่งขนม ${groups * each} ชิ้น ให้เด็ก ${groups} คนเท่ากัน\n${icons}\nแต่ละคนได้กี่ชิ้น?`,
            each,
            `${groups * each} ÷ ${groups} = ${each}`,
            0, 20
        );
    }

    function divisionFact(rng) {
        const divisor = randomInt(2, 12, rng), quotient = randomInt(2, 12, rng), dividend = divisor * quotient;
        return choiceQuestion(
            `${dividend} ÷ ${divisor} = ?`,
            quotient,
            [quotient + 1, quotient - 1, divisor, divisor + quotient],
            `${divisor} × ${quotient} = ${dividend} ดังนั้น ${dividend} ÷ ${divisor} = ${quotient}`,
            rng
        );
    }

    function divisionWithRemainder(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(2, 20, rng);
        let remainder = randomInt(1, divisor - 1, rng);
        while (remainder === quotient) remainder = randomInt(1, divisor - 1, rng);
        const dividend = divisor * quotient + remainder;
        return matchingQuestion(
            `หาร ${dividend} ÷ ${divisor} แล้วจับคู่ผลหารกับเศษ`,
            [
                { left: "ผลหาร", right: String(quotient) },
                { left: "เศษ", right: String(remainder) }
            ],
            `${dividend} = ${divisor} × ${quotient} + ${remainder}`,
            rng
        );
    }

    function repeatedSubtraction(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(2, 10, rng), dividend = divisor * quotient;
        const display = Array.from({ length: quotient }, (_, i) => dividend - (i + 1) * divisor).join(" → ");
        return numberQuestion(
            `ลบ ${divisor} ซ้ำ ๆ จาก ${dividend} จนถึง 0\n${display}\nลบทั้งหมดกี่ครั้ง?`,
            quotient,
            `${dividend} ÷ ${divisor} = ${quotient}`,
            0, 20
        );
    }

    function inverseDivision(rng) {
        const a = randomInt(2, 12, rng);
        let b = randomInt(2, 12, rng);
        while (a === b) b = randomInt(2, 12, rng);
        return matchingQuestion(
            `จับคู่ข้อเท็จจริงการคูณและการหารจาก ${a} × ${b} = ${a * b}`,
            [
                { left: `${a * b} ÷ ${a}`, right: String(b) },
                { left: `${a * b} ÷ ${b}`, right: String(a) }
            ],
            `การหารย้อนกลับจากการคูณ`,
            rng
        );
    }

    function divisionMatch(rng) {
        const divisorA = randomInt(2, 9, rng);
        let divisorB = randomInt(2, 9, rng);
        while (divisorB === divisorA) divisorB = randomInt(2, 9, rng);
        const quotientA = randomInt(2, 12, rng);
        let quotientB = randomInt(2, 12, rng);
        while (quotientB === quotientA) quotientB = randomInt(2, 12, rng);
        return matchingQuestion(
            "จับคู่ประโยคหารกับผลหาร",
            [
                { left: `${divisorA * quotientA} ÷ ${divisorA}`, right: String(quotientA) },
                { left: `${divisorB * quotientB} ÷ ${divisorB}`, right: String(quotientB) }
            ],
            "ใช้ความสัมพันธ์ระหว่างการคูณและการหาร",
            rng
        );
    }

    function divisionStory(rng) {
        const children = randomInt(2, 9, rng), each = randomInt(2, 12, rng), total = children * each;
        return numberQuestion(
            `มีดินสอ ${total} แท่ง แบ่งให้เด็ก ${children} คนเท่า ๆ กัน\nเด็กแต่ละคนได้กี่แท่ง?`,
            each,
            `${total} ÷ ${children} = ${each}`,
            0, 100
        );
    }

    function mixedAddSubtract(rng) {
        const a = randomInt(100, 700, rng), b = randomInt(20, 999 - a, rng), c = randomInt(1, Math.min(200, a + b), rng);
        return numberQuestion(
            `คำนวณจากซ้ายไปขวา\n${a} + ${b} - ${c} = □`,
            a + b - c,
            `${a} + ${b} = ${a + b}; ${a + b} - ${c} = ${a + b - c}`,
            0, 999
        );
    }

    function mixedMultiplyDivide(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(2, 12, rng), product = divisor * quotient;
        const add = randomInt(1, 50, rng);
        return numberQuestion(
            `คำนวณตามลำดับ\n${product} ÷ ${divisor} + ${add} = □`,
            quotient + add,
            `${product} ÷ ${divisor} = ${quotient}; ${quotient} + ${add} = ${quotient + add}`,
            0, 100
        );
    }

    function mixedOperations(rng) {
        const a = randomInt(2, 9, rng), b = randomInt(2, 9, rng), c = randomInt(1, 30, rng);
        const product = a * b;
        return choiceQuestion(
            `หาคำตอบโดยคูณก่อนบวก\n${a} × ${b} + ${c} = ?`,
            product + c,
            [product + c + 1, a * (b + c), a + b + c],
            `${a} × ${b} = ${product}; ${product} + ${c} = ${product + c}`,
            rng
        );
    }

    function mixedWithParentheses(rng) {
        const a = randomInt(2, 9, rng), b = randomInt(2, 9, rng), c = randomInt(2, 6, rng);
        const inside = a + b;
        return numberQuestion(
            `คำนวณในวงเล็บก่อน\n(${a} + ${b}) × ${c} = □`,
            inside * c,
            `${a} + ${b} = ${inside}; ${inside} × ${c} = ${inside * c}`,
            0, 200
        );
    }

    const coinValues = [
        { name: "เหรียญ 25 สตางค์", satang: 25, icon: "🪙" },
        { name: "เหรียญ 50 สตางค์", satang: 50, icon: "🪙" },
        { name: "เหรียญ 1 บาท", satang: 100, icon: "🟡" },
        { name: "เหรียญ 2 บาท", satang: 200, icon: "🟡" },
        { name: "เหรียญ 5 บาท", satang: 500, icon: "🟡" },
        { name: "เหรียญ 10 บาท", satang: 1000, icon: "🟡" }
    ];

    function bahtText(satang) {
        const baht = Math.floor(satang / 100), fraction = String(satang % 100).padStart(2, "0");
        return `${baht}.${fraction} บาท`;
    }

    function coinTotal(rng) {
        const coins = Array.from({ length: randomInt(3, 8, rng) }, () => coinValues[randomInt(0, coinValues.length - 1, rng)]);
        const total = coins.reduce((sum, coin) => sum + coin.satang, 0);
        return textInputQuestion(
            `มีเงินเป็นเหรียญดังนี้\n${coins.map(coin => `${coin.icon} ${coin.name}`).join(" · ")}\nรวมเป็นเงินกี่บาท? (ตอบทศนิยม 2 ตำแหน่ง)`,
            (total / 100).toFixed(2),
            `รวมเหรียญได้ ${bahtText(total)}`
        );
    }

    function moneyChange(rng) {
        const price = randomInt(10, 990, rng);
        const tender = [100, 500, 1000].find(value => value > price);
        const change = tender - price;
        return numberQuestion(
            `ซื้อของราคา ${price} บาท จ่ายธนบัตร ${tender} บาท\nควรได้รับเงินทอนกี่บาท?`,
            change,
            `${tender} - ${price} = ${change} บาท`,
            0, 1000
        );
    }

    function decimalMoney(rng) {
        const baht = randomInt(1, 99, rng), satang = [25, 50, 75][randomInt(0, 2, rng)];
        const answer = `${baht}.${String(satang).padStart(2, "0")}`;
        const options = [`${baht}.${String((satang + 25) % 100).padStart(2, "0")}`, `${baht + 1}.${String(satang).padStart(2, "0")}`, `${baht - 1}.${String(satang).padStart(2, "0")}`];
        return choiceQuestion(
            `เขียน ${baht} บาท ${satang} สตางค์ ด้วยจุดทศนิยมอย่างไร?`,
            answer,
            options,
            `${baht} บาท ${satang} สตางค์ = ${answer} บาท`,
            rng
        );
    }

    function moneyAddition(rng) {
        const a = randomInt(10, 90, rng) * 100, b = randomInt(10, 90, rng) * 100;
        return numberQuestion(
            `สมุดราคา ${a / 100} บาท ดินสอราคา ${b / 100} บาท\nซื้อทั้งสองอย่างต้องจ่ายกี่บาท?`,
            (a + b) / 100,
            `${a / 100} + ${b / 100} = ${(a + b) / 100} บาท`,
            0, 1000
        );
    }

    function moneyExchange(rng) {
        return matchingQuestion(
            `แลกธนบัตร 20 บาทเป็นเหรียญ 5 บาท`,
            [
                { left: "จำนวนเหรียญ 5 บาท", right: String(20 / 5) },
                { left: "มูลค่าเงินทั้งหมด (บาท)", right: "20" }
            ],
            "มูลค่ารวมก่อนและหลังแลกเงินเท่ากัน",
            rng
        );
    }

    function coinMatch(rng) {
        const banknotes = [
            { name: "ธนบัตร 20 บาท", satang: 2000 },
            { name: "ธนบัตร 50 บาท", satang: 5000 },
            { name: "ธนบัตร 100 บาท", satang: 10000 },
            { name: "ธนบัตร 500 บาท", satang: 50000 },
            { name: "ธนบัตร 1,000 บาท", satang: 100000 }
        ];
        const selected = shuffle(coinValues.concat(banknotes), rng).slice(0, 3);
        return matchingQuestion(
            "จับคู่เหรียญหรือธนบัตรกับมูลค่าเป็นสตางค์",
            selected.map(coin => ({ left: coin.name, right: String(coin.satang) })),
            "1 บาทมีค่า 100 สตางค์",
            rng
        );
    }

    function clockVisual(hour, minute) {
        return { type: "clock", hour, minute };
    }

    function readClock(rng) {
        const hour = randomInt(1, 12, rng), minute = randomInt(0, 11, rng) * 5;
        const answer = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        return {
            ...choiceQuestion("อ่านเวลาจากหน้าปัดนาฬิกา", answer, [
                `${String(hour === 12 ? 1 : hour + 1).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
                `${String(hour).padStart(2, "0")}:${String((minute + 5) % 60).padStart(2, "0")}`,
                `${String(hour).padStart(2, "0")}:${String((minute + 10) % 60).padStart(2, "0")}`
            ], `เข็มสั้นชี้ชั่วโมง ${hour} และเข็มยาวชี้นาที ${minute}`, rng),
            visual: clockVisual(hour, minute)
        };
    }

    function clockToDigital(rng) {
        const hour = randomInt(1, 12, rng), minute = randomInt(0, 11, rng) * 5;
        const answer = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        return {
            ...textInputQuestion("เขียนเวลาเป็นตัวเลขจากหน้าปัดนาฬิกา", answer, `เข็มสั้นชี้ ${hour} นาฬิกา เข็มยาวชี้ ${minute} นาที`),
            visual: clockVisual(hour, minute)
        };
    }

    function elapsedMinutes(rng) {
        const hours = randomInt(1, 3, rng), minutes = randomInt(0, 11, rng) * 5;
        const total = hours * 60 + minutes;
        return numberQuestion(
            `กิจกรรมใช้เวลา ${hours} ชั่วโมง ${minutes} นาที\nรวมเป็นกี่นาที?`,
            total,
            `${hours} × 60 + ${minutes} = ${total} นาที`,
            0, 240
        );
    }

    function timeUnits(rng) {
        const hours = randomInt(1, 23, rng), days = randomInt(1, 5, rng);
        const askDay = rng() < 0.5;
        return matchingQuestion(
            "จับคู่หน่วยเวลากับจำนวนนาทีหรือชั่วโมง",
            askDay
                ? [{ left: `${days} วัน`, right: String(days * 24) }, { left: "1 ชั่วโมง", right: "60" }]
                : [{ left: `${hours} ชั่วโมง`, right: String(hours * 60) }, { left: "1 วัน", right: "24" }],
            "1 ชั่วโมง = 60 นาที และ 1 วัน = 24 ชั่วโมง",
            rng
        );
    }

    const months = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];

    function calendarMonth(rng) {
        const index = randomInt(0, 11, rng);
        return choiceQuestion(
            `เดือนใดอยู่ถัดจาก${months[index]}?`,
            months[(index + 1) % 12],
            months.filter((_, i) => i !== (index + 1) % 12),
            `${months[(index + 1) % 12]} อยู่ถัดจาก${months[index]}`,
            rng
        );
    }

    function daysInMonth(month, year) {
        return new Date(year, month + 1, 0).getDate();
    }

    function calendarDays(rng) {
        const month = randomInt(0, 11, rng), year = randomInt(2024, 2028, rng);
        const days = daysInMonth(month, year);
        return choiceQuestion(
            `ปฏิทินเดือน${months[month]} พ.ศ. ${year + 543} มีทั้งหมดกี่วัน?`,
            days,
            [28, 29, 30, 31].filter(value => value !== days),
            `${months[month]} ปี ${year + 543} มี ${days} วัน`,
            rng
        );
    }

    function calendarWeekday(rng) {
        const weekdays = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
        const year = randomInt(2024, 2028, rng), month = randomInt(0, 11, rng), day = randomInt(1, daysInMonth(month, year), rng);
        const weekday = new Date(year, month, day).getDay();
        return choiceQuestion(
            `วันที่ ${day} ${months[month]} พ.ศ. ${year + 543} ตรงกับวันอะไร?`,
            `วัน${weekdays[weekday]}`,
            weekdays.filter((_, i) => i !== weekday).map(value => `วัน${value}`),
            `ปฏิทินระบุวันที่ ${day} เป็นวัน${weekdays[weekday]}`,
            rng
        );
    }

    function dailySchedule(rng) {
        const start = randomInt(7, 10, rng) * 60 + randomInt(0, 11, rng) * 5;
        const duration = randomInt(1, 3, rng) * 60 + randomInt(0, 11, rng) * 5;
        const end = start + duration;
        const format = total => `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
        return numberQuestion(
            `เริ่มกิจกรรมเวลา ${format(start)} ใช้เวลา ${Math.floor(duration / 60)} ชั่วโมง ${duration % 60} นาที\nกิจกรรมเสร็จเวลาใด? (ตอบเป็นชั่วโมงแบบ 24 ชั่วโมง เช่น 14.30)`,
            `${Math.floor(end / 60)}.${String(end % 60).padStart(2, "0")}`,
            `${format(start)} + ${Math.floor(duration / 60)} ชั่วโมง ${duration % 60} นาที = ${format(end)}`,
            0, 2400
        );
    }

    function rulerMeasure(rng) {
        const length = randomInt(2, 20, rng);
        const ticks = Array.from({ length: length + 1 }, (_, i) => i % 5 === 0 ? `|${i}` : "|").join(" ");
        return {
            ...numberQuestion(`วัตถุเริ่มที่ขีด 0 และปลายอยู่ที่ ${length} เซนติเมตร\n${ticks}\nวัตถุยาวกี่เซนติเมตร?`, length, `อ่านจาก 0 ถึง ${length} ได้ ${length} เซนติเมตร`, 0, 100),
            visual: { type: "ruler", value: length }
        };
    }

    function meterMeasure(rng) {
        const meters = randomInt(1, 9, rng), centimeters = randomInt(0, 9, rng) * 10;
        return numberQuestion(
            `เชือกยาว ${meters} เมตร ${centimeters} เซนติเมตร\nเชือกยาวทั้งหมดกี่เซนติเมตร?`,
            meters * 100 + centimeters,
            `${meters} × 100 + ${centimeters} = ${meters * 100 + centimeters} เซนติเมตร`,
            0, 999
        );
    }

    function estimateLength(rng) {
        const objects = [
            { name: "ยางลบ", length: 5, unit: "เซนติเมตร" },
            { name: "ดินสอ", length: 18, unit: "เซนติเมตร" },
            { name: "ประตูห้อง", length: 2, unit: "เมตร" },
            { name: "สนามฟุตบอล", length: 100, unit: "เมตร" }
        ];
        const object = objects[randomInt(0, objects.length - 1, rng)];
        return choiceQuestion(
            `${object.name}น่าจะยาวประมาณเท่าใด?`,
            `${object.length} ${object.unit}`,
            object.unit === "เมตร" ? [`${object.length} เซนติเมตร`, `${object.length * 10} เมตร`, `${object.length / 10} เมตร`] : [`${object.length * 10} ${object.unit}`, `${object.length + 10} ${object.unit}`, `${object.length - 1} ${object.unit}`],
            `ใช้ค่าประมาณ ${object.length} ${object.unit} ให้สมเหตุสมผลกับ${object.name}`,
            rng
        );
    }

    function convertLength(rng) {
        const meters = randomInt(1, 9, rng), centimeters = randomInt(1, 9, rng) * 10;
        const askMeters = rng() < 0.5;
        const answer = askMeters ? meters * 100 + centimeters : Math.floor((meters * 100 + centimeters) / 100);
        return numberQuestion(
            askMeters
                ? `${meters} เมตร ${centimeters} เซนติเมตร เท่ากับกี่เซนติเมตร?`
                : `${meters * 100 + centimeters} เซนติเมตร มีทั้งหมดกี่เมตรเต็ม?`,
            answer,
            askMeters ? `${meters} เมตร = ${meters * 100} เซนติเมตร แล้วบวก ${centimeters} ได้ ${answer}` : `100 เซนติเมตร = 1 เมตร จึงมี ${answer} เมตรเต็ม`,
            0, 999
        );
    }

    function compareLengths(rng) {
        const a = randomInt(1, 9, rng) * 100 + randomInt(0, 99, rng);
        let b = randomInt(1, 9, rng) * 100 + randomInt(0, 99, rng);
        while (b === a) b = randomInt(1, 9, rng) * 100 + randomInt(0, 99, rng);
        const bigger = a > b ? "ริบบิ้น A" : "ริบบิ้น B";
        return choiceQuestion(
            `ริบบิ้น A ยาว ${a} เซนติเมตร ริบบิ้น B ยาว ${b} เซนติเมตร\nริบบิ้นใดยาวกว่า?`,
            bigger,
            ["ริบบิ้น A", "ริบบิ้น B"],
            `${Math.max(a, b)} เซนติเมตรยาวกว่า ${Math.min(a, b)} เซนติเมตร`,
            rng
        );
    }

    function orderLengths(rng) {
        const values = [];
        while (values.length < 4) {
            const value = randomInt(10, 900, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ordered = values.slice().sort((a, b) => a - b);
        return orderingQuestion(
            `เรียงความยาวจากสั้นไปยาว (หน่วยเซนติเมตร)\n${values.join(" , ")}`,
            values,
            ordered,
            `เรียงจากสั้นไปยาว: ${ordered.join(" , ")}`,
            rng
        );
    }

    function addLengths(rng) {
        const a = randomInt(10, 500, rng), b = randomInt(10, 999 - a, rng);
        return numberQuestion(
            `ริบบิ้นยาว ${a} เซนติเมตร ต่อกับอีกเส้นยาว ${b} เซนติเมตร\nยาวรวมกี่เซนติเมตร?`,
            a + b,
            `${a} + ${b} = ${a + b} เซนติเมตร`,
            0, 999
        );
    }

    function lengthStory(rng) {
        const start = randomInt(100, 900, rng), cut = randomInt(10, start - 1, rng);
        return numberQuestion(
            `เชือกยาว ${start} เซนติเมตร ตัดไป ${cut} เซนติเมตร\nเหลือเชือกยาวกี่เซนติเมตร?`,
            start - cut,
            `${start} - ${cut} = ${start - cut} เซนติเมตร`,
            0, 999
        );
    }

    function weighObject(rng) {
        const kg = randomInt(1, 20, rng), khit = randomInt(0, 9, rng);
        return numberQuestion(
            `ถุงข้าวหนัก ${kg} กิโลกรัม ${khit} ขีด\nหนักทั้งหมดกี่ขีด?`,
            kg * 10 + khit,
            `1 กิโลกรัม = 10 ขีด; ${kg} × 10 + ${khit} = ${kg * 10 + khit} ขีด`,
            0, 209
        );
    }

    function estimateWeight(rng) {
        const objects = [
            { name: "ส้มหนึ่งผล", amount: "ประมาณ 2 ขีด" },
            { name: "กระเป๋านักเรียน", amount: "ประมาณ 3 กิโลกรัม" },
            { name: "ถุงข้าวสาร", amount: "ประมาณ 5 กิโลกรัม" },
            { name: "แตงโมลูกใหญ่", amount: "ประมาณ 4 กิโลกรัม" }
        ];
        const target = objects[randomInt(0, objects.length - 1, rng)];
        return choiceQuestion(
            `${target.name}ควรมีน้ำหนักใกล้เคียงข้อใด?`,
            target.amount,
            objects.filter(object => object !== target).map(object => object.amount),
            `ค่าประมาณ ${target.amount} เหมาะกับ${target.name}`,
            rng
        );
    }

    function convertWeight(rng) {
        const value = randomInt(2, 20, rng), inKg = rng() < 0.5;
        return numberQuestion(
            inKg ? `${value * 10} ขีด เท่ากับกี่กิโลกรัม?` : `${value} กิโลกรัม เท่ากับกี่ขีด?`,
            inKg ? value : value * 10,
            "1 กิโลกรัม = 10 ขีด",
            0, 200
        );
    }

    function compareWeights(rng) {
        const a = randomInt(1, 99, rng), b = randomInt(1, 99, rng);
        return choiceQuestion(
            `ถุง A หนัก ${a} ขีด ถุง B หนัก ${b} ขีด\nถุงใดหนักกว่า?`,
            a > b ? "ถุง A" : b > a ? "ถุง B" : "หนักเท่ากัน",
            ["ถุง A", "ถุง B", "หนักเท่ากัน"],
            a === b ? "ทั้งสองถุงหนักเท่ากัน" : `ถุงที่หนักกว่ามี ${Math.max(a, b)} ขีด`,
            rng
        );
    }

    function addWeights(rng) {
        const a = randomInt(1, 9, rng), b = randomInt(1, 9, rng);
        return numberQuestion(
            `ฟักทองหนัก ${a} กิโลกรัม อีกลูกหนัก ${b} กิโลกรัม\nหนักรวมกี่กิโลกรัม?`,
            a + b,
            `${a} + ${b} = ${a + b} กิโลกรัม`,
            0, 20
        );
    }

    function weightStory(rng) {
        const a = randomInt(2, 20, rng), b = randomInt(1, a - 1, rng);
        return numberQuestion(
            `ตะกร้าผลไม้หนัก ${a} กิโลกรัม นำผลไม้ออก ${b} กิโลกรัม\nเหลือหนักกี่กิโลกรัม?`,
            a - b,
            `${a} - ${b} = ${a - b} กิโลกรัม`,
            0, 20
        );
    }

    function measureCapacity(rng) {
        const liters = randomInt(1, 10, rng);
        return numberQuestion(
            `เหยือกมีน้ำ ${"🥛 ".repeat(liters)}\nหนึ่งแก้วแทน 1 ลิตร มีน้ำกี่ลิตร?`,
            liters,
            `นับ ${liters} หน่วยลิตร`,
            0, 20
        );
    }

    function measureDryCapacity(rng) {
        const liters = randomInt(1, 8, rng), item = rng() < 0.5 ? "ข้าวสาร" : "ถั่วเขียว";
        return numberQuestion(
            `ตวง${item}ได้ ${"🥣 ".repeat(liters)}\nถ้วยตวงหนึ่งแทน 1 ลิตร มี${item}กี่ลิตร?`,
            liters,
            `นับถ้วยตวงได้ ${liters} ลิตร`,
            0, 10
        );
    }

    function nonstandardCapacity(rng) {
        const cups = randomInt(2, 12, rng), container = rng() < 0.5 ? "ถ้วย" : "ช้อนตวง";
        return numberQuestion(
            `น้ำเต็มขวดพอดีกับ ${cups} ${container}ตวง\nขวดนี้จุได้กี่${container}?`,
            cups,
            `ใช้หน่วย${container}ขนาดเดียวกันนับได้ ${cups} ครั้ง`,
            0, 20
        );
    }

    function compareCapacity(rng) {
        const a = randomInt(1, 9, rng), b = randomInt(1, 9, rng);
        return choiceQuestion(
            `เหยือก A มีน้ำ ${a} ลิตร เหยือก B มีน้ำ ${b} ลิตร\nเหยือกใดมีน้ำมากกว่า?`,
            a > b ? "เหยือก A" : b > a ? "เหยือก B" : "มีน้ำเท่ากัน",
            ["เหยือก A", "เหยือก B", "มีน้ำเท่ากัน"],
            a === b ? "มีน้ำเท่ากัน" : `เหยือกที่มีน้ำมากกว่ามี ${Math.max(a, b)} ลิตร`,
            rng
        );
    }

    function orderCapacity(rng) {
        const values = [];
        while (values.length < 4) {
            const value = randomInt(1, 20, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ordered = values.slice().sort((a, b) => a - b);
        return orderingQuestion(
            `เรียงความจุจากน้อยไปมาก (ลิตร)\n${values.join(" , ")}`,
            values,
            ordered,
            `เรียงจากน้อยไปมาก: ${ordered.join(" , ")} ลิตร`,
            rng
        );
    }

    function capacityAddition(rng) {
        const a = randomInt(1, 20, rng), b = randomInt(1, 20, rng);
        return numberQuestion(
            `ถังหนึ่งมีน้ำ ${a} ลิตร เติมอีก ${b} ลิตร\nมีน้ำทั้งหมดกี่ลิตร?`,
            a + b,
            `${a} + ${b} = ${a + b} ลิตร`,
            0, 40
        );
    }

    function capacityStory(rng) {
        const start = randomInt(5, 30, rng), used = randomInt(1, start, rng);
        return numberQuestion(
            `มีน้ำผลไม้ ${start} ลิตร ดื่มไป ${used} ลิตร\nเหลือกี่ลิตร?`,
            start - used,
            `${start} - ${used} = ${start - used} ลิตร`,
            0, 30
        );
    }

    const planeShapes = [
        { name: "สามเหลี่ยม", sides: 3, corners: 3, symbol: "△" },
        { name: "สี่เหลี่ยมจัตุรัส", sides: 4, corners: 4, symbol: "□" },
        { name: "สี่เหลี่ยมผืนผ้า", sides: 4, corners: 4, symbol: "▭" },
        { name: "วงกลม", sides: 0, corners: 0, symbol: "○" },
        { name: "วงรี", sides: 0, corners: 0, symbol: "⬭" }
    ];
    const solids = [
        { name: "ทรงกลม", object: "ลูกบอล", symbol: "⚽" },
        { name: "ทรงกระบอก", object: "กระป๋อง", symbol: "🥫" },
        { name: "กรวย", object: "กรวยจราจร", symbol: "🔺" },
        { name: "ทรงสี่เหลี่ยมมุมฉาก", object: "กล่องนม", symbol: "📦" }
    ];

    function identifyShape(rng) {
        const shape = planeShapes[randomInt(0, planeShapes.length - 1, rng)];
        return choiceQuestion(
            `รูป ${shape.symbol} เรียกว่าอะไร?`,
            shape.name,
            planeShapes.filter(item => item !== shape).map(item => item.name),
            `${shape.symbol} คือรูป${shape.name}`,
            rng
        );
    }

    function shapeSides(rng) {
        const shape = planeShapes[randomInt(0, planeShapes.length - 1, rng)];
        const askCorners = rng() < 0.5;
        return numberQuestion(
            `รูป${shape.name}มี${askCorners ? "มุม" : "ด้านตรง"}กี่${askCorners ? "มุม" : "ด้าน"}?`,
            askCorners ? shape.corners : shape.sides,
            `รูป${shape.name}มี${shape.sides} ด้านตรง และ ${shape.corners} มุม`,
            0, 4
        );
    }

    function classifySolid(rng) {
        const solid = solids[randomInt(0, solids.length - 1, rng)];
        return choiceQuestion(
            `${solid.symbol} ${solid.object}คล้ายรูปทรงใด?`,
            solid.name,
            solids.filter(item => item !== solid).map(item => item.name),
            `${solid.object}มีลักษณะคล้าย${solid.name}`,
            rng
        );
    }

    function matchObjectSolid(rng) {
        const list = shuffle(solids, rng).slice(0, 3);
        return matchingQuestion(
            "จับคู่วัตถุกับรูปทรงสามมิติ",
            list.map(item => ({ left: item.object, right: item.name })),
            "สังเกตรูปร่างของวัตถุในชีวิตประจำวัน",
            rng
        );
    }

    function lineTypes(rng) {
        const items = [
            { description: "มีจุดปลาย 2 ข้าง", answer: "ส่วนของเส้นตรง" },
            { description: "มีจุดปลาย 1 ข้าง และต่อไปได้ทางเดียว", answer: "รังสี" },
            { description: "ต่อออกไปได้ทั้งสองทิศทาง", answer: "เส้นตรง" },
            { description: "ตำแหน่งที่บอกด้วยจุดหนึ่งจุด", answer: "จุด" }
        ];
        const item = items[randomInt(0, items.length - 1, rng)];
        return choiceQuestion(
            `${item.description} เรียกว่าอะไร?`,
            item.answer,
            items.filter(other => other !== item).map(other => other.answer),
            `${item.description} คือ${item.answer}`,
            rng
        );
    }

    function identifyAngle(rng) {
        const angle = [45, 90, 120, 60, 135][randomInt(0, 4, rng)];
        const answer = angle === 90 ? "มุมฉาก" : angle < 90 ? "มุมแหลม" : "มุมป้าน";
        return {
            ...choiceQuestion(
                `มุมนี้กว้าง ${angle}° จัดเป็นมุมชนิดใด?`,
                answer,
                ["มุมแหลม", "มุมฉาก", "มุมป้าน"],
                angle === 90 ? "มุม 90° เป็นมุมฉาก" : angle < 90 ? "มุมน้อยกว่า 90° เป็นมุมแหลม" : "มุมมากกว่า 90° แต่น้อยกว่า 180° เป็นมุมป้าน",
                rng
            ),
            visual: { type: "angle", degrees: angle }
        };
    }

    function polygonProperties(rng) {
        const shapes = [
            { name: "สามเหลี่ยม", sides: 3, corners: 3 },
            { name: "สี่เหลี่ยม", sides: 4, corners: 4 },
            { name: "ห้าเหลี่ยม", sides: 5, corners: 5 },
            { name: "หกเหลี่ยม", sides: 6, corners: 6 }
        ];
        const shape = shapes[randomInt(0, shapes.length - 1, rng)];
        const ask = rng() < 0.5 ? "ด้าน" : "มุม";
        return choiceQuestion(
            `รูป${shape.name}มี${ask}กี่${ask}?`,
            ask === "ด้าน" ? shape.sides : shape.corners,
            [3, 4, 5, 6, 8].filter(value => value !== (ask === "ด้าน" ? shape.sides : shape.corners)),
            `รูป${shape.name}มี ${ask === "ด้าน" ? shape.sides : shape.corners} ${ask}`,
            rng
        );
    }

    function closedOpenShape(rng) {
        const closed = rng() < 0.5;
        const answer = closed ? "รูปปิด" : "รูปเปิด";
        return choiceQuestion(
            closed
                ? "เส้นรอบรูปต่อกันครบ ไม่มีช่องว่าง เรียกว่าอะไร?"
                : "เส้นมีปลายแยกจากกัน ไม่ล้อมพื้นที่ เรียกว่าอะไร?",
            answer,
            ["รูปปิด", "รูปเปิด"],
            closed ? "เส้นล้อมรอบและต่อกันครบเป็นรูปปิด" : "ปลายเส้นยังไม่ต่อกัน จึงเป็นรูปเปิด",
            rng
        );
    }

    function geoboardShape(rng) {
        const sides = randomInt(3, 6, rng);
        const names = { 3: "สามเหลี่ยม", 4: "สี่เหลี่ยม", 5: "ห้าเหลี่ยม", 6: "หกเหลี่ยม" };
        return numberQuestion(
            `ใช้จุดบนกระดานตะปู ${sides} จุด แล้วลากเส้นเชื่อมรอบนอกให้เป็นรูปปิด\nรูปที่ได้มีด้านกี่ด้าน?`,
            sides,
            `รูปปิดที่มี ${sides} ด้าน เรียกว่า${names[sides]}`,
            3, 6
        );
    }

    function geometryInLife(rng) {
        const item = solids[randomInt(0, solids.length - 1, rng)];
        return choiceQuestion(
            `สิ่งของใดมีรูปทรงคล้าย${item.name}?`,
            item.object,
            solids.filter(value => value !== item).map(value => value.object),
            `${item.object}คล้าย${item.name}`,
            rng
        );
    }

    const shapeSymbols = ["○", "△", "□", "☆", "◇", "▭"];

    function shapePatternTwo(rng) {
        const a = shapeSymbols[randomInt(0, shapeSymbols.length - 1, rng)];
        let b = shapeSymbols[randomInt(0, shapeSymbols.length - 1, rng)];
        while (b === a) b = shapeSymbols[randomInt(0, shapeSymbols.length - 1, rng)];
        const sequence = [a, b, a, b, a, "□"];
        const answer = b;
        return choiceQuestion(
            `เติมรูปถัดไปในแบบรูปสลับ 2 รูป\n${sequence.join(" ")}`,
            answer,
            shapeSymbols.filter(shape => shape !== answer),
            `แบบรูปสลับ ${a}, ${b}`,
            rng
        );
    }

    function shapePatternThree(rng) {
        const start = randomInt(0, shapeSymbols.length - 1, rng);
        const set = [0, 1, 2].map(offset => shapeSymbols[(start + offset) % shapeSymbols.length]);
        const sequence = [...set, ...set, "□"];
        return choiceQuestion(
            `เติมรูปถัดไปในแบบรูปซ้ำ 3 รูป\n${sequence.join(" ")}`,
            set[0],
            shapeSymbols.filter(shape => shape !== set[0]),
            `แบบรูปซ้ำ ${set.join(" ")}`,
            rng
        );
    }

    function shapePatternFour(rng) {
        const start = randomInt(0, shapeSymbols.length - 1, rng);
        const set = [0, 1, 2, 3].map(offset => shapeSymbols[(start + offset) % shapeSymbols.length]);
        return choiceQuestion(
            `เติมรูปถัดไปในแบบรูปซ้ำ 4 รูป\n${[...set, ...set.slice(0, 3), "□"].join(" ")}`,
            set[3],
            shapeSymbols.filter(shape => shape !== set[3]),
            `สมาชิกของหนึ่งชุดคือ ${set.join(" ")}`,
            rng
        );
    }

    function missingShape(rng) {
        const pattern = [shapeSymbols[0], shapeSymbols[1], shapeSymbols[2], shapeSymbols[0], "□", shapeSymbols[2], shapeSymbols[0], shapeSymbols[1]];
        return choiceQuestion(
            `หารูปที่หายไปในแบบรูปซ้ำ 3 รูป\n${pattern.join(" ")}`,
            shapeSymbols[1],
            shapeSymbols.filter(shape => shape !== shapeSymbols[1]),
            `แบบรูปซ้ำ ○ △ □ ดังนั้นรูปที่หายไปคือ △`,
            rng
        );
    }

    function makePattern(rng) {
        const pattern = shuffle(shapeSymbols, rng).slice(0, 3);
        const answer = pattern.join(" ");
        return choiceQuestion(
            `สร้างหนึ่งชุดของแบบรูปที่ซ้ำ 3 รูปตามลำดับนี้\n${pattern.join(" → ")}\nเลือกแถวที่ตรงกับแบบรูป`,
            answer,
            [
                `${pattern[0]} ${pattern[2]} ${pattern[1]}`,
                `${pattern[1]} ${pattern[0]} ${pattern[2]}`,
                `${pattern[2]} ${pattern[1]} ${pattern[0]}`
            ],
            `หนึ่งชุดเรียงเป็น ${answer}`,
            rng
        );
    }

    const chartItems = [
        { name: "แอปเปิล", icon: "🍎" },
        { name: "กล้วย", icon: "🍌" },
        { name: "ส้ม", icon: "🍊" },
        { name: "ปลา", icon: "🐟" },
        { name: "ดอกไม้", icon: "🌷" }
    ];

    function makePictograph(rng) {
        const key = [1, 2, 5, 10][randomInt(0, 3, rng)];
        const selected = shuffle(chartItems, rng).slice(0, 3);
        const iconCounts = shuffle([1, 2, 3, 4, 5, 6, 7], rng);
        const rows = selected.map((item, index) => ({ ...item, icons: iconCounts[index], count: 0 }));
        rows.forEach(row => { row.count = row.icons * key; });
        return { key, rows };
    }

    function pictographText(chart) {
        return `หนึ่งรูปแทน ${chart.key} หน่วย\n${chart.rows.map(row => `${row.name}: ${row.icon.repeat(row.icons)}`).join("\n")}`;
    }

    function pictographCount(rng) {
        const chart = makePictograph(rng), row = chart.rows[randomInt(0, 2, rng)];
        return numberQuestion(
            `${pictographText(chart)}\nมี${row.name}กี่หน่วย?`,
            row.count,
            `${row.icons} รูป × ${chart.key} หน่วย = ${row.count} หน่วย`,
            0, 100
        );
    }

    function pictographCompare(rng) {
        const chart = makePictograph(rng);
        const biggest = chart.rows.reduce((best, row) => row.count > best.count ? row : best);
        return choiceQuestion(
            `${pictographText(chart)}\nมีสิ่งใดมากที่สุด?`,
            biggest.name,
            chart.rows.map(row => row.name),
            `${biggest.name}มี ${biggest.count} หน่วย มากที่สุด`,
            rng
        );
    }

    function pictographTotal(rng) {
        const chart = makePictograph(rng);
        const total = chart.rows.reduce((sum, row) => sum + row.count, 0);
        return numberQuestion(
            `${pictographText(chart)}\nมีทั้งหมดกี่หน่วย?`,
            total,
            `รวม ${chart.rows.map(row => row.count).join(" + ")} = ${total}`,
            0, 300
        );
    }

    function pictographDifference(rng) {
        const chart = makePictograph(rng), a = chart.rows[0], b = chart.rows[1];
        const more = a.count > b.count ? a : b;
        const less = more === a ? b : a;
        return numberQuestion(
            `${pictographText(chart)}\n${more.name}มากกว่า${less.name}กี่หน่วย?`,
            more.count - less.count,
            `${more.count} - ${less.count} = ${more.count - less.count}`,
            0, 100
        );
    }

    function pictographMatch(rng) {
        const chart = makePictograph(rng);
        return matchingQuestion(
            `${pictographText(chart)}\nจับคู่ชื่อกับจำนวนจริง`,
            chart.rows.map(row => ({ left: row.name, right: String(row.count) })),
            `คูณจำนวนรูปด้วยค่าที่รูปหนึ่งแทน (${chart.key})`,
            rng
        );
    }

    function pictographScale(rng) {
        const chart = makePictograph(rng);
        const row = chart.rows[randomInt(0, 2, rng)];
        return choiceQuestion(
            `กำหนดให้หนึ่งรูปแทน ${chart.key} หน่วย\n${row.name}มีรูป ${row.icons} รูป คิดเป็นกี่หน่วย?`,
            row.count,
            [row.count + chart.key, Math.max(0, row.count - chart.key), row.icons + chart.key],
            `${row.icons} × ${chart.key} = ${row.count} หน่วย`,
            rng
        );
    }

    function twoStepStory(rng) {
        const start = randomInt(200, 600, rng), add = randomInt(50, 200, rng), remove = randomInt(20, Math.min(300, start + add - 1), rng);
        return numberQuestion(
            `ห้องสมุดมีหนังสือ ${start} เล่ม ได้รับเพิ่ม ${add} เล่ม แล้วนำไปให้ห้องอื่น ${remove} เล่ม\nเหลือหนังสือกี่เล่ม?`,
            start + add - remove,
            `${start} + ${add} - ${remove} = ${start + add - remove}`,
            0, 999
        );
    }

    function multiplicationStory(rng) {
        const tables = randomInt(2, 9, rng), groups = randomInt(10, 30, rng);
        return numberQuestion(
            `จัดขนม ${groups} ถุง ถุงละ ${tables} ชิ้น\nมีขนมทั้งหมดกี่ชิ้น?`,
            groups * tables,
            `${groups} × ${tables} = ${groups * tables}`,
            0, 999
        );
    }

    function missingNumberStory(rng) {
        const total = randomInt(100, 900, rng), known = randomInt(10, total - 1, rng);
        return numberQuestion(
            `มีลูกแก้วทั้งหมด ${total} ลูก แบ่งให้เพื่อนไปจำนวนหนึ่ง เหลือ ${known} ลูก\nแบ่งให้เพื่อนไปกี่ลูก?`,
            total - known,
            `${total} - ${known} = ${total - known}`,
            0, 999
        );
    }

    function chooseOperationStory(rng) {
        const multiply = rng() < 0.5, first = randomInt(2, 9, rng), second = randomInt(2, 12, rng);
        const equation = multiply ? `${first} × ${second}` : `${first * second} ÷ ${first}`;
        const correct = multiply
            ? `มี ${first} กลุ่ม กลุ่มละ ${second} ชิ้น`
            : `แบ่งของ ${first * second} ชิ้น ให้ ${first} คนเท่ากัน`;
        const options = multiply
            ? [`มี ${first} กลุ่ม กลุ่มละ ${second} ชิ้น`, `มีของ ${first} ชิ้น แบ่งให้ ${second} คน`, `มีของ ${first + second} ชิ้น เพิ่มอีก ${first} ชิ้น`]
            : [`แบ่งของ ${first * second} ชิ้น ให้ ${first} คนเท่ากัน`, `มี ${first} กลุ่ม กลุ่มละ ${second} ชิ้น`, `มีของ ${first * second} ชิ้น นำออก ${first} ชิ้น`];
        return choiceQuestion(
            `เลือกสถานการณ์ที่ตรงกับประโยคสัญลักษณ์ ${equation}`,
            correct,
            options,
            `แบ่งกลุ่มเท่ากัน/นับกลุ่มละเท่ากันตรงกับ ${equation}`,
            rng
        );
    }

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
            const batch = shuffle(selected.templates, random);
            batch.slice(0, size - questions.length).forEach(template => questions.push(template(random)));
        }
        return questions;
    }

    const api = { topics, createQuestion, createQuestions, roundSize };
    root.Primary2Questions = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;

    function renderPrompt(element, prompt, topic) {
        const containsShapeSymbols = /[○△◯◇☆●▲▭⬭]/.test(prompt);
        if (topic === "geometry" || containsShapeSymbols || !prompt.includes("□")) {
            element.textContent = prompt;
            return;
        }

        element.replaceChildren();
        prompt.split(/(□)/).forEach(part => {
            if (part === "□") {
                const blank = document.createElement("span");
                blank.className = "answer-blank";
                blank.textContent = part;
                element.appendChild(blank);
            } else {
                element.appendChild(document.createTextNode(part));
            }
        });
    }

    function createSvgElement(tag, attributes) {
        const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.keys(attributes).forEach(key => element.setAttribute(key, attributes[key]));
        return element;
    }

    function renderVisual(container, visual) {
        if (!visual) return;
        const svg = createSvgElement("svg", { viewBox: "0 0 220 150", role: "img", "aria-label": "ภาพประกอบโจทย์" });
        if (visual.type === "clock") {
            const cx = 110, cy = 75, radius = 58;
            svg.appendChild(createSvgElement("circle", { cx, cy, r: radius, fill: "#fff", stroke: "#47617a", "stroke-width": 4 }));
            for (let i = 0; i < 12; i++) {
                const angle = i * Math.PI / 6 - Math.PI / 2;
                const text = createSvgElement("text", { x: cx + Math.cos(angle) * 43, y: cy + Math.sin(angle) * 43 + 5, "text-anchor": "middle", "font-size": 13, fill: "#1d3145" });
                text.textContent = String(i === 0 ? 12 : i);
                svg.appendChild(text);
            }
            const minuteAngle = visual.minute * Math.PI / 30 - Math.PI / 2;
            const hourAngle = ((visual.hour % 12) + visual.minute / 60) * Math.PI / 6 - Math.PI / 2;
            svg.appendChild(createSvgElement("line", { x1: cx, y1: cy, x2: cx + Math.cos(minuteAngle) * 42, y2: cy + Math.sin(minuteAngle) * 42, stroke: "#1976d2", "stroke-width": 4, "stroke-linecap": "round" }));
            svg.appendChild(createSvgElement("line", { x1: cx, y1: cy, x2: cx + Math.cos(hourAngle) * 27, y2: cy + Math.sin(hourAngle) * 27, stroke: "#e85a71", "stroke-width": 6, "stroke-linecap": "round" }));
            svg.appendChild(createSvgElement("circle", { cx, cy, r: 4, fill: "#1d3145" }));
        } else if (visual.type === "ruler") {
            svg.appendChild(createSvgElement("rect", { x: 10, y: 58, width: 200, height: 38, rx: 5, fill: "#f6d877", stroke: "#8a6e16", "stroke-width": 2 }));
            for (let i = 0; i <= 20; i++) {
                const x = 12 + i * 9.8;
                svg.appendChild(createSvgElement("line", { x1: x, y1: 60, x2: x, y2: i % 5 === 0 ? 84 : 72, stroke: "#463b1b", "stroke-width": 1.5 }));
            }
            const marker = 12 + Math.min(visual.value, 20) * 9.8;
            svg.appendChild(createSvgElement("line", { x1: 12, y1: 45, x2: marker, y2: 45, stroke: "#e85a71", "stroke-width": 4, "stroke-linecap": "round" }));
        } else if (visual.type === "angle") {
            const radians = visual.degrees * Math.PI / 180;
            const originX = 105, originY = 125, length = 85;
            svg.appendChild(createSvgElement("line", { x1: originX, y1: originY, x2: originX + length, y2: originY, stroke: "#27445c", "stroke-width": 5, "stroke-linecap": "round" }));
            svg.appendChild(createSvgElement("line", { x1: originX, y1: originY, x2: originX + Math.cos(radians) * length, y2: originY - Math.sin(radians) * length, stroke: "#e85a71", "stroke-width": 5, "stroke-linecap": "round" }));
        }
        container.appendChild(svg);
    }

    function renderQuestion(question, round, score) {
        const title = document.getElementById("topicTitle");
        const prompt = document.getElementById("questionText");
        const explanation = document.getElementById("explanation");
        const answers = document.getElementById("answerArea");
        const result = document.getElementById("resultMessage");
        const progress = document.getElementById("progress");
        const topic = new URLSearchParams(root.location.search).get("topic");
        title.textContent = (topics[topic] || topics.numbers).title;
        renderPrompt(prompt, question.prompt, topic);
        explanation.textContent = "";
        result.textContent = "";
        answers.replaceChildren();
        progress.textContent = `ข้อ ${round} / ${roundSize} · คะแนน ${score}`;
        document.getElementById("visualArea").replaceChildren();
        if (question.visual) renderVisual(document.getElementById("visualArea"), question.visual);

        const submit = value => {
            const correct = Array.isArray(question.answerOrder)
                ? JSON.stringify(value) === JSON.stringify(question.answerOrder)
                : Array.isArray(question.pairs)
                    ? question.pairs.every((pair, index) => value[index] === pair.right)
                    : String(value).trim().toLowerCase() === String(question.answer).trim().toLowerCase();
            if (answers.dataset.answered === "true") return;
            answers.dataset.answered = "true";
            if (correct) result.textContent = "ถูกต้อง เก่งมาก!";
            else result.textContent = `ลองดูคำอธิบาย: ${Array.isArray(question.answerOrder) ? question.answerOrder.join(" → ") : Array.isArray(question.pairs) ? question.pairs.map(pair => `${pair.left} = ${pair.right}`).join(" · ") : question.answer}`;
            result.className = `p2-result ${correct ? "is-correct" : "is-incorrect"}`;
            explanation.textContent = question.explanation;
            answers.querySelectorAll("button,input,select").forEach(control => { control.disabled = true; });
            answers.dispatchEvent(new CustomEvent("p2answered", { bubbles: true, detail: { correct } }));
        };

        if (question.format === "choice") {
            question.choices.forEach(choice => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "p2-choice";
                button.textContent = choice;
                button.addEventListener("click", () => submit(choice));
                answers.appendChild(button);
            });
        } else if (question.format === "input") {
            const form = document.createElement("form");
            form.className = "p2-answer-row";
            const input = document.createElement("input");
            input.type = "text";
            input.inputMode = "decimal";
            input.autocomplete = "off";
            input.setAttribute("aria-label", "คำตอบ");
            input.placeholder = "พิมพ์คำตอบ";
            const button = document.createElement("button");
            button.type = "submit";
            button.className = "p2-submit";
            button.textContent = "ตรวจคำตอบ";
            form.addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
            form.append(input, button);
            answers.appendChild(form);
            input.focus();
        } else if (question.format === "order") {
            const selects = [];
            question.items.forEach((item, index) => {
                const row = document.createElement("label");
                row.className = "p2-sort-row";
                row.textContent = `ลำดับที่ ${index + 1}`;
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
            button.className = "p2-submit";
            button.textContent = "ตรวจลำดับ";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        } else if (question.format === "match") {
            const selects = [];
            question.pairs.forEach(pair => {
                const row = document.createElement("label");
                row.className = "p2-match-row";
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
            button.className = "p2-submit";
            button.textContent = "ตรวจการจับคู่";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        }
    }

    function startQuiz() {
        const params = new URLSearchParams(root.location.search);
        const topic = topics[params.get("topic")] ? params.get("topic") : "numbers";
        const questions = createQuestions(topic, roundSize, Math.random);
        let index = 0, score = 0;
        const answers = document.getElementById("answerArea");
        function show() {
            answers.dataset.answered = "false";
            renderQuestion(questions[index], index + 1, score);
        }
        answers.addEventListener("p2answered", event => {
            if (event.detail.correct) score++;
            const next = document.createElement("button");
            next.type = "button";
            next.className = "p2-submit p2-next";
            next.textContent = index + 1 === roundSize ? "ดูผลคะแนน" : "ข้อต่อไป";
            next.addEventListener("click", () => {
                index++;
                if (index >= roundSize) {
                    document.getElementById("questionText").textContent = "ทำครบแล้ว!";
                    document.getElementById("answerArea").replaceChildren();
                    document.getElementById("visualArea").replaceChildren();
                    document.getElementById("explanation").textContent = "";
                    document.getElementById("resultMessage").textContent = `ได้ ${score} คะแนน จาก ${roundSize} ข้อ`;
                    document.getElementById("progress").textContent = `จบชุดโจทย์ · คะแนน ${score}`;
                    document.getElementById("restartButton").hidden = false;
                } else show();
            });
            answers.appendChild(next);
            document.getElementById("progress").textContent = `ข้อ ${index + 1} / ${roundSize} · คะแนน ${score}`;
        });
        document.getElementById("restartButton").addEventListener("click", () => root.location.reload());
        show();
    }

    if (typeof document !== "undefined" && document.getElementById("answerArea")) {
        document.addEventListener("DOMContentLoaded", startQuiz);
    }
})(typeof window !== "undefined" ? window : globalThis);
