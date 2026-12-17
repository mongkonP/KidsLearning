(function (root) {
    "use strict";

    const roundSize = 10;

    const topics = {
        numbers: {
            title: "จำนวนนับและค่าประจำหลักไม่เกิน 100,000",
            description: "อ่านและเขียนจำนวน · ค่าประจำหลัก · รูปกระจาย · เปรียบเทียบและปัดเศษ",
            templates: [placeValue, expandedForm, numberWords, thaiDigitsQuestion, compareNumbers, orderNumbers, roundNumber]
        },
        patterns: {
            title: "แบบรูปของจำนวน",
            description: "หาจำนวนถัดไปและจำนวนที่หายไปจากกฎการเพิ่มหรือลด",
            templates: [patternNext, patternMissing, patternRule, growingPattern, decreasingPattern, numberLineHop]
        },
        "addition-subtraction": {
            title: "การบวกและการลบไม่เกิน 100,000",
            description: "ตั้งบวกมี/ไม่มีการทด · ตั้งลบมี/ไม่มีการกระจาย · ประมาณคำตอบ",
            templates: [addNoCarry, addWithCarry, addThreeNumbers, subtractNoBorrow, subtractBorrow, estimateSum, estimateDifference, missingDigitEquation, inverseFacts]
        },
        multiplication: {
            title: "การคูณ",
            description: "หนึ่งหลักคูณจำนวนหลายหลัก · สองหลักคูณสองหลัก · โจทย์สถานการณ์",
            templates: [multiplyOneByThree, multiplyOneByFour, multiplyTwoByTwo, multiplyByPlace, multiplyTwoDigitTens, missingFactor, multiplicationMatch, multiplicationStory]
        },
        division: {
            title: "การหาร",
            description: "หารตัวตั้งไม่เกินสี่หลักด้วยตัวหารหนึ่งหลัก · หารลงตัวและมีเศษ",
            templates: [divideExact, divideRemainder, divideLong, divideUnknownDividend, divideUnknownDivisor, divisionMatch, divisionStory]
        },
        mixed: {
            title: "การบวกลบคูณหารระคน",
            description: "ลำดับการคำนวณ · วงเล็บ · เลือกวิธีแก้โจทย์หลายขั้นตอน",
            templates: [mixedAddSubtract, mixedMultiplyAdd, mixedDivideAdd, mixedParentheses, mixedDoubleParentheses, mixedWordProblem]
        },
        "word-problems": {
            title: "โจทย์ปัญหาและการสร้างโจทย์",
            description: "สถานการณ์มากกว่า/น้อยกว่า · หาค่าที่ไม่ทราบ · เลือกประโยคสัญลักษณ์",
            templates: [greaterThanStory, lessThanStory, unknownStartStory, multiStepStory, chooseOperationStory, createStory]
        },
        fractions: {
            title: "เศษส่วน",
            description: "ตัวเศษและตัวส่วน · เศษส่วนแท้และเศษส่วนเท่ากับหนึ่ง · เปรียบเทียบ เรียง บวกและลบ",
            templates: [fractionParts, properOrOne, compareEqualDenominator, compareEqualNumerator, compareHalf, orderFractions, addFractions, subtractFractions, fractionStory, fractionMatch]
        },
        geometry: {
            title: "รูปเรขาคณิตและแกนสมมาตร",
            description: "จำแนกรูป · ด้านและมุม · นับแกนสมมาตร · จินตนาการภาพสะท้อน",
            templates: [identifyPolygon, countSides, symmetryAxes, symmetryCheck, symmetryMatch, circleSymmetry, reflectPoint, symmetryArtwork, visualizeShape]
        },
        "perimeter-area": {
            title: "ความยาวรอบรูปและพื้นที่",
            description: "รูปสี่เหลี่ยมมุมฉาก · ตารางเซนติเมตร · ตารางเมตร · โจทย์ปัญหา",
            templates: [rectanglePerimeter, rectangleArea, missingSide, gridArea, perimeterStory, areaStory]
        },
        length: {
            title: "ความยาวและระยะทาง",
            description: "มิลลิเมตร · เซนติเมตร · เมตร · กิโลเมตร · เลือกเครื่องมือ · คำนวณและคาดคะเน",
            templates: [measureLength, convertLength, compareLengths, orderLengths, addLengths, distanceStory, estimateLength, lengthToolChoice, multiplyLength, divideLength, subtractLengths, lengthOperationStory]
        },
        weight: {
            title: "น้ำหนัก",
            description: "กรัม · กิโลกรัม · ขีด · เมตริกตัน · เลือกเครื่องชั่ง · คำนวณและคาดคะเน",
            templates: [convertWeight, compareWeights, addWeights, multiplyWeight, tonConversion, weightStory, chooseScale, estimateWeight, readWeightScale, divideWeight, weightMultiplyStory, weightDivideStory]
        },
        capacity: {
            title: "ปริมาตรและความจุ",
            description: "ลิตร · มิลลิลิตร · เลือกเครื่องตวง · คำนวณและคาดคะเน",
            templates: [readCapacity, convertCapacity, compareCapacity, addCapacity, divideCapacity, capacityStory, subtractCapacity, multiplyCapacity, capacityToolChoice, estimateCapacity]
        },
        time: {
            title: "เวลาและระยะเวลา",
            description: "อ่านนาฬิกา · แปลงและเปรียบเทียบ · ปัญหาบวก ลบ คูณ หาร",
            templates: [clockTime, writeClockTime, durationMinutes, minutesToHoursMinutes, endTime, elapsedDuration, compareDurations, timeWordProblem, compareMixedDurations, activityLog, timeAdditionStory, timeSubtractionStory, timeMultiplicationStory, timeDivisionStory]
        },
        money: {
            title: "เงินและบันทึกรายรับรายจ่าย",
            description: "เหรียญและธนบัตร · บาทและสตางค์ · คำนวณเงินทอน · อ่านและเขียนบัญชี",
            templates: [coinTotal, moneyDecimal, compareMoney, addMoney, moneyChange, moneyMultiply, ledgerBalance, moneyExchange, readLedger, classifyLedgerItems]
        },
        data: {
            title: "ข้อมูล ตารางและแผนภูมิ",
            description: "เก็บและจำแนกข้อมูล · อ่านและสร้างแผนภูมิรูปภาพ · ตารางหนึ่ง/สองทาง · แผนภูมิแท่ง",
            templates: [pictographRead, pictographCompare, pictographTotal, barChartRead, barChartDifference, tableRead, twoWayTable, dataCollection, orderData, writePictograph, writeOneWayTable, writeBarChart, activityLogQuestion]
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
        return { format: "choice", prompt, answer: correct, choices: shuffle([correct, ...shuffle(alternatives, rng).slice(0, 3)], rng), explanation };
    }

    function numberQuestion(prompt, answer, explanation, min, max) {
        return { format: "input", prompt, answer: String(answer), explanation, min, max };
    }

    function textQuestion(prompt, answer, explanation, options, rng) {
        return choiceQuestion(prompt, answer, options, explanation, rng);
    }

    function orderingQuestion(prompt, values, ordered, explanation, rng) {
        return { format: "order", prompt, items: shuffle(values.map(String), rng), answerOrder: ordered.map(String), explanation };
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

    function thaiDigits(value) {
        return String(value).replace(/\d/g, digit => "๐๑๒๓๔๕๖๗๘๙"[Number(digit)]);
    }

    function thaiNumberWords(value) {
        const digitWords = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
        if (value === 0) return digitWords[0];
        let result = "";
        let remainder = value;
        const tenThousands = Math.floor(remainder / 10000);
        if (tenThousands) {
            result += `${digitWords[tenThousands]}หมื่น`;
            remainder %= 10000;
        }
        const thousands = Math.floor(remainder / 1000);
        if (thousands) {
            result += `${digitWords[thousands]}พัน`;
            remainder %= 1000;
        }
        const hundreds = Math.floor(remainder / 100);
        if (hundreds) {
            result += `${digitWords[hundreds]}ร้อย`;
            remainder %= 100;
        }
        const tens = Math.floor(remainder / 10);
        const ones = remainder % 10;
        if (tens === 1) result += "สิบ";
        else if (tens === 2) result += "ยี่สิบ";
        else if (tens > 2) result += `${digitWords[tens]}สิบ`;
        if (ones) result += ones === 1 && result.length > 0 ? "เอ็ด" : digitWords[ones];
        return result;
    }

    function placeValue(rng) {
        const value = randomInt(10000, 99999, rng);
        const places = [
            { name: "หลักหมื่น", factor: 10000 },
            { name: "หลักพัน", factor: 1000 },
            { name: "หลักร้อย", factor: 100 },
            { name: "หลักสิบ", factor: 10 },
            { name: "หลักหน่วย", factor: 1 }
        ];
        const place = places[randomInt(0, places.length - 1, rng)];
        const digit = Math.floor(value / place.factor) % 10;
        return choiceQuestion(
            `จำนวน ${value.toLocaleString("en-US")} เลขโดดใน${place.name}มีค่าเท่าใด?`,
            digit * place.factor,
            [digit, digit * place.factor + place.factor, Math.max(0, digit * place.factor - place.factor)],
            `${digit} อยู่ใน${place.name} จึงมีค่า ${digit * place.factor}`,
            rng
        );
    }

    function expandedForm(rng) {
        const value = randomInt(10000, 99999, rng);
        const terms = String(value).split("").map((digit, index, digits) =>
            Number(digit) * (10 ** (digits.length - index - 1))
        ).filter(term => term > 0);
        return numberQuestion(
            `เขียน ${value.toLocaleString("en-US")} ในรูปกระจาย`,
            terms.join(" + "),
            `${value.toLocaleString("en-US")} = ${terms.join(" + ")}`,
            0, 100000
        );
    }

    function numberWords(rng) {
        const value = randomInt(1000, 99999, rng);
        const answer = thaiNumberWords(value);
        const options = [Math.min(99999, value + 1), Math.max(1000, value - 1), Math.min(99999, value + 100)];
        return choiceQuestion(
            `จำนวน “${answer}” เขียนเป็นตัวเลขฮินดูอารบิกได้อย่างไร?`,
            value,
            options,
            `${answer} เขียนเป็น ${value.toLocaleString("en-US")}`,
            rng
        );
    }

    function thaiDigitsQuestion(rng) {
        const value = randomInt(1000, 99999, rng);
        return choiceQuestion(
            `เลขไทย ${thaiDigits(value)} ตรงกับจำนวนใด?`,
            value,
            [Math.min(99999, value + 1), Math.max(1000, value - 1), Math.min(99999, value + 10)],
            `${thaiDigits(value)} = ${value.toLocaleString("en-US")}`,
            rng
        );
    }

    function compareNumbers(rng) {
        const left = randomInt(1000, 100000, rng);
        const right = rng() < 0.18 ? left : randomInt(1000, 100000, rng);
        const answer = left < right ? "<" : left > right ? ">" : "=";
        return choiceQuestion(
            `เติมเครื่องหมายเปรียบเทียบ\n${left.toLocaleString("en-US")} □ ${right.toLocaleString("en-US")}`,
            answer,
            ["<", ">", "="],
            `${left.toLocaleString("en-US")} ${answer} ${right.toLocaleString("en-US")}`,
            rng
        );
    }

    function orderNumbers(rng) {
        const values = [];
        while (values.length < 5) {
            const value = randomInt(1000, 100000, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ordered = values.slice().sort((a, b) => a - b);
        const ascending = rng() < 0.5;
        const answer = ascending ? ordered : ordered.slice().reverse();
        return orderingQuestion(
            `เรียงจำนวนจาก${ascending ? "น้อยไปมาก" : "มากไปน้อย"}\n${values.map(value => value.toLocaleString("en-US")).join(" · ")}`,
            values.map(value => value.toLocaleString("en-US")),
            answer.map(value => value.toLocaleString("en-US")),
            answer.map(value => value.toLocaleString("en-US")).join(" → "),
            rng
        );
    }

    function roundNumber(rng) {
        const place = [10, 100, 1000, 10000][randomInt(0, 3, rng)];
        const value = randomInt(1000, 99999, rng);
        const rounded = Math.round(value / place) * place;
        return choiceQuestion(
            `ปัดเศษ ${value.toLocaleString("en-US")} ให้เป็นจำนวนใกล้เคียง${place.toLocaleString("en-US")}`,
            rounded,
            [Math.max(0, rounded - place), Math.min(100000, rounded + place), Math.floor(value / place) * place],
            `${value.toLocaleString("en-US")} ปัดเป็นหลัก ${place.toLocaleString("en-US")} ได้ ${rounded.toLocaleString("en-US")}`,
            rng
        );
    }

    function patternNext(rng) {
        const step = [25, 50, 100, 250, 500, 1000][randomInt(0, 5, rng)];
        const start = randomInt(1, Math.floor(100000 / step) - 6, rng) * step;
        const values = Array.from({ length: 5 }, (_, i) => start + i * step);
        return numberQuestion(
            `แบบรูปเพิ่มทีละ ${step.toLocaleString("en-US")}\n${values.join(" , ")}, □\nจำนวนถัดไปคือเท่าใด?`,
            start + 5 * step,
            `${values[4]} + ${step} = ${start + 5 * step}`,
            0, 100000
        );
    }

    function patternMissing(rng) {
        const step = [25, 50, 100, 250, 500, 1000][randomInt(0, 5, rng)];
        const start = randomInt(1, Math.floor(100000 / step) - 5, rng) * step;
        const missing = randomInt(1, 4, rng);
        const values = Array.from({ length: 6 }, (_, i) => i === missing ? "□" : String(start + i * step));
        return numberQuestion(
            `แบบรูปเพิ่มทีละ ${step.toLocaleString("en-US")} เติมจำนวนที่หายไป\n${values.join(" , ")}`,
            start + missing * step,
            `จำนวนก่อนหน้าและถัดไปต่างกันทีละ ${step.toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function patternRule(rng) {
        const step = [25, 50, 100, 250, 500, 1000][randomInt(0, 5, rng)];
        const increasing = rng() < 0.5;
        const start = randomInt(increasing ? 1 : 4, Math.floor(100000 / step) - 5, rng) * step;
        const values = Array.from({ length: 4 }, (_, i) => start + (increasing ? 1 : -1) * i * step);
        const answer = increasing ? `เพิ่มทีละ ${step}` : `ลดทีละ ${step}`;
        return choiceQuestion(
            `กฎของแบบรูป ${values.join(" , ")} คือข้อใด?`,
            answer,
            [`เพิ่มทีละ ${step * 2}`, `ลดทีละ ${step}`, `เพิ่มทีละ ${step}`].filter(value => value !== answer).concat([`เพิ่มทีละ ${step}`, `ลดทีละ ${step}`]),
            `จำนวน${increasing ? "เพิ่ม" : "ลด"}ทีละ ${step}`,
            rng
        );
    }

    function growingPattern(rng) {
        const step = [25, 50, 100, 250][randomInt(0, 3, rng)];
        const start = randomInt(1, 200, rng) * step;
        const terms = [start, start + step, start + 2 * step, start + 3 * step];
        return choiceQuestion(
            `แบบรูป ${terms.join(" , ")} เพิ่มขึ้นครั้งละเท่าใด?`,
            step,
            [step / 2, step * 2, step + 25],
            `${terms[1]} - ${terms[0]} = ${step}`,
            rng
        );
    }

    function decreasingPattern(rng) {
        const step = [25, 50, 100, 250][randomInt(0, 3, rng)];
        const start = randomInt(100, 300, rng) * step;
        const values = Array.from({ length: 4 }, (_, i) => start - i * step);
        return numberQuestion(
            `แบบรูปลดลงทีละ ${step}\n${values.join(" , ")}, □\nจำนวนถัดไปคือเท่าใด?`,
            start - 4 * step,
            `${values[3]} - ${step} = ${start - 4 * step}`,
            0, 100000
        );
    }

    function numberLineHop(rng) {
        const step = [25, 50, 100, 500][randomInt(0, 3, rng)];
        const start = randomInt(10, 80, rng) * step;
        const hops = randomInt(2, 8, rng);
        const forward = rng() < 0.5;
        const answer = start + (forward ? 1 : -1) * step * hops;
        return numberQuestion(
            `เส้นจำนวนเริ่มที่ ${start.toLocaleString("en-US")} กระโดด${forward ? "ไปข้างหน้า" : "ย้อนกลับ"} ${hops} ครั้ง ครั้งละ ${step}\nไปถึงจำนวนใด?`,
            answer,
            `${start} ${forward ? "+" : "-"} (${step} × ${hops}) = ${answer}`,
            0, 100000
        );
    }

    function addNoCarry(rng) {
        let a, b;
        do {
            a = randomInt(10000, 49999, rng);
            b = randomInt(10000, 49999, rng);
        } while (a + b > 99999 || String(a).split("").some((digit, i) => Number(digit) + Number(String(b).padStart(5, "0")[i]) >= 10));
        return numberQuestion(
            `หาผลบวกโดยไม่มีการทด\n${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} = □`,
            a + b,
            `${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} = ${(a + b).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function addWithCarry(rng) {
        let a, b;
        do {
            a = randomInt(10000, 79999, rng);
            b = randomInt(10000, 99999 - a, rng);
        } while (a + b > 99999 || !String(a).split("").some((digit, i) => Number(digit) + Number(String(b).padStart(5, "0")[i]) >= 10));
        return numberQuestion(
            `หาผลบวกโดยมีการทด\n${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} = □`,
            a + b,
            `${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} = ${(a + b).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function addThreeNumbers(rng) {
        const a = randomInt(1000, 30000, rng), b = randomInt(1000, 30000, rng), c = randomInt(0, 99999 - a - b, rng);
        return numberQuestion(
            `หาผลบวกของจำนวนสามจำนวน\n${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} + ${c.toLocaleString("en-US")} = □`,
            a + b + c,
            `${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} + ${c.toLocaleString("en-US")} = ${(a + b + c).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function subtractNoBorrow(rng) {
        const digitsA = Array.from({ length: 5 }, (_, i) => randomInt(i === 0 ? 1 : 0, 9, rng));
        const digitsB = digitsA.map((digit, i) => randomInt(0, i === 0 && digit === 0 ? 0 : digit, rng));
        const a = Number(digitsA.join("")), b = Number(digitsB.join(""));
        return numberQuestion(
            `หาผลลบโดยไม่มีการกระจาย\n${a.toLocaleString("en-US")} - ${b.toLocaleString("en-US")} = □`,
            a - b,
            `${a.toLocaleString("en-US")} - ${b.toLocaleString("en-US")} = ${(a - b).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function subtractBorrow(rng) {
        let a, b;
        do {
            a = randomInt(10000, 99999, rng);
            b = randomInt(1000, a, rng);
        } while (!String(a).split("").some((digit, i) => Number(digit) < Number(String(b).padStart(5, "0")[i])));
        return numberQuestion(
            `หาผลลบโดยมีการกระจาย\n${a.toLocaleString("en-US")} - ${b.toLocaleString("en-US")} = □`,
            a - b,
            `${a.toLocaleString("en-US")} - ${b.toLocaleString("en-US")} = ${(a - b).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function estimateSum(rng) {
        const a = randomInt(1000, 49999, rng), b = randomInt(1000, 99999 - a, rng);
        const exact = a + b, estimate = Math.round(exact / 1000) * 1000;
        return choiceQuestion(
            `ประมาณผลบวก ${a.toLocaleString("en-US")} + ${b.toLocaleString("en-US")} โดยปัดเป็นหลักพัน ใกล้เคียงข้อใด?`,
            estimate,
            [Math.max(0, estimate - 1000), Math.min(100000, estimate + 1000), Math.floor(exact / 1000) * 1000],
            `ผลบวกจริง ${exact.toLocaleString("en-US")} ปัดเป็นหลักพันได้ ${estimate.toLocaleString("en-US")}`,
            rng
        );
    }

    function estimateDifference(rng) {
        const a = randomInt(10000, 99999, rng), b = randomInt(1000, a, rng);
        const exact = a - b, estimate = Math.round(exact / 1000) * 1000;
        return choiceQuestion(
            `ประมาณผลลบ ${a.toLocaleString("en-US")} - ${b.toLocaleString("en-US")} โดยปัดเป็นหลักพัน ใกล้เคียงข้อใด?`,
            estimate,
            [Math.max(0, estimate - 1000), Math.min(100000, estimate + 1000), Math.floor(exact / 1000) * 1000],
            `ผลลบจริง ${exact.toLocaleString("en-US")} ปัดเป็นหลักพันได้ ${estimate.toLocaleString("en-US")}`,
            rng
        );
    }

    function missingDigitEquation(rng) {
        const a = randomInt(10000, 80000, rng), b = randomInt(1000, Math.min(19999, 99999 - a), rng);
        const total = a + b;
        const target = randomInt(0, 4, rng);
        const source = a;
        const answer = Number(String(source).padStart(5, "0")[target]);
        const visible = String(source).padStart(5, "0").split("");
        visible[target] = "□";
        const shown = visible.join("");
        return numberQuestion(
            `เติมเลขโดดที่หายไป\n${shown} + ${(source === a ? b : a).toLocaleString("en-US")} = ${total.toLocaleString("en-US")}\nเลขโดดที่แทน □ คือเท่าใด?`,
            answer,
            `เลขโดดที่หายไปในตำแหน่งนี้คือ ${answer}`,
            0, 9
        );
    }

    function inverseFacts(rng) {
        const a = randomInt(1000, 40000, rng);
        let b;
        do { b = randomInt(1000, 99999 - a, rng); } while (b === a);
        const sum = a + b;
        return matchingQuestion(
            `จับคู่ประโยคบวกกับประโยคลบที่สัมพันธ์กัน\n${a} + ${b} = ${sum}`,
            [{ left: `${sum} - ${a}`, right: String(b) }, { left: `${sum} - ${b}`, right: String(a) }],
            "การลบเป็นการดำเนินการย้อนกลับของการบวก",
            rng
        );
    }

    function multiplyOneByThree(rng) {
        const multiplier = randomInt(2, 9, rng), value = randomInt(100, 999, rng);
        return numberQuestion(
            `ตั้งคูณจำนวนสามหลักด้วยจำนวนหนึ่งหลัก\n${value} × ${multiplier} = □`,
            value * multiplier,
            `${value} × ${multiplier} = ${value * multiplier}`,
            0, 9999
        );
    }

    function multiplyOneByFour(rng) {
        const multiplier = randomInt(2, 9, rng), value = randomInt(1000, 9999, rng);
        return numberQuestion(
            `คูณจำนวนหนึ่งหลักกับจำนวนสี่หลัก\n${value.toLocaleString("en-US")} × ${multiplier} = □`,
            value * multiplier,
            `${value.toLocaleString("en-US")} × ${multiplier} = ${(value * multiplier).toLocaleString("en-US")}`,
            0, 99999
        );
    }

    function multiplyTwoByTwo(rng) {
        const a = randomInt(10, 99, rng), b = randomInt(10, 99, rng);
        return numberQuestion(
            `หาผลคูณของจำนวนสองหลัก\n${a} × ${b} = □`,
            a * b,
            `${a} × ${b} = ${a * b}`,
            0, 10000
        );
    }

    function multiplyByPlace(rng) {
        const factor = randomInt(2, 9, rng), place = [10, 100, 1000][randomInt(0, 2, rng)];
        const answer = factor * place;
        return choiceQuestion(
            `${factor} × ${place.toLocaleString("en-US")} มีค่าเท่าใด?`,
            answer,
            [factor * (place / 10), answer + place, answer - place],
            `${factor} × ${place.toLocaleString("en-US")} = ${answer.toLocaleString("en-US")}`,
            rng
        );
    }

    function multiplyTwoDigitTens(rng) {
        const value = randomInt(10, 99, rng), tens = randomInt(1, 9, rng) * 10;
        return numberQuestion(
            `หาผลคูณของจำนวนสองหลักกับหลักสิบ\n${value} × ${tens} = □`,
            value * tens,
            `${value} × ${tens} = ${value * tens}`,
            0, 10000
        );
    }

    function missingFactor(rng) {
        const factor = randomInt(2, 9, rng), multiplier = randomInt(100, 9999, rng);
        return numberQuestion(
            `เติมตัวไม่ทราบค่า\n□ × ${factor} = ${multiplier * factor}`,
            multiplier,
            `${multiplier * factor} ÷ ${factor} = ${multiplier}`,
            0, 9999
        );
    }

    function multiplicationMatch(rng) {
        let a = randomInt(12, 40, rng), b = randomInt(11, 30, rng);
        let c = randomInt(12, 40, rng), d = randomInt(11, 30, rng);
        while (a * b === c * d) { c = randomInt(12, 40, rng); d = randomInt(11, 30, rng); }
        return matchingQuestion(
            "จับคู่ประโยคคูณกับผลคูณ",
            [{ left: `${a} × ${b}`, right: String(a * b) }, { left: `${c} × ${d}`, right: String(c * d) }],
            "คูณจำนวนกลุ่มด้วยจำนวนในแต่ละกลุ่ม",
            rng
        );
    }

    function multiplicationStory(rng) {
        const boxes = randomInt(12, 48, rng), each = randomInt(2, 8, rng);
        return numberQuestion(
            `ร้านจัดดินสอ ${boxes} กล่อง กล่องละ ${each} แท่ง\nมีดินสอทั้งหมดกี่แท่ง?`,
            boxes * each,
            `${boxes} × ${each} = ${boxes * each}`,
            0, 99999
        );
    }

    function divideExact(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(12, 999, rng), dividend = divisor * quotient;
        return numberQuestion(
            `หารลงตัว\n${dividend.toLocaleString("en-US")} ÷ ${divisor} = □`,
            quotient,
            `${dividend.toLocaleString("en-US")} ÷ ${divisor} = ${quotient}`,
            0, 9999
        );
    }

    function divideRemainder(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(10, 500, rng), remainder = randomInt(1, divisor - 1, rng);
        const dividend = divisor * quotient + remainder;
        return numberQuestion(
            `หารไม่ลงตัว ตอบเป็น “ผลหาร เศษ เศษเหลือ”\n${dividend} ÷ ${divisor}`,
            `${quotient} เศษ ${remainder}`,
            `${dividend} = (${divisor} × ${quotient}) + ${remainder}`,
            0, 9999
        );
    }

    function divideLong(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(100, 999, rng), dividend = divisor * quotient;
        return choiceQuestion(
            `คำนวณ ${dividend.toLocaleString("en-US")} ÷ ${divisor}`,
            quotient,
            [quotient - 1, quotient + 1, quotient + divisor],
            `${divisor} × ${quotient} = ${dividend.toLocaleString("en-US")}`,
            rng
        );
    }

    function divideUnknownDividend(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(10, 999, rng), dividend = divisor * quotient;
        return numberQuestion(
            `หาตัวตั้งที่หายไป\n□ ÷ ${divisor} = ${quotient}`,
            dividend,
            `${divisor} × ${quotient} = ${dividend}`,
            0, 9999
        );
    }

    function divideUnknownDivisor(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(10, 999, rng), dividend = divisor * quotient;
        return numberQuestion(
            `หาตัวหารที่หายไป\n${dividend.toLocaleString("en-US")} ÷ □ = ${quotient}`,
            divisor,
            `${dividend.toLocaleString("en-US")} ÷ ${quotient} = ${divisor}`,
            2, 9
        );
    }

    function divisionMatch(rng) {
        const pairs = [];
        while (pairs.length < 3) {
            const divisor = randomInt(2, 9, rng), quotient = randomInt(12, 80, rng);
            const right = String(quotient);
            if (!pairs.some(pair => pair.right === right)) pairs.push({ left: `${divisor * quotient} ÷ ${divisor}`, right });
        }
        return matchingQuestion("จับคู่ประโยคหารกับผลหาร", pairs, "ใช้ความสัมพันธ์ระหว่างการหารกับการคูณ", rng);
    }

    function divisionStory(rng) {
        const people = randomInt(3, 9, rng), each = randomInt(12, 99, rng), extra = randomInt(1, people - 1, rng);
        const total = people * each + extra;
        return numberQuestion(
            `มีส้ม ${total} ผล แบ่งให้เด็ก ${people} คนเท่ากัน\nแต่ละคนได้กี่ผล และเหลือกี่ผล?`,
            `${each} เศษ ${extra}`,
            `${total} ÷ ${people} = ${each} เศษ ${extra}`,
            0, 9999
        );
    }

    function mixedAddSubtract(rng) {
        const a = randomInt(1000, 50000, rng), b = randomInt(1000, 40000, rng), c = randomInt(0, Math.min(40000, a + b), rng);
        return numberQuestion(
            `คำนวณจากซ้ายไปขวา\n${a} + ${b} - ${c} = □`,
            a + b - c,
            `${a} + ${b} - ${c} = ${a + b - c}`,
            0, 100000
        );
    }

    function mixedMultiplyAdd(rng) {
        const a = randomInt(2, 9, rng), b = randomInt(10, 99, rng), c = randomInt(10, 999, rng);
        return numberQuestion(
            `คูณก่อนแล้วจึงบวก\n${a} × ${b} + ${c} = □`,
            a * b + c,
            `(${a} × ${b}) + ${c} = ${a * b + c}`,
            0, 100000
        );
    }

    function mixedDivideAdd(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(10, 500, rng), add = randomInt(10, 999, rng);
        return numberQuestion(
            `หารก่อนแล้วจึงบวก\n${divisor * quotient} ÷ ${divisor} + ${add} = □`,
            quotient + add,
            `(${divisor * quotient} ÷ ${divisor}) + ${add} = ${quotient + add}`,
            0, 100000
        );
    }

    function mixedParentheses(rng) {
        const a = randomInt(10, 90, rng), b = randomInt(10, 90, rng), c = randomInt(2, 9, rng);
        return numberQuestion(
            `คำนวณในวงเล็บก่อน\n(${a} + ${b}) × ${c} = □`,
            (a + b) * c,
            `(${a} + ${b}) × ${c} = ${(a + b) * c}`,
            0, 100000
        );
    }

    function mixedDoubleParentheses(rng) {
        const a = randomInt(10, 50, rng), b = randomInt(10, 50, rng);
        const c = randomInt(20, 99, rng), d = randomInt(1, c - 1, rng);
        return numberQuestion(
            `คำนวณในวงเล็บทั้งสองชุดก่อน\n(${a} + ${b}) × (${c} - ${d}) = □`,
            (a + b) * (c - d),
            `(${a} + ${b}) × (${c} - ${d}) = ${(a + b) * (c - d)}`,
            0, 10000
        );
    }

    function mixedWordProblem(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(10, 99, rng);
        const cases = [
            { a: randomInt(15, 50, rng), b: randomInt(2, 9, rng), c: randomInt(10, 99, rng), op: "×" },
            { a: divisor * quotient, b: divisor, c: randomInt(10, 99, rng), op: "÷" }
        ];
        const item = cases[randomInt(0, cases.length - 1, rng)];
        const equation = item.op === "×" ? `${item.a} × ${item.b} + ${item.c}` : `${item.a} ÷ ${item.b} + ${item.c}`;
        const correct = item.op === "×"
            ? `มี ${item.a} กลุ่ม กลุ่มละ ${item.b} ชิ้น แล้วเพิ่มอีก ${item.c} ชิ้น`
            : `แบ่ง ${item.a} ชิ้นเป็น ${item.b} กลุ่มเท่ากัน แล้วเพิ่มอีก ${item.c} ชิ้น`;
        const wrong = item.op === "×"
            ? [`มี ${item.a} ชิ้น เพิ่ม ${item.b} ชิ้น แล้วเพิ่ม ${item.c} ชิ้น`, `มี ${item.a} กลุ่ม กลุ่มละ ${item.c} ชิ้น แล้วนำออก ${item.b} ชิ้น`]
            : [`มี ${item.a} ชิ้น แบ่ง ${item.c} กลุ่ม แล้วบวก ${item.b}`, `มี ${item.a} ชิ้น นำออก ${item.b} ชิ้น แล้วเพิ่ม ${item.c} ชิ้น`];
        return choiceQuestion(`เลือกสถานการณ์ที่ตรงกับ ${equation}`, correct, wrong, "คูณหรือหารก่อน แล้วจึงบวกจำนวนที่เหลือ", rng);
    }

    function greaterThanStory(rng) {
        const small = randomInt(1000, 40000, rng), difference = randomInt(100, 20000, rng);
        return numberQuestion(
            `ห้องสมุด A มีหนังสือ ${small.toLocaleString("en-US")} เล่ม ห้องสมุด B มีมากกว่า A อีก ${difference.toLocaleString("en-US")} เล่ม\nห้องสมุด B มีหนังสือกี่เล่ม?`,
            small + difference,
            `${small.toLocaleString("en-US")} + ${difference.toLocaleString("en-US")} = ${(small + difference).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function lessThanStory(rng) {
        const large = randomInt(20000, 90000, rng), difference = randomInt(1000, Math.min(20000, large - 1), rng);
        return numberQuestion(
            `สวน A มีต้นไม้ ${large.toLocaleString("en-US")} ต้น สวน B มีน้อยกว่า A ${difference.toLocaleString("en-US")} ต้น\nสวน B มีต้นไม้กี่ต้น?`,
            large - difference,
            `${large.toLocaleString("en-US")} - ${difference.toLocaleString("en-US")} = ${(large - difference).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function unknownStartStory(rng) {
        const total = randomInt(20000, 99999, rng), added = randomInt(1000, Math.min(15000, total - 1), rng);
        return numberQuestion(
            `ร้านมีเงินจำนวนหนึ่ง รับเพิ่มอีก ${added.toLocaleString("en-US")} บาท แล้วมีเงิน ${total.toLocaleString("en-US")} บาท\nเดิมมีเงินกี่บาท?`,
            total - added,
            `${total.toLocaleString("en-US")} - ${added.toLocaleString("en-US")} = ${(total - added).toLocaleString("en-US")}`,
            0, 100000
        );
    }

    function multiStepStory(rng) {
        const perBox = randomInt(24, 80, rng), boxes = randomInt(8, 24, rng);
        const given = randomInt(30, perBox * boxes - 1, rng);
        return numberQuestion(
            `โรงเรียนมีสมุด ${boxes} กล่อง กล่องละ ${perBox} เล่ม แจกนักเรียนไป ${given} เล่ม\nเหลือสมุดกี่เล่ม?`,
            perBox * boxes - given,
            `(${perBox} × ${boxes}) - ${given} = ${perBox * boxes - given}`,
            0, 100000
        );
    }

    function chooseOperationStory(rng) {
        const multiplier = randomInt(2, 9, rng), groups = randomInt(12, 50, rng), total = multiplier * groups;
        return choiceQuestion(
            `มีลูกแก้ว ${total} ลูก จัดใส่ถุง ถุงละ ${multiplier} ลูก จะใช้กี่ถุง?`,
            `${total} ÷ ${multiplier}`,
            [`${total} + ${multiplier}`, `${total} - ${multiplier}`, `${multiplier} × ${groups}`],
            `แบ่งของทั้งหมดเป็นกลุ่มละ ${multiplier} จึงใช้การหาร`,
            rng
        );
    }

    function createStory(rng) {
        const a = randomInt(100, 999, rng), b = randomInt(100, 999, rng);
        return choiceQuestion(
            `เลือกโจทย์ปัญหาที่ใช้ประโยคสัญลักษณ์ ${a} + ${b}`,
            `มีหนังสือ ${a} เล่ม ได้รับเพิ่ม ${b} เล่ม`,
            [`มีหนังสือ ${a} เล่ม แจกไป ${b} เล่ม`, `มีหนังสือ ${a} เล่ม แบ่ง ${b} กลุ่มเท่ากัน`, `มีหนังสือ ${a} เล่ม กล่องละ ${b} เล่ม`],
            `สถานการณ์ต้องรวมจำนวน ${a} กับ ${b}`,
            rng
        );
    }

    function fractionParts(rng) {
        const denominator = randomInt(2, 12, rng), numerator = randomInt(1, denominator, rng);
        const askNumerator = rng() < 0.5;
        return {
            ...choiceQuestion(
            `เศษส่วน ${numerator}/${denominator} มี${askNumerator ? "ตัวเศษ" : "ตัวส่วน"}เท่าใด?`,
            askNumerator ? numerator : denominator,
            [1, denominator - numerator, numerator + denominator],
            `ใน ${numerator}/${denominator} ตัวเศษคือ ${numerator} และตัวส่วนคือ ${denominator}`,
            rng
            ),
            visual: { type: "fraction", numerator, denominator }
        };
    }

    function properOrOne(rng) {
        const denominator = randomInt(2, 12, rng), numerator = randomInt(1, denominator, rng);
        const answer = numerator === denominator ? "เท่ากับ 1" : "เศษส่วนแท้";
        return choiceQuestion(
            `เศษส่วน ${numerator}/${denominator} เป็นเศษส่วนชนิดใด?`,
            answer,
            ["เท่ากับ 1", "เศษส่วนแท้"],
            numerator === denominator ? `ตัวเศษเท่ากับตัวส่วน จึงมีค่าเท่ากับ 1` : `ตัวเศษน้อยกว่าตัวส่วน จึงเป็นเศษส่วนแท้`,
            rng
        );
    }

    function compareEqualDenominator(rng) {
        const denominator = randomInt(4, 12, rng), a = randomInt(1, denominator, rng), b = randomInt(1, denominator, rng);
        const answer = a < b ? "<" : a > b ? ">" : "=";
        return choiceQuestion(
            `เปรียบเทียบเศษส่วน\n${a}/${denominator} □ ${b}/${denominator}`,
            answer,
            ["<", ">", "="],
            `ตัวส่วนเท่ากัน จึงเปรียบเทียบตัวเศษ: ${a} ${answer} ${b}`,
            rng
        );
    }

    function compareEqualNumerator(rng) {
        const numerator = randomInt(1, 8, rng), d1 = randomInt(numerator + 1, 12, rng), d2 = randomInt(numerator + 1, 12, rng);
        const answer = d1 === d2 ? "=" : d1 < d2 ? "<" : ">";
        return choiceQuestion(
            `เปรียบเทียบเศษส่วน\n${numerator}/${d1} □ ${numerator}/${d2}`,
            answer,
            ["<", ">", "="],
            `ตัวเศษเท่ากัน ส่วนที่มีตัวส่วนน้อยกว่าจะมีขนาดมากกว่า`,
            rng
        );
    }

    function compareHalf(rng) {
        const denominator = randomInt(1, 5, rng) * 2, numerator = randomInt(1, denominator, rng);
        const answer = numerator * 2 < denominator ? "น้อยกว่า 1/2" : numerator * 2 > denominator ? "มากกว่า 1/2" : "เท่ากับ 1/2";
        return choiceQuestion(
            `เศษส่วน ${numerator}/${denominator} เมื่อเทียบกับ 1/2 มีค่าอย่างไร?`,
            answer,
            ["น้อยกว่า 1/2", "มากกว่า 1/2", "เท่ากับ 1/2"],
            `${numerator} ${numerator * 2 < denominator ? "<" : numerator * 2 > denominator ? ">" : "="} ${denominator}/2`,
            rng
        );
    }

    function orderFractions(rng) {
        const denominator = randomInt(5, 12, rng);
        const values = [];
        while (values.length < 4) {
            const numerator = randomInt(1, denominator, rng);
            if (!values.includes(numerator)) values.push(numerator);
        }
        const ascending = rng() < 0.5;
        const ordered = values.slice().sort((a, b) => ascending ? a - b : b - a).map(value => `${value}/${denominator}`);
        const items = values.map(value => `${value}/${denominator}`);
        return orderingQuestion(`เรียงเศษส่วนจาก${ascending ? "น้อยไปมาก" : "มากไปน้อย"}\n${items.join(" · ")}`, items, ordered, ordered.join(" → "), rng);
    }

    function addFractions(rng) {
        const denominator = randomInt(3, 12, rng), a = randomInt(1, denominator - 1, rng), b = randomInt(1, denominator - a, rng);
        return numberQuestion(
            `บวกเศษส่วนที่มีตัวส่วนเท่ากัน\n${a}/${denominator} + ${b}/${denominator} = □`,
            `${a + b}/${denominator}`,
            `${a}/${denominator} + ${b}/${denominator} = ${a + b}/${denominator}`,
            0, denominator
        );
    }

    function subtractFractions(rng) {
        const denominator = randomInt(3, 12, rng), a = randomInt(2, denominator, rng), b = randomInt(1, a - 1, rng);
        return numberQuestion(
            `ลบเศษส่วนที่มีตัวส่วนเท่ากัน\n${a}/${denominator} - ${b}/${denominator} = □`,
            `${a - b}/${denominator}`,
            `${a}/${denominator} - ${b}/${denominator} = ${a - b}/${denominator}`,
            0, denominator
        );
    }

    function fractionStory(rng) {
        const denominator = randomInt(4, 12, rng), a = randomInt(1, denominator - 1, rng), b = randomInt(1, denominator - a, rng);
        return numberQuestion(
            `แบ่งพิซซ่าเป็น ${denominator} ชิ้นเท่ากัน กินไป ${a} ชิ้น แล้วกินเพิ่ม ${b} ชิ้น\nกินพิซซ่าไปเป็นเศษส่วนเท่าใดของทั้งถาด?`,
            `${a + b}/${denominator}`,
            `${a}/${denominator} + ${b}/${denominator} = ${a + b}/${denominator}`,
            0, denominator
        );
    }

    function fractionMatch(rng) {
        const pairs = [
            { left: "3/8", right: "ตัวเศษ 3 ตัวส่วน 8" },
            { left: "1/2", right: "หนึ่งในสองส่วนเท่า ๆ กัน" },
            { left: "5/5", right: "มีค่าเท่ากับ 1" }
        ];
        return matchingQuestion("จับคู่เศษส่วนกับคำอธิบาย", pairs, "ตัวเลขด้านบนคือเศษ ตัวเลขด้านล่างคือส่วน", rng);
    }

    const polygons = [
        { name: "สามเหลี่ยม", sides: 3, angles: 3, symbol: "△" },
        { name: "สี่เหลี่ยมจัตุรัส", sides: 4, angles: 4, symbol: "□" },
        { name: "สี่เหลี่ยมผืนผ้า", sides: 4, angles: 4, symbol: "▭" },
        { name: "ห้าเหลี่ยม", sides: 5, angles: 5, symbol: "⬠" },
        { name: "หกเหลี่ยม", sides: 6, angles: 6, symbol: "⬡" }
    ];
    const symmetricShapes = [
        { key: "square", name: "สี่เหลี่ยมจัตุรัส", axes: 4, sides: 4 },
        { key: "rectangle", name: "สี่เหลี่ยมผืนผ้า", axes: 2, sides: 4 },
        { key: "equilateral", name: "สามเหลี่ยมด้านเท่า", axes: 3, sides: 3 },
        { key: "isosceles", name: "สามเหลี่ยมหน้าจั่ว", axes: 1, sides: 3 },
        { key: "parallelogram", name: "สี่เหลี่ยมด้านขนาน", axes: 0, sides: 4 },
        { key: "pentagon", name: "ห้าเหลี่ยมด้านเท่า", axes: 5, sides: 5 },
        { key: "hexagon", name: "หกเหลี่ยมด้านเท่า", axes: 6, sides: 6 }
    ];

    function identifyPolygon(rng) {
        const shape = polygons[randomInt(0, polygons.length - 1, rng)];
        return choiceQuestion(
            `รูป ${shape.symbol} เรียกว่าอะไร?`,
            shape.name,
            polygons.filter(item => item !== shape).map(item => item.name),
            `รูปนี้มีด้าน ${shape.sides} ด้าน`,
            rng
        );
    }

    function countSides(rng) {
        const shape = polygons[randomInt(0, polygons.length - 1, rng)];
        return numberQuestion(
            `รูป${shape.name}มีด้านตรงกี่ด้าน?`,
            shape.sides,
            `รูป${shape.name}มี ${shape.sides} ด้านตรง`,
            0, 10
        );
    }

    function symmetryAxes(rng) {
        const shape = symmetricShapes[randomInt(0, symmetricShapes.length - 1, rng)];
        return {
            ...numberQuestion(`ภาพรูป${shape.name}มีแกนสมมาตรกี่แกน?`, shape.axes, `รูป${shape.name}มีแกนสมมาตร ${shape.axes} แกน`, 0, 6),
            visual: { type: "symmetry", shape: shape.key }
        };
    }

    function circleSymmetry(rng) {
        const isCircle = rng() < 0.5;
        const shapeName = isCircle ? "วงกลม" : "วงรี";
        const answer = isCircle ? "มีได้ไม่จำกัดจำนวนแกน" : "2 แกน";
        return {
            ...choiceQuestion(
                `รูป${shapeName}มีแกนสมมาตรกี่แกน?`,
                answer,
                ["ไม่มีแกนสมมาตร", "1 แกน", "2 แกน", "มีได้ไม่จำกัดจำนวนแกน"],
                isCircle ? "เส้นผ่านศูนย์กลางทุกเส้นเป็นแกนสมมาตรของวงกลม" : "วงรีมีแกนสมมาตรตามแนวยาวและแนวกว้าง",
                rng
            ),
            visual: { type: "symmetry", shape: isCircle ? "circle" : "ellipse" }
        };
    }

    function symmetryCheck(rng) {
        const shape = symmetricShapes[randomInt(0, symmetricShapes.length - 1, rng)];
        const answer = shape.axes > 0 ? "มีแกนสมมาตร" : "ไม่มีแกนสมมาตร";
        return {
            ...choiceQuestion(
                `รูป${shape.name}มีแกนสมมาตรหรือไม่?`,
                answer,
                ["มีแกนสมมาตร", "ไม่มีแกนสมมาตร"],
                shape.axes > 0 ? `รูปนี้มี ${shape.axes} แกนสมมาตร` : "เมื่อพับครึ่งแล้วสองด้านไม่ทับกัน",
                rng
            ),
            visual: { type: "symmetry", shape: shape.key }
        };
    }

    function symmetryMatch(rng) {
        const shapes = shuffle(symmetricShapes, rng).slice(0, 3);
        return matchingQuestion(
            "จับคู่รูปกับจำนวนแกนสมมาตร",
            shapes.map(shape => ({ left: shape.name, right: String(shape.axes) })),
            "แกนสมมาตรแบ่งรูปออกเป็นสองส่วนที่ทับกันได้พอดี",
            rng
        );
    }

    function reflectPoint(rng) {
        const x = randomInt(1, 3, rng), y = randomInt(1, 5, rng), axis = 4, reflected = 2 * axis - x;
        const letters = "ABCDEFGH";
        return {
            ...choiceQuestion(
                `จุดอยู่ที่ ${letters[x - 1]}${y} และแกนสะท้อนอยู่ที่ x = 4\nจุดสะท้อนอยู่ที่ใด?`,
                `${letters[reflected - 1]}${y}`,
                [`${letters[x - 1]}${6 - y}`, `${letters[8 - x]}${y}`, `${letters[reflected - 1]}${6 - y}`],
                `สะท้อนข้ามแกนโดยอยู่ห่างจากแกนเท่ากันทั้งสองด้าน`,
                rng
            ),
            visual: { type: "reflectionGrid", x, y, axis }
        };
    }

    function symmetryArtwork(rng) {
        const columns = shuffle([1, 2, 3], rng), points = columns.slice(0, randomInt(2, 3, rng)).map(x => ({ x, y: randomInt(1, 5, rng) }));
        const letters = "ABCDEFGH";
        const pairs = points.map(point => ({
            left: `${letters[point.x - 1]}${point.y}`,
            right: `${letters[2 * 4 - point.x - 1]}${point.y}`
        }));
        return {
            ...matchingQuestion(
                "เติมภาพให้สมมาตรเมื่อมีแกนอยู่ที่ x = 4\nจับคู่จุดด้านซ้ายกับจุดที่ต้องวาดด้านขวา",
                pairs,
                "จุดสะท้อนอยู่ห่างจากแกนเท่ากับจุดเดิม แต่อยู่คนละด้าน",
                rng
            ),
            visual: { type: "reflectionGrid", points, axis: 4 }
        };
    }

    function visualizeShape(rng) {
        const shape = symmetricShapes[randomInt(0, symmetricShapes.length - 1, rng)];
        const options = symmetricShapes.map(item => `${item.name}: ${item.axes} แกน`);
        return choiceQuestion(
            `เลือกคำอธิบายที่ตรงกับรูป${shape.name}`,
            `${shape.name}: ${shape.axes} แกน`,
            options.filter(value => !value.startsWith(shape.name)),
            `รูป${shape.name}มี ${shape.axes} แกนสมมาตร`,
            rng
        );
    }

    function rectanglePerimeter(rng) {
        const length = randomInt(8, 80, rng), width = randomInt(4, 50, rng);
        return numberQuestion(
            `รูปสี่เหลี่ยมมุมฉากยาว ${length} ซม. กว้าง ${width} ซม.\nมีความยาวรอบรูปเท่าใด?`,
            2 * (length + width),
            `2 × (${length} + ${width}) = ${2 * (length + width)} ซม.`,
            0, 300
        );
    }

    function rectangleArea(rng) {
        const length = randomInt(5, 90, rng), width = randomInt(3, 50, rng);
        return numberQuestion(
            `รูปสี่เหลี่ยมมุมฉากยาว ${length} ซม. กว้าง ${width} ซม.\nมีพื้นที่กี่ตารางเซนติเมตร?`,
            length * width,
            `${length} × ${width} = ${length * width} ตารางเซนติเมตร`,
            0, 4500
        );
    }

    function missingSide(rng) {
        const length = randomInt(8, 70, rng), width = randomInt(4, 40, rng), perimeter = 2 * (length + width);
        return numberQuestion(
            `รอบรูปสี่เหลี่ยมมุมฉากยาว ${perimeter} ซม. ด้านยาว ${length} ซม.\nด้านกว้างยาวกี่เซนติเมตร?`,
            width,
            `${perimeter} ÷ 2 - ${length} = ${width} ซม.`,
            0, 100
        );
    }

    function gridArea(rng) {
        const rows = randomInt(2, 10, rng), columns = randomInt(2, 12, rng);
        return numberQuestion(
            `รูปสี่เหลี่ยมปูด้วยช่องสี่เหลี่ยมจัตุรัส ${rows} แถว แถวละ ${columns} ช่อง\nมีพื้นที่กี่ตารางหน่วย?`,
            rows * columns,
            `${rows} × ${columns} = ${rows * columns} ตารางหน่วย`,
            0, 120
        );
    }

    function perimeterStory(rng) {
        const length = randomInt(15, 90, rng), width = randomInt(8, 50, rng);
        return numberQuestion(
            `ทำรั้วรอบแปลงผักรูปสี่เหลี่ยมมุมฉาก ยาว ${length} ม. กว้าง ${width} ม.\nต้องใช้รั้วยาวกี่เมตร?`,
            2 * (length + width),
            `2 × (${length} + ${width}) = ${2 * (length + width)} เมตร`,
            0, 300
        );
    }

    function areaStory(rng) {
        const rows = randomInt(8, 30, rng), columns = randomInt(5, 20, rng);
        return numberQuestion(
            `ปูกระเบื้องพื้นรูปสี่เหลี่ยมมุมฉาก กว้าง ${rows} ม. ยาว ${columns} ม.\nมีพื้นที่เท่าใด?`,
            rows * columns,
            `${rows} × ${columns} = ${rows * columns} ตารางเมตร`,
            0, 600
        );
    }

    function measureLength(rng) {
        const value = randomInt(3, 20, rng);
        return {
            ...numberQuestion(`ปลายดินสออยู่ที่ขีด ${value} ซม. บนไม้บรรทัด\nดินสอยาวกี่เซนติเมตร?`, value, `อ่านจาก 0 ถึง ${value} ได้ ${value} ซม.`, 0, 20),
            visual: { type: "ruler", value }
        };
    }

    function convertLength(rng) {
        const unit = randomInt(0, 4, rng);
        if (unit === 0) {
            const centimeters = randomInt(2, 90, rng) * 100;
            return numberQuestion(`${centimeters / 100} เมตร เท่ากับกี่เซนติเมตร?`, centimeters, `${centimeters / 100} × 100 = ${centimeters} ซม.`, 0, 10000);
        }
        if (unit === 1) {
            const millimeters = randomInt(1, 90, rng) * 10;
            return numberQuestion(`${millimeters} มิลลิเมตร เท่ากับกี่เซนติเมตร?`, millimeters / 10, `${millimeters} ÷ 10 = ${millimeters / 10} ซม.`, 0, 1000);
        }
        if (unit === 2) {
            const centimeters = randomInt(1, 90, rng) * 100;
            return numberQuestion(`${centimeters} เซนติเมตร เท่ากับกี่เมตร?`, centimeters / 100, `${centimeters} ÷ 100 = ${centimeters / 100} เมตร`, 0, 100);
        }
        if (unit === 3) {
            const meters = randomInt(1, 20, rng) * 1000;
            return numberQuestion(`${meters / 1000} กิโลเมตร เท่ากับกี่เมตร?`, meters, `${meters / 1000} × 1,000 = ${meters} เมตร`, 0, 20000);
        }
        const kilometers = randomInt(1, 20, rng);
        return numberQuestion(`${kilometers * 1000} เมตร เท่ากับกี่กิโลเมตร?`, kilometers, `${kilometers * 1000} ÷ 1,000 = ${kilometers} กิโลเมตร`, 0, 20);
    }

    function compareLengths(rng) {
        const aMeters = randomInt(1, 8, rng), aCentimeters = randomInt(0, 99, rng);
        const bCentimeters = randomInt(100, 899, rng);
        const a = aMeters * 100 + aCentimeters;
        const answer = a > bCentimeters ? "ริบบิ้น A" : a < bCentimeters ? "ริบบิ้น B" : "ยาวเท่ากัน";
        return choiceQuestion(
            `ริบบิ้น A ยาว ${aMeters} ม. ${aCentimeters} ซม. ริบบิ้น B ยาว ${bCentimeters} ซม.\nเส้นใดยาวกว่า?`,
            answer,
            ["ริบบิ้น A", "ริบบิ้น B", "ยาวเท่ากัน"],
            `${a} ซม. เปรียบเทียบกับ ${bCentimeters} ซม.`,
            rng
        );
    }

    function orderLengths(rng) {
        const values = [];
        while (values.length < 4) {
            const value = randomInt(100, 9999, rng);
            if (!values.includes(value)) values.push(value);
        }
        const items = values.map(value => `${value} มม.`);
        const ordered = values.slice().sort((a, b) => a - b).map(value => `${value} มม.`);
        return orderingQuestion(`เรียงความยาวจากน้อยไปมาก\n${items.join(" · ")}`, items, ordered, ordered.join(" → "), rng);
    }

    function addLengths(rng) {
        const a = randomInt(100, 9000, rng), b = randomInt(100, 9999 - a, rng);
        return numberQuestion(
            `เชือกยาว ${a} มม. ต่อกับอีกเส้นยาว ${b} มม.\nยาวรวมกี่มิลลิเมตร?`,
            a + b,
            `${a} + ${b} = ${a + b} มม.`,
            0, 9999
        );
    }

    function subtractLengths(rng) {
        const longer = randomInt(500, 9999, rng), shorter = randomInt(100, longer - 1, rng);
        return numberQuestion(
            `ไม้เส้นหนึ่งยาว ${longer} มม. อีกเส้นสั้นกว่า ${shorter} มม.\nไม้เส้นที่สั้นยาวกี่มิลลิเมตร?`,
            longer - shorter,
            `${longer} - ${shorter} = ${longer - shorter} มม.`,
            0, 10000
        );
    }

    function distanceStory(rng) {
        const km = randomInt(2, 15, rng), meters = randomInt(100, 900, rng);
        return numberQuestion(
            `รถเดินทาง ${km} กิโลเมตร ${meters} เมตร\nคิดเป็นระยะทางกี่เมตร?`,
            km * 1000 + meters,
            `${km} × 1,000 + ${meters} = ${km * 1000 + meters} เมตร`,
            0, 20000
        );
    }

    function estimateLength(rng) {
        const examples = [
            { item: "ความยาวสนามฟุตบอล", answer: "ประมาณ 100 เมตร", other: ["ประมาณ 100 มิลลิเมตร", "ประมาณ 100 เซนติเมตร", "ประมาณ 100 กิโลเมตร"] },
            { item: "ความยาวยางลบ", answer: "ประมาณ 5 เซนติเมตร", other: ["ประมาณ 5 เมตร", "ประมาณ 5 กิโลเมตร", "ประมาณ 5 มิลลิเมตร"] },
            { item: "ระยะทางระหว่างอำเภอ", answer: "ประมาณ 20 กิโลเมตร", other: ["ประมาณ 20 มิลลิเมตร", "ประมาณ 20 เซนติเมตร", "ประมาณ 20 เมตร"] }
        ];
        const item = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`${item.item}ควรมีความยาวใกล้เคียงเท่าใด?`, item.answer, item.other, `เลือกหน่วยและค่าที่สมเหตุสมผลกับ${item.item}`, rng);
    }

    function lengthToolChoice(rng) {
        const examples = [
            { item: "ความยาวของห้องเรียน", answer: "สายวัดและหน่วยเมตร", wrong: ["ไม้บรรทัดและหน่วยมิลลิเมตร", "เครื่องชั่งและหน่วยกิโลกรัม"] },
            { item: "ความหนาของเหรียญ", answer: "ไม้บรรทัดและหน่วยมิลลิเมตร", wrong: ["สายวัดและหน่วยกิโลเมตร", "ตาชั่งและหน่วยกรัม"] },
            { item: "ระยะทางระหว่างจังหวัด", answer: "แผนที่หรือเครื่องวัดระยะทางและหน่วยกิโลเมตร", wrong: ["ไม้บรรทัดและหน่วยเซนติเมตร", "กระบอกตวงและหน่วยมิลลิลิตร"] }
        ];
        const example = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`วัด${example.item}ควรเลือกเครื่องมือและหน่วยใด?`, example.answer, example.wrong, `เลือกเครื่องมือและหน่วยที่เหมาะกับขนาดของ${example.item}`, rng);
    }

    function multiplyLength(rng) {
        const pieces = randomInt(2, 9, rng), each = randomInt(10, 99, rng);
        return numberQuestion(
            `ริบบิ้น ${pieces} เส้น เส้นละ ${each} เซนติเมตร\nยาวรวมกี่เซนติเมตร?`,
            pieces * each,
            `${pieces} × ${each} = ${pieces * each} เซนติเมตร`,
            0, 1000
        );
    }

    function divideLength(rng) {
        const pieces = randomInt(2, 9, rng), each = randomInt(100, 999, rng), total = pieces * each;
        return numberQuestion(
            `เชือกยาว ${total} เซนติเมตร ตัดเป็น ${pieces} เส้นเท่า ๆ กัน\nแต่ละเส้นยาวกี่เซนติเมตร?`,
            each,
            `${total} ÷ ${pieces} = ${each} เซนติเมตร`,
            0, 9999
        );
    }

    function lengthOperationStory(rng) {
        const laps = randomInt(2, 8, rng), lapLength = randomInt(100, 900, rng), extra = randomInt(50, 500, rng);
        return numberQuestion(
            `นักเรียนวิ่งรอบสนาม ${laps} รอบ รอบละ ${lapLength} เมตร แล้ววิ่งต่ออีก ${extra} เมตร\nวิ่งทั้งหมดกี่เมตร?`,
            laps * lapLength + extra,
            `(${laps} × ${lapLength}) + ${extra} = ${laps * lapLength + extra} เมตร`,
            0, 10000
        );
    }

    function convertWeight(rng) {
        const choice = randomInt(0, 2, rng);
        if (choice === 0) {
            const kg = randomInt(1, 80, rng);
            return numberQuestion(`${kg} กิโลกรัม เท่ากับกี่กรัม?`, kg * 1000, `${kg} × 1,000 = ${kg * 1000} กรัม`, 0, 100000);
        }
        if (choice === 1) {
            const khit = randomInt(1, 90, rng);
            return numberQuestion(`${khit} ขีด เท่ากับกี่กรัม?`, khit * 100, `${khit} × 100 = ${khit * 100} กรัม`, 0, 10000);
        }
        const ton = randomInt(1, 20, rng);
        return numberQuestion(`${ton} เมตริกตัน เท่ากับกี่กิโลกรัม?`, ton * 1000, `${ton} × 1,000 = ${ton * 1000} กิโลกรัม`, 0, 20000);
    }

    function compareWeights(rng) {
        const a = randomInt(1, 9, rng) * 1000 + randomInt(0, 999, rng);
        const b = randomInt(1000, 9999, rng);
        const answer = a > b ? "ถุง A" : a < b ? "ถุง B" : "หนักเท่ากัน";
        return choiceQuestion(
            `ถุง A หนัก ${Math.floor(a / 1000)} กก. ${a % 1000} ก. ถุง B หนัก ${b} ก.\nถุงใดหนักกว่า?`,
            answer,
            ["ถุง A", "ถุง B", "หนักเท่ากัน"],
            `${a} กรัม เปรียบเทียบกับ ${b} กรัม`,
            rng
        );
    }

    function addWeights(rng) {
        const a = randomInt(1, 40, rng), b = randomInt(1, 40, rng);
        return numberQuestion(`ข้าวสารหนัก ${a} กก. รับเพิ่มอีก ${b} กก.\nมีข้าวสารทั้งหมดกี่กิโลกรัม?`, a + b, `${a} + ${b} = ${a + b} กก.`, 0, 100);
    }

    function multiplyWeight(rng) {
        const bags = randomInt(2, 9, rng), each = randomInt(2, 20, rng);
        return numberQuestion(`มี ${bags} ถุง ถุงละ ${each} กิโลกรัม\nมีน้ำหนักรวมกี่กิโลกรัม?`, bags * each, `${bags} × ${each} = ${bags * each} กก.`, 0, 200);
    }

    function tonConversion(rng) {
        const kg = randomInt(1, 9, rng) * 1000;
        return choiceQuestion(
            `${kg.toLocaleString("en-US")} กิโลกรัม เท่ากับกี่เมตริกตัน?`,
            kg / 1000,
            [kg / 100, kg / 10000, kg / 1000 + 1],
            "1 เมตริกตัน = 1,000 กิโลกรัม",
            rng
        );
    }

    function weightStory(rng) {
        const full = randomInt(10, 80, rng), sold = randomInt(1, full - 1, rng);
        return numberQuestion(`ร้านมีแป้ง ${full} กิโลกรัม ขายไป ${sold} กิโลกรัม\nเหลือแป้งกี่กิโลกรัม?`, full - sold, `${full} - ${sold} = ${full - sold} กก.`, 0, 100);
    }

    function chooseScale(rng) {
        const examples = [
            { item: "ส้ม 3 ผล", answer: "เครื่องชั่งครัว ใช้กรัม", wrong: ["เครื่องชั่งรถบรรทุก ใช้ตัน", "ไม้บรรทัด ใช้เซนติเมตร"] },
            { item: "กระสอบข้าวหนักหลายสิบกิโลกรัม", answer: "เครื่องชั่งแบบแท่น ใช้กิโลกรัม", wrong: ["เครื่องชั่งจดหมาย ใช้กรัม", "กระบอกตวง ใช้ลิตร"] },
            { item: "น้ำหนักรถบรรทุก", answer: "เครื่องชั่งรถบรรทุก ใช้เมตริกตัน", wrong: ["ตาชั่งครัว ใช้กรัม", "ไม้บรรทัด ใช้เมตร"] }
        ];
        const example = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`ชั่ง${example.item}ควรเลือกข้อใด?`, example.answer, example.wrong, "เลือกชนิดเครื่องชั่งและหน่วยให้เหมาะกับสิ่งที่ชั่ง", rng);
    }

    function estimateWeight(rng) {
        const examples = [
            { item: "แอปเปิล 1 ผล", answer: "ประมาณ 200 กรัม", wrong: ["ประมาณ 200 กิโลกรัม", "ประมาณ 200 เมตริกตัน"] },
            { item: "นักเรียนชั้นประถมหนึ่งคน", answer: "ประมาณ 30 กิโลกรัม", wrong: ["ประมาณ 30 กรัม", "ประมาณ 30 เมตริกตัน"] },
            { item: "ถุงข้าวสารขนาดใหญ่", answer: "ประมาณ 5 กิโลกรัม", wrong: ["ประมาณ 5 กรัม", "ประมาณ 5 เมตริกตัน"] }
        ];
        const example = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`${example.item}น่าจะหนักใกล้เคียงเท่าใด?`, example.answer, example.wrong, "คาดคะเนโดยพิจารณาขนาดและชนิดของสิ่งของ", rng);
    }

    function readWeightScale(rng) {
        const value = randomInt(1, 9, rng);
        return {
            ...numberQuestion("เข็มบนเครื่องชั่งชี้น้ำหนักเท่าใด? ตอบเป็นกิโลกรัม", value, `อ่านหน้าปัดได้ ${value} กิโลกรัม`, 0, 10),
            visual: { type: "weightScale", value }
        };
    }

    function divideWeight(rng) {
        const bags = randomInt(2, 9, rng), each = randomInt(2, 20, rng) * 100, total = bags * each;
        return numberQuestion(
            `น้ำตาลหนัก ${total} กรัม แบ่งบรรจุถุงเท่ากัน ${bags} ถุง\nถุงละกี่กรัม?`,
            each,
            `${total} ÷ ${bags} = ${each} กรัม`,
            0, 10000
        );
    }

    function weightMultiplyStory(rng) {
        const sacks = randomInt(2, 9, rng), each = randomInt(2, 30, rng);
        return numberQuestion(`ข้าวสาร ${sacks} กระสอบ กระสอบละ ${each} กิโลกรัม\nมีน้ำหนักรวมกี่กิโลกรัม?`, sacks * each, `${sacks} × ${each} = ${sacks * each} กก.`, 0, 300);
    }

    function weightDivideStory(rng) {
        const bags = randomInt(2, 9, rng), each = randomInt(2, 30, rng), total = bags * each;
        return numberQuestion(`แป้งหนัก ${total} กิโลกรัม แบ่งใส่ถุง ${bags} ถุงเท่า ๆ กัน\nถุงละกี่กิโลกรัม?`, each, `${total} ÷ ${bags} = ${each} กก.`, 0, 300);
    }

    function readCapacity(rng) {
        const value = randomInt(1, 5, rng) * 200;
        return {
            ...numberQuestion("กระบอกตวงมีน้ำอยู่ระดับใด? ตอบเป็นมิลลิลิตร", value, `อ่านระดับได้ ${value} มิลลิลิตร`, 0, 1000),
            visual: { type: "beaker", value, max: 1000 }
        };
    }

    function convertCapacity(rng) {
        if (rng() < 0.5) {
            const liters = randomInt(1, 40, rng);
            return numberQuestion(`${liters} ลิตร เท่ากับกี่มิลลิลิตร?`, liters * 1000, `${liters} × 1,000 = ${liters * 1000} มล.`, 0, 50000);
        }
        const ml = randomInt(1, 40, rng) * 1000;
        return numberQuestion(`${ml.toLocaleString("en-US")} มิลลิลิตร เท่ากับกี่ลิตร?`, ml / 1000, `${ml} ÷ 1,000 = ${ml / 1000} ลิตร`, 0, 100);
    }

    function compareCapacity(rng) {
        const a = randomInt(1, 9, rng) * 1000 + randomInt(0, 999, rng);
        const b = randomInt(1, 9, rng) * 1000 + randomInt(0, 999, rng);
        const answer = a > b ? "ภาชนะ A" : a < b ? "ภาชนะ B" : "จุเท่ากัน";
        return choiceQuestion(
            `ภาชนะ A จุ ${a} มล. ภาชนะ B จุ ${b} มล.\nภาชนะใดจุมากกว่า?`,
            answer,
            ["ภาชนะ A", "ภาชนะ B", "จุเท่ากัน"],
            `เปรียบเทียบ ${a} กับ ${b} มิลลิลิตร`,
            rng
        );
    }

    function addCapacity(rng) {
        const a = randomInt(100, 5000, rng), b = randomInt(100, 5000, rng);
        return numberQuestion(`ขวดมีน้ำ ${a} มล. เติมเพิ่ม ${b} มล.\nมีน้ำทั้งหมดกี่มิลลิลิตร?`, a + b, `${a} + ${b} = ${a + b} มล.`, 0, 10000);
    }

    function divideCapacity(rng) {
        const cups = randomInt(2, 9, rng), each = randomInt(100, 900, rng);
        return numberQuestion(`น้ำผลไม้ ${cups * each} มล. เทใส่แก้ว ${cups} ใบเท่า ๆ กัน\nแก้วละกี่มิลลิลิตร?`, each, `${cups * each} ÷ ${cups} = ${each} มล.`, 0, 1000);
    }

    function capacityStory(rng) {
        const start = randomInt(2, 20, rng) * 1000, used = randomInt(1, 15, rng) * 100;
        return numberQuestion(`ถังมีน้ำ ${start} มล. ใช้ไป ${used} มล.\nเหลือน้ำกี่มิลลิลิตร?`, start - used, `${start} - ${used} = ${start - used} มล.`, 0, 30000);
    }

    function subtractCapacity(rng) {
        const full = randomInt(2, 20, rng) * 1000, poured = randomInt(1, Math.floor(full / 1000) - 1, rng) * 1000;
        return numberQuestion(
            `ขวดมีน้ำ ${full} มิลลิลิตร เทออก ${poured} มิลลิลิตร\nเหลือน้ำกี่มิลลิลิตร?`,
            full - poured,
            `${full} - ${poured} = ${full - poured} มล.`,
            0, 30000
        );
    }

    function multiplyCapacity(rng) {
        const bottles = randomInt(2, 9, rng), each = randomInt(1, 9, rng) * 100;
        return numberQuestion(
            `ขวด ${bottles} ใบ ใบละ ${each} มิลลิลิตร\nมีน้ำทั้งหมดกี่มิลลิลิตร?`,
            bottles * each,
            `${bottles} × ${each} = ${bottles * each} มล.`,
            0, 10000
        );
    }

    function capacityToolChoice(rng) {
        const examples = [
            { item: "น้ำในแก้วเล็ก", answer: "ถ้วยตวงขนาดเล็ก หน่วยมิลลิลิตร", wrong: ["ถังใหญ่ หน่วยกิโลเมตร", "ตาชั่ง หน่วยกรัม"] },
            { item: "น้ำในถังเก็บน้ำ", answer: "ภาชนะตวงขนาดใหญ่ หน่วยลิตร", wrong: ["ช้อนชา หน่วยมิลลิเมตร", "ไม้บรรทัด หน่วยเซนติเมตร"] },
            { item: "ข้าวสารแห้ง", answer: "กระบอกตวงของแห้ง หน่วยมิลลิลิตรหรือลิตร", wrong: ["นาฬิกาจับเวลา หน่วยนาที", "เครื่องชั่งน้ำหนัก หน่วยกิโลเมตร"] }
        ];
        const example = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`วัดปริมาตรของ${example.item}ควรเลือกข้อใด?`, example.answer, example.wrong, "เลือกเครื่องตวงและหน่วยมาตรฐานให้เหมาะกับปริมาณ", rng);
    }

    function estimateCapacity(rng) {
        const examples = [
            { item: "ขวดน้ำดื่มขนาดเล็ก", answer: "ประมาณ 500 มิลลิลิตร", wrong: ["ประมาณ 500 ลิตร", "ประมาณ 500 กิโลเมตร"] },
            { item: "ถังน้ำในบ้าน", answer: "ประมาณ 20 ลิตร", wrong: ["ประมาณ 20 มิลลิลิตร", "ประมาณ 20 เซนติเมตร"] },
            { item: "ช้อนตวง", answer: "ประมาณ 5 มิลลิลิตร", wrong: ["ประมาณ 5 ลิตร", "ประมาณ 5 เมตร"] }
        ];
        const example = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`${example.item}มีความจุใกล้เคียงเท่าใด?`, example.answer, example.wrong, "เลือกค่าประมาณและหน่วยที่สมเหตุสมผล", rng);
    }

    function clockVisual(hour, minute) {
        return { type: "clock", hour, minute };
    }

    function clockTime(rng) {
        const hour = randomInt(1, 12, rng), minute = randomInt(0, 11, rng) * 5;
        const answer = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        return { ...choiceQuestion("อ่านเวลาจากหน้าปัดนาฬิกา", answer, [
            `${String(hour === 12 ? 1 : hour + 1).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
            `${String(hour).padStart(2, "0")}:${String((minute + 5) % 60).padStart(2, "0")}`,
            `${String(hour).padStart(2, "0")}:${String((minute + 10) % 60).padStart(2, "0")}`
        ], `เข็มสั้นชี้ ${hour} นาฬิกา เข็มยาวชี้ ${minute} นาที`, rng), visual: clockVisual(hour, minute) };
    }

    function writeClockTime(rng) {
        const hour = randomInt(1, 12, rng), minute = randomInt(0, 11, rng) * 5;
        const answer = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
        return { ...numberQuestion(`เขียนเวลาบนหน้าปัดเป็นชั่วโมง:นาที`, answer, `เข็มสั้น ${hour} นาฬิกา เข็มยาว ${minute} นาที`, 0, 2359), visual: clockVisual(hour, minute) };
    }

    function durationMinutes(rng) {
        const hours = randomInt(1, 5, rng), minutes = randomInt(0, 11, rng) * 5;
        return numberQuestion(
            `ระยะเวลา ${hours} ชั่วโมง ${minutes} นาที คิดเป็นกี่นาที?`,
            hours * 60 + minutes,
            `${hours} × 60 + ${minutes} = ${hours * 60 + minutes} นาที`,
            0, 360
        );
    }

    function minutesToHoursMinutes(rng) {
        const hours = randomInt(1, 5, rng), minutes = randomInt(1, 11, rng) * 5, total = hours * 60 + minutes;
        return numberQuestion(
            `${total} นาที เขียนเป็นกี่ชั่วโมงกี่นาที? ตอบรูปแบบ “ชั่วโมง นาที”`,
            `${hours} ชั่วโมง ${minutes} นาที`,
            `${total} = (${hours} × 60) + ${minutes} นาที`,
            0, 360
        );
    }

    function endTime(rng) {
        const start = randomInt(6, 16, rng) * 60 + randomInt(0, 11, rng) * 5;
        const duration = randomInt(30, 240, rng);
        const end = start + duration;
        const format = total => `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
        return numberQuestion(
            `เริ่มกิจกรรมเวลา ${format(start)} ใช้เวลา ${Math.floor(duration / 60)} ชั่วโมง ${duration % 60} นาที\nกิจกรรมสิ้นสุดเวลาใด? ตอบเป็น HH:MM`,
            format(end),
            `${format(start)} + ${duration} นาที = ${format(end)}`,
            0, 2400
        );
    }

    function elapsedDuration(rng) {
        const start = randomInt(6, 15, rng) * 60 + randomInt(0, 11, rng) * 5;
        const duration = randomInt(30, 240, rng), end = start + duration;
        const format = total => `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
        return numberQuestion(
            `กิจกรรมเริ่ม ${format(start)} และสิ้นสุด ${format(end)}\nใช้เวลากี่นาที?`,
            duration,
            `${end} - ${start} = ${duration} นาที`,
            0, 300
        );
    }

    function compareDurations(rng) {
        const values = [];
        while (values.length < 4) {
            const value = randomInt(30, 500, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ordered = values.slice().sort((a, b) => a - b);
        return orderingQuestion(
            `เรียงระยะเวลาจากสั้นไปยาว (หน่วยนาที)\n${values.join(" · ")}`,
            values.map(value => `${value} นาที`),
            ordered.map(value => `${value} นาที`),
            ordered.map(value => `${value} นาที`).join(" → "),
            rng
        );
    }

    function timeWordProblem(rng) {
        const startHour = randomInt(7, 15, rng), duration = randomInt(45, 180, rng);
        const start = startHour * 60, end = start + duration;
        const fmt = t => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
        return numberQuestion(
            `รถออกเวลา ${fmt(start)} ใช้เวลาเดินทาง ${Math.floor(duration / 60)} ชั่วโมง ${duration % 60} นาที\nรถถึงเวลาใด?`,
            fmt(end),
            `${fmt(start)} + ${duration} นาที = ${fmt(end)}`,
            0, 2400
        );
    }

    function compareMixedDurations(rng) {
        const hours = randomInt(1, 4, rng), minutes = randomInt(0, 59, rng), other = randomInt(30, 300, rng);
        const total = hours * 60 + minutes, answer = total > other ? "ระยะเวลา A" : total < other ? "ระยะเวลา B" : "เท่ากัน";
        return choiceQuestion(
            `ระยะเวลา A คือ ${hours} ชั่วโมง ${minutes} นาที ระยะเวลา B คือ ${other} นาที\nระยะเวลาใดยาวกว่า?`,
            answer,
            ["ระยะเวลา A", "ระยะเวลา B", "เท่ากัน"],
            `${hours} ชั่วโมง ${minutes} นาที = ${total} นาที`,
            rng
        );
    }

    function activityLog(rng) {
        const start = randomInt(8, 13, rng) * 60;
        const durations = [randomInt(20, 50, rng), randomInt(20, 50, rng), randomInt(20, 50, rng)];
        const chosen = randomInt(0, durations.length - 1, rng);
        let current = start;
        const rows = durations.map((duration, index) => {
            const begin = current;
            current += duration;
            return { name: ["อ่านหนังสือ", "ทำกิจกรรมกลุ่ม", "พักกลางวัน"][index], time: formatClock(begin), duration };
        });
        return numberQuestion(
            `บันทึกกิจกรรม\n${rows.map(row => `${row.name} | ${row.time} | ${row.duration} นาที`).join("\n")}\nใช้เวลาทำกิจกรรม “${rows[chosen].name}” กี่นาที?`,
            rows[chosen].duration,
            `อ่านเวลาที่บันทึกไว้ของกิจกรรม ${rows[chosen].name}`,
            0, 60
        );
    }

    function timeAdditionStory(rng) {
        const h = randomInt(1, 3, rng), m = randomInt(10, 55, rng), extra = randomInt(10, 55, rng);
        const total = h * 60 + m + extra;
        return numberQuestion(
            `เดินทาง ${h} ชั่วโมง ${m} นาที แล้วเดินทางต่ออีก ${extra} นาที\nใช้เวลารวมกี่นาที?`,
            total,
            `${h * 60 + m} + ${extra} = ${total} นาที`,
            0, 360
        );
    }

    function timeSubtractionStory(rng) {
        const total = randomInt(2, 5, rng) * 60 + randomInt(0, 59, rng), used = randomInt(10, Math.min(120, total - 1), rng);
        return numberQuestion(
            `มีเวลาอ่านหนังสือ ${Math.floor(total / 60)} ชั่วโมง ${total % 60} นาที ใช้ไปแล้ว ${used} นาที\nเหลือเวลาอีกกี่นาที?`,
            total - used,
            `${total} - ${used} = ${total - used} นาที`,
            0, 360
        );
    }

    function timeMultiplicationStory(rng) {
        const days = randomInt(2, 7, rng), minutes = randomInt(15, 60, rng);
        return numberQuestion(
            `ฝึกอ่านวันละ ${minutes} นาที ติดต่อกัน ${days} วัน\nใช้เวลาฝึกทั้งหมดกี่นาที?`,
            minutes * days,
            `${minutes} × ${days} = ${minutes * days} นาที`,
            0, 500
        );
    }

    function timeDivisionStory(rng) {
        const sessions = randomInt(2, 8, rng), each = randomInt(2, 10, rng) * 15, total = sessions * each;
        return numberQuestion(
            `กิจกรรมใช้เวลารวม ${total} นาที แบ่งเป็น ${sessions} ช่วงเท่า ๆ กัน\nแต่ละช่วงใช้เวลากี่นาที?`,
            each,
            `${total} ÷ ${sessions} = ${each} นาที`,
            0, 150
        );
    }

    function formatClock(totalMinutes) {
        return `${String(Math.floor(totalMinutes / 60)).padStart(2, "0")}:${String(totalMinutes % 60).padStart(2, "0")}`;
    }

    function moneyString(satang) {
        return `${Math.floor(satang / 100)}.${String(satang % 100).padStart(2, "0")}`;
    }

    function coinTotal(rng) {
        const coins = Array.from({ length: randomInt(3, 8, rng) }, () => [25, 50, 100, 200, 500][randomInt(0, 4, rng)]);
        const total = coins.reduce((sum, value) => sum + value, 0);
        return numberQuestion(
            `มีเหรียญ ${coins.map(value => value < 100 ? `${value} สตางค์` : `${value / 100} บาท`).join(" · ")}\nรวมเป็นเงินกี่บาท? ตอบทศนิยมสองตำแหน่ง`,
            moneyString(total),
            `รวมได้ ${Math.floor(total / 100)} บาท ${total % 100} สตางค์`,
            0, 100
        );
    }

    function moneyDecimal(rng) {
        const baht = randomInt(1, 999, rng), satang = [25, 50, 75][randomInt(0, 2, rng)];
        const answer = moneyString(baht * 100 + satang);
        return choiceQuestion(
            `เขียน ${baht} บาท ${satang} สตางค์ด้วยจุดทศนิยมอย่างไร?`,
            answer,
            [moneyString(baht * 100 + (satang + 25) % 100), moneyString((baht + 1) * 100 + satang), moneyString((baht - 1) * 100 + satang)],
            `${baht} บาท ${satang} สตางค์ = ${answer} บาท`,
            rng
        );
    }

    function compareMoney(rng) {
        const a = randomInt(100, 99000, rng), b = randomInt(100, 99000, rng);
        const answer = a < b ? "<" : a > b ? ">" : "=";
        return choiceQuestion(
            `เปรียบเทียบจำนวนเงิน\n${moneyString(a)} บาท □ ${moneyString(b)} บาท`,
            answer,
            ["<", ">", "="],
            `${moneyString(a)} ${answer} ${moneyString(b)}`,
            rng
        );
    }

    function addMoney(rng) {
        const a = randomInt(1000, 40000, rng), b = randomInt(1000, 50000, rng);
        return numberQuestion(
            `มีเงิน ${moneyString(a)} บาท ได้รับเพิ่ม ${moneyString(b)} บาท\nมีเงินรวมกี่บาท?`,
            moneyString(a + b),
            `${moneyString(a)} + ${moneyString(b)} = ${moneyString(a + b)} บาท`,
            0, 1000
        );
    }

    function moneyChange(rng) {
        const price = randomInt(1000, 90000, rng);
        const bill = [2000, 5000, 10000, 20000, 50000, 100000].find(value => value > price);
        return numberQuestion(
            `ของราคา ${moneyString(price)} บาท จ่ายธนบัตร ${moneyString(bill)} บาท\nได้เงินทอนเท่าใด?`,
            moneyString(bill - price),
            `${moneyString(bill)} - ${moneyString(price)} = ${moneyString(bill - price)} บาท`,
            0, 1000
        );
    }

    function moneyMultiply(rng) {
        const unit = randomInt(25, 9900, rng), quantity = randomInt(2, 9, rng);
        return numberQuestion(
            `ดินสอแท่งละ ${moneyString(unit)} บาท ซื้อ ${quantity} แท่ง\nต้องจ่ายเงินกี่บาท?`,
            moneyString(unit * quantity),
            `${moneyString(unit)} × ${quantity} = ${moneyString(unit * quantity)} บาท`,
            0, 1000
        );
    }

    function writePictograph(rng) {
        const chart = makePictograph(rng);
        const pairs = chart.rows.map(row => ({ left: `${row.name}: ${row.count} หน่วย`, right: `${row.icons} รูป` }));
        return matchingQuestion(
            `${pictographText(chart)}\nจับคู่จำนวนข้อมูลกับจำนวนรูปที่ต้องวาด`,
            pairs,
            `นำจำนวนข้อมูลหารด้วย ${chart.key} เพราะ 1 รูปแทน ${chart.key} หน่วย`,
            rng
        );
    }

    function writeOneWayTable(rng) {
        const names = shuffle(["ลูกบอล", "เชือก", "กรรไกร", "สีไม้"], rng).slice(0, 3);
        const counts = shuffle([3, 5, 7, 9, 11, 13], rng).slice(0, names.length);
        const pairs = names.map((name, index) => ({ left: `จำนวน ${name}`, right: `${counts[index]} ชิ้น` }));
        return matchingQuestion(
            `จากการสำรวจพบว่า ${pairs.map(pair => `${pair.left.replace("จำนวน ", "")} ${pair.right}`).join(" · ")}\nจับคู่หัวข้อในตารางกับจำนวน`,
            pairs,
            "บันทึกชื่อหมวดหมู่และจำนวนที่นับได้ในแถวเดียวกันของตาราง",
            rng
        );
    }

    function writeBarChart(rng) {
        const rows = makeBarChart(rng).slice(0, 3);
        const pairs = rows.map(row => ({ left: row.name, right: `${row.value} ช่องสูง` }));
        return matchingQuestion(
            `สร้างแผนภูมิแท่งจากข้อมูล\n${rows.map(row => `${row.name} ${row.value} คน`).join(" · ")}\nจับคู่กิจกรรมกับความสูงแท่ง`,
            pairs,
            "ความสูงของแท่งแสดงจำนวนข้อมูลของแต่ละหมวดหมู่",
            rng
        );
    }

    function activityLogQuestion(rng) {
        const rows = [
            { name: "ทดลองวิทยาศาสตร์", count: randomInt(5, 18, rng) },
            { name: "อ่านหนังสือ", count: randomInt(5, 18, rng) },
            { name: "เล่นกีฬา", count: randomInt(5, 18, rng) }
        ];
        while (new Set(rows.map(row => row.count)).size !== rows.length) rows.forEach(row => { row.count = randomInt(5, 18, rng); });
        const largest = rows.reduce((a, b) => b.count > a.count ? b : a);
        return choiceQuestion(
            `ตารางกิจกรรมที่นักเรียนเลือก\nกิจกรรม | จำนวนนักเรียน\n${rows.map(row => `${row.name} | ${row.count}`).join("\n")}\nกิจกรรมใดมีผู้เลือกมากที่สุด?`,
            largest.name,
            rows.filter(row => row !== largest).map(row => row.name),
            `${largest.name} มีผู้เลือก ${largest.count} คน มากที่สุด`,
            rng
        );
    }

    function ledgerBalance(rng) {
        const opening = randomInt(10000, 50000, rng), income = randomInt(1000, 20000, rng), expense = randomInt(1000, opening + income - 1, rng);
        const ending = opening + income - expense;
        return numberQuestion(
            `บันทึกรายรับรายจ่าย\nเงินต้น ${moneyString(opening)} บาท\nรายรับ ${moneyString(income)} บาท\nรายจ่าย ${moneyString(expense)} บาท\nเหลือเงินเท่าใด?`,
            moneyString(ending),
            `${moneyString(opening)} + ${moneyString(income)} - ${moneyString(expense)} = ${moneyString(ending)} บาท`,
            0, 1000
        );
    }

    function moneyExchange(rng) {
        const note = [20, 50, 100, 500][randomInt(0, 3, rng)];
        const coin = [1, 2, 5, 10][randomInt(0, 3, rng)];
        const count = note / coin;
        return matchingQuestion(
            `แลกเงิน ${note} บาทเป็นเหรียญ ${coin} บาท\nจับคู่จำนวนเหรียญกับมูลค่ารวม`,
            [{ left: "จำนวนเหรียญ", right: `${count} เหรียญ` }, { left: "มูลค่ารวม (บาท)", right: `${note} บาท` }],
            `${note} ÷ ${coin} = ${count} เหรียญ`,
            rng
        );
    }

    function readLedger(rng) {
        const opening = randomInt(100, 500, rng) * 100;
        const income = randomInt(20, 200, rng) * 100;
        const expense = randomInt(10, 100, rng) * 100;
        const balance = opening + income - expense;
        return numberQuestion(
            `อ่านบันทึกรายรับรายจ่าย\nรายการ | รับ (บาท) | จ่าย (บาท)\nเงินต้น | ${moneyString(opening)} | -\nขายของ | ${moneyString(income)} | -\nซื้ออุปกรณ์ | - | ${moneyString(expense)}\nคงเหลือกี่บาท?`,
            moneyString(balance),
            `${moneyString(opening)} + ${moneyString(income)} - ${moneyString(expense)} = ${moneyString(balance)} บาท`,
            0, 1000
        );
    }

    function classifyLedgerItems(rng) {
        const examples = [
            { action: "ขายผักได้เงิน 45 บาท", answer: "บันทึกเป็นรายรับ", other: ["บันทึกเป็นรายจ่าย", "ไม่ต้องบันทึก"] },
            { action: "ซื้อสมุดไป 32 บาท", answer: "บันทึกเป็นรายจ่าย", other: ["บันทึกเป็นรายรับ", "บันทึกเป็นเงินต้น"] },
            { action: "ได้รับเงินค่าขนม 50 บาท", answer: "บันทึกเป็นรายรับ", other: ["บันทึกเป็นรายจ่าย", "บันทึกเป็นหนี้"] }
        ];
        const example = examples[randomInt(0, examples.length - 1, rng)];
        return choiceQuestion(`รายการ “${example.action}” ควรลงบัญชีอย่างไร?`, example.answer, example.other, "เงินที่ได้รับเป็นรายรับ ส่วนเงินที่จ่ายออกเป็นรายจ่าย", rng);
    }

    function makePictograph(rng) {
        const names = shuffle(["แอปเปิล", "กล้วย", "ส้ม", "มะม่วง", "แตงโม"], rng).slice(0, 3);
        const key = [2, 5, 10][randomInt(0, 2, rng)];
        const iconCounts = shuffle([2, 3, 4, 5, 6, 7, 8], rng).slice(0, names.length);
        const rows = names.map((name, index) => {
            const icons = iconCounts[index];
            return { name, icons, count: icons * key, icon: name === "แอปเปิล" ? "🍎" : name === "กล้วย" ? "🍌" : name === "ส้ม" ? "🍊" : name === "มะม่วง" ? "🥭" : "🍉" };
        });
        return { key, rows };
    }

    function pictographText(chart) {
        return `กำหนดให้ 1 รูปแทน ${chart.key} หน่วย\n${chart.rows.map(row => `${row.name}: ${row.icon.repeat(row.icons)}`).join("\n")}`;
    }

    function pictographRead(rng) {
        const chart = makePictograph(rng), row = chart.rows[randomInt(0, chart.rows.length - 1, rng)];
        return numberQuestion(`${pictographText(chart)}\n${row.name}มีทั้งหมดกี่หน่วย?`, row.count, `${row.icons} × ${chart.key} = ${row.count}`, 0, 100);
    }

    function pictographCompare(rng) {
        const chart = makePictograph(rng), row = chart.rows.reduce((best, item) => item.count > best.count ? item : best);
        return choiceQuestion(`${pictographText(chart)}\nสิ่งใดมีจำนวนมากที่สุด?`, row.name, chart.rows.filter(item => item !== row).map(item => item.name), `${row.name}มี ${row.count} หน่วย มากที่สุด`, rng);
    }

    function pictographTotal(rng) {
        const chart = makePictograph(rng), total = chart.rows.reduce((sum, row) => sum + row.count, 0);
        return numberQuestion(`${pictographText(chart)}\nมีทั้งหมดกี่หน่วย?`, total, chart.rows.map(row => row.count).join(" + ") + ` = ${total}`, 0, 300);
    }

    function makeBarChart(rng) {
        const names = shuffle(["อ่านหนังสือ", "วาดรูป", "เล่นกีฬา", "ร้องเพลง"], rng);
        const values = [];
        while (values.length < names.length) {
            const value = randomInt(4, 20, rng);
            if (!values.includes(value)) values.push(value);
        }
        return names.map((name, index) => ({ name, value: values[index] }));
    }

    function barChartRead(rng) {
        const rows = makeBarChart(rng), row = rows[randomInt(0, rows.length - 1, rng)];
        return {
            ...numberQuestion(`แผนภูมิแท่งแสดงจำนวนนักเรียนที่เลือกกิจกรรม\nแท่ง “${row.name}” แทนกี่คน?`, row.value, `อ่านค่าจากแท่ง ${row.name} ได้ ${row.value} คน`, 0, 20),
            visual: { type: "barChart", rows }
        };
    }

    function barChartDifference(rng) {
        const rows = makeBarChart(rng).slice(0, 3), high = rows.reduce((a, b) => b.value > a.value ? b : a), low = rows.reduce((a, b) => b.value < a.value ? b : a);
        return {
            ...numberQuestion(`จากแผนภูมิแท่ง ${high.name} มากกว่า ${low.name} กี่คน?`, high.value - low.value, `${high.value} - ${low.value} = ${high.value - low.value}`, 0, 20),
            visual: { type: "barChart", rows }
        };
    }

    function tableRead(rng) {
        const rows = [
            { name: "ดินสอ", start: randomInt(20, 50, rng), sold: randomInt(2, 15, rng) },
            { name: "ยางลบ", start: randomInt(20, 50, rng), sold: randomInt(2, 15, rng) },
            { name: "สมุด", start: randomInt(20, 50, rng), sold: randomInt(2, 15, rng) }
        ];
        const row = rows[randomInt(0, rows.length - 1, rng)];
        const prompt = `อ่านตารางสินค้า\nรายการ | มีตอนเช้า | ขายไป\n${rows.map(item => `${item.name} | ${item.start} | ${item.sold}`).join("\n")}\n${row.name}เหลือกี่ชิ้น?`;
        return numberQuestion(prompt, row.start - row.sold, `${row.start} - ${row.sold} = ${row.start - row.sold}`, 0, 60);
    }

    function twoWayTable(rng) {
        const a = randomInt(5, 25, rng), b = randomInt(5, 25, rng), c = randomInt(5, 25, rng), d = randomInt(5, 25, rng);
        const askRow = rng() < 0.5;
        const answer = askRow ? a + b : a + c;
        return numberQuestion(
            `ตารางกิจกรรมที่นักเรียนชอบ\nห้อง | ฟุตบอล | ว่ายน้ำ\nป.3/1 | ${a} | ${b}\nป.3/2 | ${c} | ${d}\n${askRow ? "ป.3/1 เลือกกิจกรรมทั้งหมดกี่คน?" : "ชอบฟุตบอลทั้งหมดกี่คน?"}`,
            answer,
            askRow ? `${a} + ${b} = ${answer}` : `${a} + ${c} = ${answer}`,
            0, 50
        );
    }

    function dataCollection(rng) {
        const questions = [
            { prompt: "ต้องการทราบผลไม้ที่เพื่อนชอบมากที่สุด ควรเก็บข้อมูลอย่างไร?", answer: "สอบถามเพื่อน", wrong: ["ชั่งน้ำหนักผลไม้", "วัดความยาวผลไม้"] },
            { prompt: "ต้องการนับรถที่ผ่านหน้าโรงเรียนใน 10 นาที ควรเก็บข้อมูลอย่างไร?", answer: "สังเกตและนับ", wrong: ["สอบถามสีที่ชอบ", "วัดความสูงรถทุกคัน"] },
            { prompt: "ต้องการทราบจำนวนนักเรียนในแต่ละห้อง ควรทำอย่างไร?", answer: "ตรวจรายชื่อและนับ", wrong: ["คาดคะเนจากเสียง", "สอบถามเฉพาะนักเรียนหนึ่งคน"] }
        ];
        const item = questions[randomInt(0, questions.length - 1, rng)];
        return choiceQuestion(item.prompt, item.answer, item.wrong, `เลือกวิธีที่เก็บข้อมูลตรงกับคำถาม`, rng);
    }

    function orderData(rng) {
        const rows = makeBarChart(rng);
        const ordered = rows.slice().sort((a, b) => a.value - b.value);
        return orderingQuestion(
            `เรียงกิจกรรมจากจำนวนนักเรียนน้อยไปมาก\n${rows.map(row => `${row.name} ${row.value} คน`).join(" · ")}`,
            rows.map(row => `${row.name} ${row.value} คน`),
            ordered.map(row => `${row.name} ${row.value} คน`),
            ordered.map(row => row.name).join(" → "),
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
    root.Primary3Questions = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;

    function createSvgElement(tag, attributes) {
        const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.keys(attributes).forEach(key => element.setAttribute(key, attributes[key]));
        return element;
    }

    function renderVisual(container, visual) {
        if (!visual) return;
        const svg = createSvgElement("svg", { viewBox: "0 0 240 160", role: "img", "aria-label": "ภาพประกอบโจทย์" });
        if (visual.type === "clock") {
            const cx = 120, cy = 80, radius = 62;
            svg.appendChild(createSvgElement("circle", { cx, cy, r: radius, fill: "#fff", stroke: "#47617a", "stroke-width": 4 }));
            for (let i = 0; i < 12; i++) {
                const angle = i * Math.PI / 6 - Math.PI / 2;
                const text = createSvgElement("text", { x: cx + Math.cos(angle) * 46, y: cy + Math.sin(angle) * 46 + 5, "text-anchor": "middle", "font-size": 13, fill: "#1d3145" });
                text.textContent = String(i === 0 ? 12 : i);
                svg.appendChild(text);
            }
            const minuteAngle = visual.minute * Math.PI / 30 - Math.PI / 2;
            const hourAngle = ((visual.hour % 12) + visual.minute / 60) * Math.PI / 6 - Math.PI / 2;
            svg.appendChild(createSvgElement("line", { x1: cx, y1: cy, x2: cx + Math.cos(minuteAngle) * 45, y2: cy + Math.sin(minuteAngle) * 45, stroke: "#1976d2", "stroke-width": 4, "stroke-linecap": "round" }));
            svg.appendChild(createSvgElement("line", { x1: cx, y1: cy, x2: cx + Math.cos(hourAngle) * 29, y2: cy + Math.sin(hourAngle) * 29, stroke: "#e85a71", "stroke-width": 6, "stroke-linecap": "round" }));
            svg.appendChild(createSvgElement("circle", { cx, cy, r: 4, fill: "#1d3145" }));
        } else if (visual.type === "fraction") {
            const left = 20, top = 60, width = 200 / visual.denominator;
            for (let i = 0; i < visual.denominator; i++) {
                svg.appendChild(createSvgElement("rect", { x: left + i * width, y: top, width, height: 38, fill: i < visual.numerator ? "#75b6d2" : "#fff", stroke: "#315a78", "stroke-width": 2 }));
            }
            const label = createSvgElement("text", { x: 120, y: 125, "text-anchor": "middle", "font-size": 18, fill: "#1d3145" });
            label.textContent = `${visual.numerator}/${visual.denominator}`;
            svg.appendChild(label);
        } else if (visual.type === "symmetry") {
            const shape = visual.shape;
            if (shape === "square") svg.appendChild(createSvgElement("rect", { x: 65, y: 25, width: 110, height: 110, fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "rectangle") svg.appendChild(createSvgElement("rect", { x: 45, y: 40, width: 150, height: 80, fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "equilateral") svg.appendChild(createSvgElement("polygon", { points: "120,22 50,138 190,138", fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "isosceles") svg.appendChild(createSvgElement("polygon", { points: "120,25 55,138 185,138", fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "parallelogram") svg.appendChild(createSvgElement("polygon", { points: "75,35 190,35 165,125 50,125", fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "circle") svg.appendChild(createSvgElement("circle", { cx: 120, cy: 80, r: 54, fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "ellipse") svg.appendChild(createSvgElement("ellipse", { cx: 120, cy: 80, rx: 76, ry: 45, fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "pentagon") svg.appendChild(createSvgElement("polygon", { points: "120,22 177,63 155,130 85,130 63,63", fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
            if (shape === "hexagon") svg.appendChild(createSvgElement("polygon", { points: "120,23 169,51 169,107 120,135 71,107 71,51", fill: "#d9eff6", stroke: "#315a78", "stroke-width": 3 }));
        } else if (visual.type === "reflectionGrid") {
            const left = 35, top = 20, cell = 22;
            for (let x = 0; x <= 8; x++) svg.appendChild(createSvgElement("line", { x1: left + x * cell, y1: top, x2: left + x * cell, y2: top + 5 * cell, stroke: "#c5d6e2", "stroke-width": 1 }));
            for (let y = 0; y <= 5; y++) svg.appendChild(createSvgElement("line", { x1: left, y1: top + y * cell, x2: left + 8 * cell, y2: top + y * cell, stroke: "#c5d6e2", "stroke-width": 1 }));
            for (let x = 1; x <= 8; x++) {
                const label = createSvgElement("text", { x: left + x * cell, y: top + 5 * cell + 16, "text-anchor": "middle", "font-size": 10, fill: "#1d3145" });
                label.textContent = "ABCDEFGH"[x - 1];
                svg.appendChild(label);
            }
            for (let y = 1; y <= 5; y++) {
                const label = createSvgElement("text", { x: left - 12, y: top + (5 - y) * cell + 4, "text-anchor": "middle", "font-size": 10, fill: "#1d3145" });
                label.textContent = String(y);
                svg.appendChild(label);
            }
            svg.appendChild(createSvgElement("line", { x1: left + visual.axis * cell, y1: top, x2: left + visual.axis * cell, y2: top + 5 * cell, stroke: "#db6473", "stroke-width": 3, "stroke-dasharray": "5 4" }));
            const points = visual.points || [{ x: visual.x, y: visual.y }];
            points.forEach(point => svg.appendChild(createSvgElement("circle", { cx: left + point.x * cell, cy: top + (5 - point.y) * cell, r: 6, fill: "#287e91" })));
        } else if (visual.type === "ruler") {
            svg.appendChild(createSvgElement("rect", { x: 18, y: 62, width: 204, height: 38, rx: 5, fill: "#f6d877", stroke: "#8a6e16", "stroke-width": 2 }));
            for (let i = 0; i <= 20; i++) {
                const x = 20 + i * 10;
                svg.appendChild(createSvgElement("line", { x1: x, y1: 64, x2: x, y2: i % 5 === 0 ? 87 : 75, stroke: "#463b1b", "stroke-width": 1.5 }));
            }
            const marker = 20 + Math.min(visual.value, 20) * 10;
            svg.appendChild(createSvgElement("line", { x1: 20, y1: 48, x2: marker, y2: 48, stroke: "#e85a71", "stroke-width": 4, "stroke-linecap": "round" }));
        } else if (visual.type === "beaker") {
            svg.appendChild(createSvgElement("path", { d: "M75 25 L165 25 L158 140 L82 140 Z", fill: "#fff", stroke: "#315a78", "stroke-width": 3 }));
            const fillHeight = visual.value / visual.max * 100;
            svg.appendChild(createSvgElement("rect", { x: 83, y: 138 - fillHeight, width: 74, height: fillHeight, fill: "#75b6d2" }));
            for (let i = 1; i <= 5; i++) {
                const y = 138 - i * 20;
                svg.appendChild(createSvgElement("line", { x1: 157, y1: y, x2: 170, y2: y, stroke: "#315a78", "stroke-width": 2 }));
                const text = createSvgElement("text", { x: 176, y: y + 4, "font-size": 10, fill: "#1d3145" });
                text.textContent = String(i * 200);
                svg.appendChild(text);
            }
        } else if (visual.type === "weightScale") {
            const cx = 120, cy = 105, radius = 46;
            svg.appendChild(createSvgElement("path", { d: `M74 ${cy} A46 46 0 0 1 166 ${cy}`, fill: "none", stroke: "#315a78", "stroke-width": 4 }));
            for (let i = 0; i <= 10; i++) {
                const angle = Math.PI - i * Math.PI / 10;
                const outerX = cx + Math.cos(angle) * radius, outerY = cy - Math.sin(angle) * radius;
                const innerX = cx + Math.cos(angle) * (radius - (i % 2 === 0 ? 9 : 5));
                const innerY = cy - Math.sin(angle) * (radius - (i % 2 === 0 ? 9 : 5));
                svg.appendChild(createSvgElement("line", { x1: outerX, y1: outerY, x2: innerX, y2: innerY, stroke: "#315a78", "stroke-width": 2 }));
                if (i % 2 === 0) {
                    const label = createSvgElement("text", { x: cx + Math.cos(angle) * 31, y: cy - Math.sin(angle) * 31 + 4, "text-anchor": "middle", "font-size": 10, fill: "#1d3145" });
                    label.textContent = String(i);
                    svg.appendChild(label);
                }
            }
            const pointerAngle = Math.PI - visual.value * Math.PI / 10;
            svg.appendChild(createSvgElement("line", { x1: cx, y1: cy, x2: cx + Math.cos(pointerAngle) * 27, y2: cy - Math.sin(pointerAngle) * 27, stroke: "#e85a71", "stroke-width": 4, "stroke-linecap": "round" }));
            svg.appendChild(createSvgElement("circle", { cx, cy, r: 5, fill: "#1d3145" }));
            svg.appendChild(createSvgElement("rect", { x: 82, y: 120, width: 76, height: 22, rx: 5, fill: "#d8e6ee", stroke: "#315a78", "stroke-width": 2 }));
        } else if (visual.type === "barChart") {
            const max = Math.max(...visual.rows.map(row => row.value));
            const chartLeft = 42, chartTop = 18, chartHeight = 105, barWidth = 28, gap = 22;
            for (let i = 0; i < visual.rows.length; i++) {
                const row = visual.rows[i], x = chartLeft + i * (barWidth + gap), height = row.value / max * chartHeight;
                svg.appendChild(createSvgElement("rect", { x, y: chartTop + chartHeight - height, width: barWidth, height, rx: 3, fill: "#56a8b8" }));
                const number = createSvgElement("text", { x: x + barWidth / 2, y: chartTop + chartHeight - height - 5, "text-anchor": "middle", "font-size": 11, fill: "#1d3145" });
                number.textContent = String(row.value);
                svg.appendChild(number);
                const label = createSvgElement("text", { x: x + barWidth / 2, y: chartTop + chartHeight + 18, "text-anchor": "middle", "font-size": 10, fill: "#1d3145" });
                label.textContent = row.name.slice(0, 5);
                svg.appendChild(label);
            }
            svg.appendChild(createSvgElement("line", { x1: 34, y1: chartTop + chartHeight, x2: 222, y2: chartTop + chartHeight, stroke: "#315a78", "stroke-width": 2 }));
        }
        container.appendChild(svg);
    }

    function renderPrompt(element, prompt, topic) {
        const containsShapeSymbols = /[○△◯◇☆●▲▭⬭⬠⬡]/.test(prompt);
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
                    : String(value).trim().toLowerCase().replace(/[\s,]/g, "") === String(question.answer).trim().toLowerCase().replace(/[\s,]/g, "");
            if (answers.dataset.answered === "true") return;
            answers.dataset.answered = "true";
            if (correct) result.textContent = "ถูกต้อง เก่งมาก!";
            else result.textContent = `ลองดูคำอธิบาย: ${Array.isArray(question.answerOrder) ? question.answerOrder.join(" → ") : Array.isArray(question.pairs) ? question.pairs.map(pair => `${pair.left} = ${pair.right}`).join(" · ") : question.answer}`;
            result.className = `p3-result ${correct ? "is-correct" : "is-incorrect"}`;
            explanation.textContent = question.explanation;
            answers.querySelectorAll("button,input,select").forEach(control => { control.disabled = true; });
            answers.dispatchEvent(new CustomEvent("p3answered", { bubbles: true, detail: { correct } }));
        };

        if (question.format === "choice") {
            question.choices.forEach(choice => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "p3-choice";
                button.textContent = choice;
                button.addEventListener("click", () => submit(choice));
                answers.appendChild(button);
            });
        } else if (question.format === "input") {
            const form = document.createElement("form");
            form.className = "p3-answer-row";
            const input = document.createElement("input");
            input.type = "text";
            input.inputMode = /^\d+(?:\.\d+)?$/.test(String(question.answer)) ? "decimal" : "text";
            input.autocomplete = "off";
            input.setAttribute("aria-label", "คำตอบ");
            input.placeholder = "พิมพ์คำตอบ";
            const button = document.createElement("button");
            button.type = "submit";
            button.className = "p3-submit";
            button.textContent = "ตรวจคำตอบ";
            form.addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
            form.append(input, button);
            answers.appendChild(form);
            input.focus();
        } else if (question.format === "order") {
            const selects = [];
            question.items.forEach((item, index) => {
                const row = document.createElement("label");
                row.className = "p3-sort-row";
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
            button.className = "p3-submit";
            button.textContent = "ตรวจลำดับ";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        } else if (question.format === "match") {
            const selects = [];
            question.pairs.forEach(pair => {
                const row = document.createElement("label");
                row.className = "p3-match-row";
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
            button.className = "p3-submit";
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
        answers.addEventListener("p3answered", event => {
            if (event.detail.correct) score++;
            const next = document.createElement("button");
            next.type = "button";
            next.className = "p3-submit p3-next";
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
