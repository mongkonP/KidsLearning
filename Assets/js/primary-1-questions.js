(function (root) {
    "use strict";

    const totalQuestions = 5;
    const topics = {
        numbers: {
            title: "จำนวน 0–100 และค่าประจำหลัก",
            templates: [countToTen, countToTwenty, countWithoutCountingSmall, countWithoutCountingLarge, countBundlesTo100, countByTens, arabicToThai, thaiToArabic, arabicToThai100, thaiToArabic100, numberInDailyLife, evenOrOdd, tensAndOnes, expandedForm, placeValueTo100, expandedFormTo100, reverseExpandedForm]
        },
        relations: {
            title: "เปรียบเทียบและเรียงลำดับ 0–100",
            templates: [equalOrDifferent, compareSize, compareTo100, orderNumbers, orderTo100, missingNumber, missingInHundredSequence, numberLinePosition, compareOnNumberLine]
        },
        "part-whole": {
            title: "ส่วนย่อยและส่วนรวม",
            templates: [
                partWholeWithinFive,
                partWholeWithinTen,
                partWholeSixToTen,
                partWholeTenToTwenty,
                combineParts,
                splitWithZero,
                partWholeToAddition
            ]
        },
        addition: {
            title: "การบวก ผลรวมไม่เกิน 10",
            templates: [addWithinTen, addZero, addOnNumberLine, addPictureGroups, additionSignInEquation, doubles, commutativeAddition, makeTen, additionStory]
        },
        "addition-20": {
            title: "การบวก ผลรวมไม่เกิน 20",
            templates: [addWithinTwenty, twoDigitPlusOneToTwenty, threeAddendsToTwenty, nearDoublesToTwenty, commutativeToTwenty, missingAddendToTwenty, makeTenToTwenty]
        },
        "addition-100": {
            title: "การบวกจำนวนไม่เกิน 100",
            templates: [addTwoDigitOneDigitNoCarry, addTwoDigitOneDigitCarry, addTwoDigitTwoDigitNoCarry, addTwoDigitTwoDigitCarry, addThreeNumbersTo100, verticalAdditionTo100]
        },
        subtraction: {
            title: "การลบจำนวนไม่เกิน 20",
            templates: [subtractNumbers, subtractWithinTen, subtractByRemoval, subtractByComparison, subtractZero, subtractTenFrame, subtractOnNumberLine, subtractionSignInEquation, countUpToDifference, subtractThreeToTwenty, missingSubtrahend, subtractionStory]
        },
        "subtraction-100": {
            title: "การลบจำนวนไม่เกิน 100",
            templates: [subtractTwoDigitOneDigitNoBorrow, subtractTwoDigitOneDigitBorrow, subtractTwoDigitTwoDigitNoBorrow, subtractTwoDigitTwoDigitBorrow, verticalSubtractionTo100]
        },
        equations: {
            title: "ตัวไม่ทราบค่าและความสัมพันธ์บวก–ลบ",
            templates: [missingAddendToTwenty, missingFirstAddendToTwenty, missingAddendTo100, missingFirstAddendTo100, missingSubtrahend, missingSubtrahendTo100, missingMinuend, missingMinuendTo100, inverseAdditionToSubtraction, inverseAdditionToSubtraction100, inverseSubtractionToAddition, inverseSubtractionToAddition100, checkInverseFact, checkInverseFact100]
        },
        "word-problems": {
            title: "โจทย์ปัญหาและการสร้างประโยคสัญลักษณ์",
            templates: [additionStory, subtractionStory, comparisonStoryToTwenty, comparisonLessStoryToTwenty, unknownStoryToTwenty, unknownSubtractionStoryToTwenty, additionStoryTo100, subtractionStoryTo100, comparisonStoryTo100, comparisonLessStoryTo100, unknownStoryTo100, unknownSubtractionStoryTo100, chooseStoryForEquation, visualStoryToEquation, textStripToEquation]
        },
        spatial: {
            title: "ตำแหน่ง ทิศทาง และอันดับที่",
            templates: [objectPosition, whatFollows, leftRightPosition, verticalPosition, insideOutsidePosition, betweenPosition, arrangeByClue]
        },
        patterns: {
            title: "แบบรูปของรูปทรงและจำนวน",
            templates: [shapePatternAB, shapePatternAAB, shapePatternABC, constructShapePattern, numberPatternUpOne, numberPatternDownOne, numberPatternUpTen, numberPatternDownTen, numberPatternMixed]
        },
        geometry: {
            title: "รูปเรขาคณิต 2 มิติและ 3 มิติ",
            templates: [identifyTwoDimensionalShape, sidesOfShape, classifyTwoOrThreeDimensional, objectToSolid, featuresOfSolid, matchShapeDescription, chooseStencilOutline]
        },
        pictographs: {
            title: "แผนภูมิรูปภาพและรอยขีด",
            templates: [pictographCount, pictographCompare, pictographTotal, pictographDifference, tallyChartQuestion, constructTallyFromCount, chartFromObjects, constructPictograph]
        },
        weight: {
            title: "การชั่งและเปรียบเทียบน้ำหนัก",
            templates: [nonstandardWeight, balanceScale, weightInKilograms, estimateKilograms, compareKilograms, weightInKhits, compareKhits, springScale, weightWordProblem]
        },
        length: {
            title: "การวัดความยาวและความสูง",
            templates: [nonstandardLength, nonstandardHeight, compareNonstandardLength, compareLengths, compareHeightCentimeters, measureCentimeters, measureHeightCentimeters, measureHeightMeters, estimateCentimeters, measureMeters, compareCentimetersAndMeters, lengthWordProblem, lengthHeightProblem]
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

    function nonstandardHeight(rng) {
        const blocks = randomInt(2, 8, rng);
        return numericQuestion(
            `ตู้หนังสือสูงเท่ากับ ${"🧱 ".repeat(blocks)}\nถ้าบล็อกหนึ่งก้อนแทน 1 หน่วย ตู้หนังสือสูงกี่หน่วย?`,
            blocks,
            `นับบล็อกที่วางซ้อนกันได้ ${blocks} ก้อน`,
            rng, 0, 10
        );
    }

    function additionSignInEquation(rng) {
        const first = randomInt(0, 9, rng);
        const second = randomInt(0, 10 - first, rng);
        return textQuestion(
            `เติมเครื่องหมายให้ประโยคสัญลักษณ์ถูกต้อง\n${first} □ ${second} = ${first + second}`,
            "+",
            `รวม ${first} กับ ${second} จึงใช้เครื่องหมายบวก`,
            ["+", "-", "="], rng
        );
    }

    function compareHeightCentimeters(rng) {
        const first = randomInt(30, 100, rng);
        let second = randomInt(30, 100, rng);
        while (second === first) second = randomInt(30, 100, rng);
        const answer = first > second ? "ต้นไม้ A" : "ต้นไม้ B";
        return textQuestion(
            `ต้นไม้ A สูง ${first} เซนติเมตร และต้นไม้ B สูง ${second} เซนติเมตร\nต้นไม้ใดสูงกว่า?`,
            answer,
            `${Math.max(first, second)} เซนติเมตรสูงกว่า ${Math.min(first, second)} เซนติเมตร`,
            ["ต้นไม้ A", "ต้นไม้ B"], rng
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

    function countWithoutCountingSmall(rng) {
        const layouts = [
            "●",
            "● ●",
            "● ● ●",
            "● ●\n● ●",
            "● ● ●\n● ●"
        ];
        const count = randomInt(1, layouts.length, rng);
        return numericQuestion(
            `มองกลุ่มจุดแล้วบอกจำนวน โดยไม่ไล่นับทีละจุด\n${layouts[count - 1]}`,
            count,
            `จัดกลุ่มจุดแล้วเห็นทั้งหมด ${count} จุด`,
            rng, 0, 5
        );
    }

    function countWithoutCountingLarge(rng) {
        const count = randomInt(6, 10, rng);
        const layout = `${"● ".repeat(5)}\n${"● ".repeat(count - 5)}`;
        return numericQuestion(
            `มองกลุ่มจุดที่จัดเป็นห้าแล้วบอกจำนวน\n${layout}`,
            count,
            `มีกลุ่มละ 5 หนึ่งกลุ่มและอีก ${count - 5} จุด รวม ${count}`,
            rng, 0, 10
        );
    }

    function subtractionSignInEquation(rng) {
        const first = randomInt(1, 20, rng);
        const second = randomInt(0, first, rng);
        return textQuestion(
            `เติมเครื่องหมายให้ประโยคสัญลักษณ์ถูกต้อง\n${first} □ ${second} = ${first - second}`,
            "-",
            `นำ ${second} ออกจาก ${first} จึงใช้เครื่องหมายลบ`,
            ["-", "+", "="], rng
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
        const value = randomInt(0, 100, rng);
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
            rng, 0, 100
        );
    }

    function evenOrOdd(rng) {
        const value = randomInt(0, 100, rng);
        const answer = value % 2 === 0 ? "จำนวนคู่" : "จำนวนคี่";
        return textQuestion(
            `จำนวน ${value} เป็นจำนวนคู่หรือจำนวนคี่?`,
            answer,
            `${value} ${value % 2 === 0 ? "หารด้วย 2 ลงตัว จึงเป็นจำนวนคู่" : "หารด้วย 2 เหลือเศษ 1 จึงเป็นจำนวนคี่"}`,
            ["จำนวนคู่", "จำนวนคี่"],
            rng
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
            rng, 0, maxTotal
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

    function subtractWithinTen(rng) {
        const first = randomInt(0, 10, rng);
        const second = randomInt(0, first, rng);
        const answer = first - second;
        return numericQuestion(
            `${first} - ${second} = □\nหาผลลบเมื่อจำนวนไม่เกิน 10`,
            answer,
            `${first} เอาออก ${second} เหลือ ${answer}`,
            rng, 0, 10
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

    function countBundlesTo100(rng) {
        const tens = randomInt(1, 10, rng);
        const ones = tens === 10 ? 0 : randomInt(0, 9, rng);
        const answer = tens * 10 + ones;
        const bundles = "▣ ".repeat(tens);
        const singles = "● ".repeat(ones);
        return numericQuestion(
            `หนึ่งมัดแทน 10 หน่วย\n${bundles}${singles}\nมีทั้งหมดกี่หน่วย?`,
            answer,
            `${tens} มัดกับ ${ones} หน่วย รวมเป็น ${answer}`,
            rng, 0, 100
        );
    }

    function countByTens(rng) {
        const steps = randomInt(2, 8, rng);
        const start = randomInt(0, 10 - steps, rng) * 10;
        const missingIndex = randomInt(1, steps - 1, rng);
        const answer = start + missingIndex * 10;
        const sequence = Array.from({ length: steps + 1 }, (_, index) =>
            index === missingIndex ? "□" : String(start + index * 10)
        );
        return numericQuestion(
            `เติมจำนวนที่หายไปในแบบรูป\n${sequence.join(", ")}`,
            answer,
            `แบบรูปเพิ่มทีละ 10 จึงได้ ${answer}`,
            rng, 0, 100
        );
    }

    function arabicToThai100(rng) {
        const value = randomInt(0, 100, rng);
        const correct = thaiDigits(value);
        return textQuestion(
            `จำนวน ${value} เขียนเป็นเลขไทยข้อใด?`,
            correct,
            `${value} เขียนเป็นเลขไทยได้ ${correct}`,
            Array.from({ length: 101 }, (_, number) => thaiDigits(number)),
            rng
        );
    }

    function thaiToArabic100(rng) {
        const value = randomInt(0, 100, rng);
        return numericQuestion(
            `เลขไทย ${thaiDigits(value)} มีค่าเท่าใด?`,
            value,
            `เลขไทย ${thaiDigits(value)} ตรงกับเลข ${value}`,
            rng, 0, 100
        );
    }

    function placeValueTo100(rng) {
        const value = randomInt(10, 99, rng);
        const askTens = rng() < 0.5;
        const digit = askTens ? Math.floor(value / 10) : value % 10;
        const answer = askTens ? digit * 10 : digit;
        return numericQuestion(
            `จำนวน ${value} มีเลขโดดในหลัก${askTens ? "สิบ" : "หน่วย"}เป็นเท่าใด?`,
            answer,
            `${value} มี ${Math.floor(value / 10)} สิบ และ ${value % 10} หน่วย`,
            rng, 0, askTens ? 90 : 9
        );
    }

    function expandedFormTo100(rng) {
        const value = randomInt(10, 100, rng);
        const tens = Math.floor(value / 10) * 10;
        const ones = value % 10;
        return numericQuestion(
            `${value} = □ + ${ones}\nเติมค่าของหลักสิบ`,
            tens,
            `${value} เขียนในรูปกระจายได้ ${tens} + ${ones}`,
            rng, 0, 100
        );
    }

    function reverseExpandedForm(rng) {
        const tens = randomInt(0, 9, rng) * 10;
        const ones = randomInt(0, 9, rng);
        const value = tens + ones;
        return numericQuestion(
            `${tens} + ${ones} = □\nเขียนเป็นจำนวนเดียว`,
            value,
            `${tens} สิบส่วนกับ ${ones} หน่วย รวมเป็น ${value}`,
            rng, 0, 100
        );
    }

    function compareTo100(rng) {
        const left = randomInt(0, 100, rng);
        let right;
        if (rng() < 0.3) {
            right = left;
        } else {
            do {
                right = randomInt(0, 100, rng);
            } while (right === left);
        }
        const answer = left < right ? "<" : left > right ? ">" : "=";
        return textQuestion(
            `เติมเครื่องหมายเปรียบเทียบ\n${left} □ ${right}`,
            answer,
            `${left} ${answer} ${right}`,
            ["<", ">", "="], rng
        );
    }

    function orderTo100(rng) {
        const length = randomInt(3, 5, rng);
        const values = [];
        while (values.length < length) {
            const value = randomInt(0, 100, rng);
            if (!values.includes(value)) values.push(value);
        }
        const ascending = rng() < 0.5;
        const ordered = values.slice().sort((a, b) => ascending ? a - b : b - a);
        const answer = ordered.join(", ");
        const alternatives = [
            ordered.slice().reverse().join(", "),
            ordered.slice(1).concat(ordered[0]).join(", "),
            values.join(", ")
        ];
        return textQuestion(
            `เรียงจำนวน ${ascending ? "จากน้อยไปมาก" : "จากมากไปน้อย"}\n${shuffle(values, rng).join(", ")}`,
            answer,
            `ลำดับที่ถูกต้องคือ ${answer}`,
            alternatives, rng
        );
    }

    function missingInHundredSequence(rng) {
        const step = rng() < 0.5 ? 1 : 10;
        const length = randomInt(3, 5, rng);
        const start = step === 1 ? randomInt(0, 100 - (length - 1), rng) : randomInt(0, 10 - length, rng) * 10;
        const missingIndex = randomInt(1, length - 1, rng);
        const sequence = Array.from({ length }, (_, index) =>
            index === missingIndex ? "□" : String(start + step * index)
        );
        const answer = start + step * missingIndex;
        return numericQuestion(
            `เติมจำนวนที่หายไป\n${sequence.join(", ")}`,
            answer,
            `แบบรูปเพิ่มทีละ ${step} จึงได้ ${answer}`,
            rng, 0, 100
        );
    }

    function compareOnNumberLine(rng) {
        const left = randomInt(0, 100, rng);
        let right = randomInt(0, 100, rng);
        while (right === left) right = randomInt(0, 100, rng);
        const answer = Math.max(left, right);
        const [smaller, larger] = [left, right].sort((a, b) => a - b);
        return numericQuestion(
            `บนเส้นจำนวน จำนวนใดอยู่ทางขวามากกว่า?\n0 ───── ${smaller} ───── ${larger} ───── 100`,
            answer,
            `${answer} อยู่ทางขวาของอีกจำนวนบนเส้นจำนวน`,
            rng, 0, 100
        );
    }

    function partWholeWithinFive(rng) {
        const total = randomInt(1, 5, rng);
        const part = randomInt(0, total, rng);
        return numericQuestion(
            `ส่วนรวมมี ${total}\n${part} + □ = ${total}\nอีกส่วนมีเท่าใด?`,
            total - part,
            `${part} กับ ${total - part} รวมเป็น ${total}`,
            rng, 0, 5
        );
    }

    function partWholeWithinTen(rng) {
        const total = randomInt(1, 10, rng);
        const part = randomInt(0, total, rng);
        return numericQuestion(
            `กรอบสิบมีจุดทั้งหมด ${total} จุด\n${part} จุดอยู่ด้านบน อีกส่วนมีกี่จุด?`,
            total - part,
            `${part} + ${total - part} = ${total}`,
            rng, 0, 10
        );
    }

    function partWholeSixToTen(rng) {
        return findMissingPart(rng, 6, 10);
    }

    function partWholeTenToTwenty(rng) {
        return findMissingPart(rng, 10, 20);
    }

    function partWholeToAddition(rng) {
        const first = randomInt(0, 10, rng);
        const second = randomInt(0, 10 - first, rng);
        const total = first + second;
        return numericQuestion(
            `ส่วนย่อย ${first} และ ${second} รวมเป็นส่วนรวมเท่าใด?\n${first} + ${second} = □`,
            total,
            `ส่วนย่อยทั้งสองรวมเป็น ${total}`,
            rng, 0, 10
        );
    }

    function addWithinTwenty(rng) {
        const first = randomInt(0, 10, rng);
        const second = randomInt(0, 20 - first, rng);
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 20
        );
    }

    function twoDigitPlusOneToTwenty(rng) {
        const first = randomInt(10, 19, rng);
        const second = randomInt(0, 20 - first, rng);
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □\nบวกจำนวนสองหลักกับจำนวนหนึ่งหลัก`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 20
        );
    }

    function threeAddendsToTwenty(rng) {
        const first = randomInt(0, 10, rng);
        const second = randomInt(0, 10, rng);
        const third = randomInt(0, 20 - first - second, rng);
        const answer = first + second + third;
        return numericQuestion(
            `${first} + ${second} + ${third} = □`,
            answer,
            `${first} + ${second} + ${third} = ${answer}`,
            rng, 0, 20
        );
    }

    function nearDoublesToTwenty(rng) {
        const first = randomInt(1, 9, rng);
        const second = Math.max(0, Math.min(10, first + (rng() < 0.5 ? -1 : 1)));
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □\nใช้ผลบวกของจำนวนที่เท่ากันหรือใกล้กันช่วยคิด`,
            answer,
            `${first} + ${second} = ${answer}`,
            rng, 0, 20
        );
    }

    function commutativeToTwenty(rng) {
        const first = randomInt(0, 10, rng);
        const second = randomInt(0, 20 - first, rng);
        return numericQuestion(
            `${first} + ${second} = ${second} + □`,
            first,
            `สลับที่ตัวบวกได้: ${first} + ${second} = ${second} + ${first}`,
            rng, 0, 20
        );
    }

    function missingAddendToTwenty(rng) {
        const total = randomInt(1, 20, rng);
        const known = randomInt(0, total, rng);
        return numericQuestion(
            `${known} + □ = ${total}`,
            total - known,
            `${total} - ${known} = ${total - known}`,
            rng, 0, 20
        );
    }

    function missingFirstAddendToTwenty(rng) {
        const total = randomInt(1, 20, rng);
        const known = randomInt(0, total, rng);
        return numericQuestion(
            `□ + ${known} = ${total}`,
            total - known,
            `${total} - ${known} = ${total - known}`,
            rng, 0, 20
        );
    }

    function missingAddendTo100(rng) {
        const total = randomInt(1, 100, rng);
        const known = randomInt(0, total, rng);
        return numericQuestion(
            `${known} + □ = ${total}`,
            total - known,
            `${total} - ${known} = ${total - known}`,
            rng, 0, 100
        );
    }

    function missingFirstAddendTo100(rng) {
        const total = randomInt(1, 100, rng);
        const known = randomInt(0, total, rng);
        return numericQuestion(
            `□ + ${known} = ${total}`,
            total - known,
            `${total} - ${known} = ${total - known}`,
            rng, 0, 100
        );
    }

    function makeTenToTwenty(rng) {
        const tens = randomInt(1, 9, rng);
        const remainder = 10 - tens;
        const extra = randomInt(0, 10, rng);
        const answer = 10 + extra;
        return numericQuestion(
            `${tens} + □ + ${extra} = ${answer}\nเติมให้สองจำนวนแรกครบสิบ`,
            remainder,
            `${tens} ต้องเพิ่ม ${remainder} จึงครบสิบ แล้วบวก ${extra} ได้ ${answer}`,
            rng, 0, 10
        );
    }

    function addTwoDigitOneDigitNoCarry(rng) {
        const tens = randomInt(1, 9, rng);
        const ones = randomInt(0, 9, rng);
        const addend = randomInt(0, 9 - ones, rng);
        const first = tens * 10 + ones;
        const answer = first + addend;
        return numericQuestion(
            `${first} + ${addend} = □\nบวกโดยไม่ทด`,
            answer,
            `หลักหน่วย ${ones} + ${addend} ไม่ถึงสิบ; ${first} + ${addend} = ${answer}`,
            rng, 0, 100
        );
    }

    function addTwoDigitOneDigitCarry(rng) {
        const tens = randomInt(1, 8, rng);
        const ones = randomInt(1, 9, rng);
        const addend = randomInt(10 - ones, 9, rng);
        const first = tens * 10 + ones;
        const answer = first + addend;
        return numericQuestion(
            `${first} + ${addend} = □\nบวกโดยมีการทด`,
            answer,
            `หลักหน่วย ${ones} + ${addend} ครบสิบ จึงทด 1 สิบ; ผลบวกคือ ${answer}`,
            rng, 0, 100
        );
    }

    function addTwoDigitTwoDigitNoCarry(rng) {
        const tensA = randomInt(1, 4, rng);
        const tensB = randomInt(1, 9 - tensA, rng);
        const onesA = randomInt(0, 9, rng);
        const onesB = randomInt(0, 9 - onesA, rng);
        const first = tensA * 10 + onesA;
        const second = tensB * 10 + onesB;
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □\nบวกโดยไม่ทด`,
            answer,
            `หลักหน่วยรวมไม่เกิน 9 และหลักสิบรวมไม่เกิน 9; ได้ ${answer}`,
            rng, 0, 100
        );
    }

    function addTwoDigitTwoDigitCarry(rng) {
        const tensA = randomInt(1, 7, rng);
        const tensB = randomInt(1, 8 - tensA, rng);
        const onesA = randomInt(1, 9, rng);
        const onesB = randomInt(10 - onesA, 9, rng);
        const first = tensA * 10 + onesA;
        const second = tensB * 10 + onesB;
        const answer = first + second;
        return numericQuestion(
            `${first} + ${second} = □\nบวกโดยมีการทด`,
            answer,
            `หลักหน่วยรวม ${onesA + onesB} จึงทด 1 สิบ; ผลบวกคือ ${answer}`,
            rng, 0, 100
        );
    }

    function addThreeNumbersTo100(rng) {
        const first = randomInt(10, 40, rng);
        const second = randomInt(10, Math.min(40, 90 - first), rng);
        const third = randomInt(0, 100 - first - second, rng);
        const answer = first + second + third;
        return numericQuestion(
            `${first} + ${second} + ${third} = □\nหาผลบวกของจำนวนสามจำนวน`,
            answer,
            `${first} + ${second} + ${third} = ${answer}`,
            rng, 0, 100
        );
    }

    function verticalAdditionTo100(rng) {
        const tens = randomInt(1, 7, rng);
        const secondTens = randomInt(1, 8 - tens, rng);
        const ones = randomInt(1, 9, rng);
        const secondOnes = randomInt(10 - ones, 9, rng);
        const first = tens * 10 + ones;
        const second = secondTens * 10 + secondOnes;
        const answer = first + second;
        return numericQuestion(
            `  ${first}\n+ ${second}\n────\n   □`,
            answer,
            `บวกหลักหน่วยและหลักสิบ ได้ ${answer}`,
            rng, 0, 100
        );
    }

    function subtractByRemoval(rng) {
        const first = randomInt(1, 10, rng);
        const removed = randomInt(0, first, rng);
        return numericQuestion(
            `${"● ".repeat(first)}\nเอาออก ${removed} จุด เหลือกี่จุด?`,
            first - removed,
            `${first} - ${removed} = ${first - removed}`,
            rng, 0, 10
        );
    }

    function subtractByComparison(rng) {
        const shorter = randomInt(0, 9, rng);
        const longer = randomInt(shorter + 1, 10, rng);
        return numericQuestion(
            `แถวสีแดงมี ${longer} จุด และแถวสีน้ำเงินมี ${shorter} จุด\nแถวสีแดงมากกว่าอยู่กี่จุด?`,
            longer - shorter,
            `${longer} - ${shorter} = ${longer - shorter}`,
            rng, 0, 10
        );
    }

    function subtractZero(rng) {
        const value = randomInt(0, 20, rng);
        return numericQuestion(
            `${value} - 0 = □`,
            value,
            `เอาออกศูนย์ จำนวนจึงยังเป็น ${value}`,
            rng, 0, 20
        );
    }

    function subtractTenFrame(rng) {
        const total = randomInt(1, 10, rng);
        const removed = randomInt(0, total, rng);
        const remaining = total - removed;
        return numericQuestion(
            `กรอบสิบ: ${"● ".repeat(remaining)}${"⊗ ".repeat(removed)}\nจุดที่ไม่ถูกขีดทิ้งเหลือเท่าใด?`,
            remaining,
            `${total} - ${removed} = ${remaining}`,
            rng, 0, 10
        );
    }

    function subtractOnNumberLine(rng) {
        const start = randomInt(1, 20, rng);
        const jumps = randomInt(0, start, rng);
        return numericQuestion(
            `เริ่มที่ ${start} บนเส้นจำนวน แล้วถอยหลัง ${jumps} ช่อง\nหยุดที่จำนวนใด?`,
            start - jumps,
            `${start} ถอยหลัง ${jumps} ได้ ${start - jumps}`,
            rng, 0, 20
        );
    }

    function countUpToDifference(rng) {
        const smaller = randomInt(0, 15, rng);
        const larger = randomInt(smaller + 1, 20, rng);
        return numericQuestion(
            `เริ่มนับต่อจาก ${smaller} ไปจนถึง ${larger}\nต้องนับเพิ่มกี่ครั้ง?`,
            larger - smaller,
            `${smaller} นับต่อถึง ${larger} เพิ่ม ${larger - smaller} ครั้ง`,
            rng, 0, 20
        );
    }

    function subtractThreeToTwenty(rng) {
        const first = randomInt(2, 20, rng);
        const second = randomInt(0, first, rng);
        const third = randomInt(0, first - second, rng);
        const answer = first - second - third;
        return numericQuestion(
            `${first} - ${second} - ${third} = □`,
            answer,
            `${first} - ${second} - ${third} = ${answer}`,
            rng, 0, 20
        );
    }

    function subtractTwoDigitOneDigitNoBorrow(rng) {
        const tens = randomInt(1, 9, rng);
        const ones = randomInt(1, 9, rng);
        const subtrahend = randomInt(0, ones, rng);
        const first = tens * 10 + ones;
        return numericQuestion(
            `${first} - ${subtrahend} = □\nลบโดยไม่ยืม`,
            first - subtrahend,
            `หลักหน่วย ${ones} ลบ ${subtrahend} ได้ ${ones - subtrahend}`,
            rng, 0, 100
        );
    }

    function subtractTwoDigitOneDigitBorrow(rng) {
        const tens = randomInt(2, 9, rng);
        const ones = randomInt(0, 8, rng);
        const subtrahend = randomInt(ones + 1, 9, rng);
        const first = tens * 10 + ones;
        return numericQuestion(
            `${first} - ${subtrahend} = □\nลบโดยมีการยืม`,
            first - subtrahend,
            `ยืม 1 สิบมาเป็น 10 หน่วย แล้วลบ ${subtrahend}; เหลือ ${first - subtrahend}`,
            rng, 0, 100
        );
    }

    function subtractTwoDigitTwoDigitNoBorrow(rng) {
        const tens = randomInt(1, 9, rng);
        const ones = randomInt(0, 9, rng);
        const subTens = randomInt(0, tens, rng);
        const subOnes = randomInt(0, ones, rng);
        const first = tens * 10 + ones;
        const second = subTens * 10 + subOnes;
        return numericQuestion(
            `${first} - ${second} = □\nลบโดยไม่กระจาย`,
            first - second,
            `ลบหลักหน่วยและหลักสิบได้ ${first - second}`,
            rng, 0, 100
        );
    }

    function subtractTwoDigitTwoDigitBorrow(rng) {
        const tens = randomInt(2, 9, rng);
        const ones = randomInt(0, 8, rng);
        const subTens = randomInt(1, tens - 1, rng);
        const subOnes = randomInt(ones + 1, 9, rng);
        const first = tens * 10 + ones;
        const second = subTens * 10 + subOnes;
        return numericQuestion(
            `${first} - ${second} = □\nลบโดยมีการกระจาย`,
            first - second,
            `กระจาย 1 สิบเป็น 10 หน่วยก่อนลบ; ผลต่างคือ ${first - second}`,
            rng, 0, 100
        );
    }

    function verticalSubtractionTo100(rng) {
        const tens = randomInt(2, 9, rng);
        const ones = randomInt(0, 8, rng);
        const subTens = randomInt(1, tens - 1, rng);
        const subOnes = randomInt(ones + 1, 9, rng);
        const first = tens * 10 + ones;
        const second = subTens * 10 + subOnes;
        return numericQuestion(
            `  ${first}\n- ${second}\n────\n   □`,
            first - second,
            `กระจาย 1 สิบแล้วตั้งลบ ได้ ${first - second}`,
            rng, 0, 100
        );
    }

    function missingMinuend(rng) {
        const subtrahend = randomInt(0, 20, rng);
        const difference = randomInt(0, 20 - subtrahend, rng);
        const answer = subtrahend + difference;
        return numericQuestion(
            `□ - ${subtrahend} = ${difference}`,
            answer,
            `${difference} + ${subtrahend} = ${answer}`,
            rng, 0, 20
        );
    }

    function missingSubtrahendTo100(rng) {
        const minuend = randomInt(1, 100, rng);
        const difference = randomInt(0, minuend, rng);
        const answer = minuend - difference;
        return numericQuestion(
            `${minuend} - □ = ${difference}`,
            answer,
            `${minuend} - ${answer} = ${difference}`,
            rng, 0, 100
        );
    }

    function missingMinuendTo100(rng) {
        const subtrahend = randomInt(0, 100, rng);
        const difference = randomInt(0, 100 - subtrahend, rng);
        const answer = subtrahend + difference;
        return numericQuestion(
            `□ - ${subtrahend} = ${difference}`,
            answer,
            `${difference} + ${subtrahend} = ${answer}`,
            rng, 0, 100
        );
    }

    function inverseAdditionToSubtraction(rng) {
        const first = randomInt(0, 20, rng);
        const second = randomInt(0, 20 - first, rng);
        const total = first + second;
        return numericQuestion(
            `${first} + ${second} = ${total}\nดังนั้น ${total} - ${first} = □`,
            second,
            `การลบย้อนกลับจากการบวกได้: ${total} - ${first} = ${second}`,
            rng, 0, 20
        );
    }

    function inverseAdditionToSubtraction100(rng) {
        const first = randomInt(0, 100, rng);
        const second = randomInt(0, 100 - first, rng);
        const total = first + second;
        return numericQuestion(
            `${first} + ${second} = ${total}\n${total} - ${first} = □`,
            second,
            `${total} - ${first} = ${second}; เป็นการย้อนกลับจากการบวก`,
            rng, 0, 100
        );
    }

    function inverseSubtractionToAddition(rng) {
        const first = randomInt(0, 20, rng);
        const removed = randomInt(0, first, rng);
        const remaining = first - removed;
        return numericQuestion(
            `${first} - ${removed} = ${remaining}\nดังนั้น ${remaining} + ${removed} = □`,
            first,
            `บวกส่วนที่เอาออกกลับเข้าไป ได้ ${remaining} + ${removed} = ${first}`,
            rng, 0, 20
        );
    }

    function inverseSubtractionToAddition100(rng) {
        const first = randomInt(0, 100, rng);
        const removed = randomInt(0, first, rng);
        const remaining = first - removed;
        return numericQuestion(
            `${first} - ${removed} = ${remaining}\n${remaining} + ${removed} = □`,
            first,
            `${remaining} + ${removed} = ${first}; เป็นการย้อนกลับจากการลบ`,
            rng, 0, 100
        );
    }

    function checkInverseFact(rng) {
        const first = randomInt(0, 20, rng);
        const second = randomInt(0, 20 - first, rng);
        const total = first + second;
        const answer = rng() < 0.5 ? second : first;
        const prompt = answer === second
            ? `${first} + ${second} = ${total}\n${total} - ${first} = □`
            : `${first} + ${second} = ${total}\n${total} - ${second} = □`;
        return numericQuestion(
            prompt,
            answer,
            `การบวกและการลบเป็นการดำเนินการย้อนกลับกัน`,
            rng, 0, 20
        );
    }

    function checkInverseFact100(rng) {
        const first = randomInt(0, 100, rng);
        const second = randomInt(0, 100 - first, rng);
        const total = first + second;
        const answer = rng() < 0.5 ? first : second;
        const other = answer === first ? second : first;
        return numericQuestion(
            `${first} + ${second} = ${total}\n${total} - ${other} = □`,
            answer,
            `${total} - ${other} = ${answer}; ตรวจสอบด้วยการบวกและการลบ`,
            rng, 0, 100
        );
    }

    function comparisonStoryToTwenty(rng) {
        const smaller = randomInt(1, 15, rng);
        const difference = randomInt(1, Math.min(20 - smaller, 5), rng);
        const larger = smaller + difference;
        const askLarger = rng() < 0.5;
        return numericQuestion(
            `${askLarger ? `มะลิมีบัตร ${smaller} ใบ ต้นมีมากกว่ามะลิ ${difference} ใบ` : `ต้นมีบัตร ${larger} ใบ ซึ่งมากกว่ามะลิ ${difference} ใบ`}\n${askLarger ? "ต้น" : "มะลิ"}มีบัตรกี่ใบ?`,
            askLarger ? larger : smaller,
            `${askLarger ? `${smaller} + ${difference}` : `${larger} - ${difference}`} = ${askLarger ? larger : smaller}`,
            rng, 0, 20
        );
    }

    function comparisonLessStoryToTwenty(rng) {
        const larger = randomInt(2, 20, rng);
        const difference = randomInt(1, Math.min(10, larger), rng);
        const smaller = larger - difference;
        return numericQuestion(
            `มีดินสอ ${larger} แท่ง อีกกล่องมีน้อยกว่า ${difference} แท่ง\nอีกกล่องมีดินสอกี่แท่ง?`,
            smaller,
            `${larger} - ${difference} = ${smaller}`,
            rng, 0, 20
        );
    }

    function unknownStoryToTwenty(rng) {
        const start = randomInt(0, 15, rng);
        const change = randomInt(1, 20 - start, rng);
        const total = start + change;
        const askStart = rng() < 0.5;
        return numericQuestion(
            askStart
                ? `หลังได้ลูกแก้วเพิ่ม ${change} ลูก จึงมี ${total} ลูก\nเดิมมีลูกแก้วกี่ลูก?`
                : `มีลูกแก้ว ${start} ลูก แล้วได้เพิ่มอีก ${change} ลูก\nตอนนี้มีทั้งหมดกี่ลูก?`,
            askStart ? start : total,
            askStart ? `${total} - ${change} = ${start}` : `${start} + ${change} = ${total}`,
            rng, 0, 20
        );
    }

    function unknownSubtractionStoryToTwenty(rng) {
        const start = randomInt(2, 20, rng);
        const removed = randomInt(1, start, rng);
        const remaining = start - removed;
        return numericQuestion(
            `มีสติกเกอร์ ${start} ดวง แจกให้เพื่อนบางส่วน แล้วเหลือ ${remaining} ดวง\nแจกไปกี่ดวง?`,
            removed,
            `${start} - ${remaining} = ${removed}`,
            rng, 0, 20
        );
    }

    function additionStoryTo100(rng) {
        const first = randomInt(10, 60, rng);
        const second = randomInt(1, 100 - first, rng);
        const total = first + second;
        const items = [{ name: "หนังสือ", unit: "เล่ม" }, { name: "ลูกปัด", unit: "เม็ด" }, { name: "คะแนน", unit: "คะแนน" }];
        const item = items[randomInt(0, items.length - 1, rng)];
        return numericQuestion(
            `มี${item.name} ${first}${item.unit} แล้วได้เพิ่มอีก ${second}${item.unit}\nมี${item.name}ทั้งหมดกี่${item.unit}?`,
            total,
            `${first} + ${second} = ${total}`,
            rng, 0, 100
        );
    }

    function subtractionStoryTo100(rng) {
        const first = randomInt(20, 100, rng);
        const removed = randomInt(1, first, rng);
        const answer = first - removed;
        const items = [{ name: "สติกเกอร์", unit: "ดวง" }, { name: "ดินสอ", unit: "แท่ง" }, { name: "คะแนน", unit: "คะแนน" }];
        const item = items[randomInt(0, items.length - 1, rng)];
        return numericQuestion(
            `มี${item.name} ${first}${item.unit} ใช้ไป ${removed}${item.unit}\nเหลือ${item.name}กี่${item.unit}?`,
            answer,
            `${first} - ${removed} = ${answer}`,
            rng, 0, 100
        );
    }

    function comparisonStoryTo100(rng) {
        const smaller = randomInt(10, 70, rng);
        const difference = randomInt(1, Math.min(100 - smaller, 20), rng);
        const larger = smaller + difference;
        const askLarger = rng() < 0.5;
        return numericQuestion(
            `${askLarger ? `ห้องหนึ่งเก็บขวดได้ ${smaller} ใบ อีกห้องเก็บได้มากกว่า ${difference} ใบ` : `ห้องหนึ่งเก็บขวดได้ ${larger} ใบ มากกว่าอีกห้อง ${difference} ใบ`}\nห้องที่ถามเก็บได้กี่ใบ?`,
            askLarger ? larger : smaller,
            `${askLarger ? `${smaller} + ${difference}` : `${larger} - ${difference}`} = ${askLarger ? larger : smaller}`,
            rng, 0, 100
        );
    }

    function comparisonLessStoryTo100(rng) {
        const larger = randomInt(20, 90, rng);
        const difference = randomInt(1, Math.min(20, larger), rng);
        const smaller = larger - difference;
        return numericQuestion(
            `ห้องสมุดมีหนังสือ ${larger} เล่ม ห้องเรียนมีน้อยกว่าห้องสมุด ${difference} เล่ม\nห้องเรียนมีหนังสือกี่เล่ม?`,
            smaller,
            `${larger} - ${difference} = ${smaller}`,
            rng, 0, 100
        );
    }

    function unknownStoryTo100(rng) {
        const start = randomInt(10, 70, rng);
        const change = randomInt(1, 100 - start, rng);
        const total = start + change;
        const askStart = rng() < 0.5;
        return numericQuestion(
            askStart
                ? `หลังเก็บเพิ่ม ${change} ใบ จึงมีสติกเกอร์ ${total} ใบ\nก่อนเก็บเพิ่มมีสติกเกอร์กี่ใบ?`
                : `มีสติกเกอร์ ${start} ใบ แล้วได้เพิ่ม ${change} ใบ\nมีทั้งหมดกี่ใบ?`,
            askStart ? start : total,
            askStart ? `${total} - ${change} = ${start}` : `${start} + ${change} = ${total}`,
            rng, 0, 100
        );
    }

    function unknownSubtractionStoryTo100(rng) {
        const start = randomInt(20, 100, rng);
        const removed = randomInt(1, start, rng);
        const remaining = start - removed;
        return numericQuestion(
            `ร้านมีสมุด ${start} เล่ม ขายไปบางส่วนแล้วเหลือ ${remaining} เล่ม\nขายสมุดไปกี่เล่ม?`,
            removed,
            `${start} - ${remaining} = ${removed}`,
            rng, 0, 100
        );
    }

    function chooseStoryForEquation(rng) {
        const add = rng() < 0.5;
        const first = randomInt(2, 12, rng);
        const second = add ? randomInt(1, 20 - first, rng) : randomInt(1, first, rng);
        const equation = add ? `${first} + ${second}` : `${first} - ${second}`;
        const correct = add
            ? `มีของ ${first} ชิ้น แล้วได้เพิ่ม ${second} ชิ้น`
            : `มีของ ${first} ชิ้น นำออก ${second} ชิ้น`;
        const candidates = add
            ? [
                `มีของ ${first} ชิ้น นำออก ${second} ชิ้น`,
                `มีของ ${first} ชิ้น แล้วได้เพิ่ม ${second + 1} ชิ้น`,
                `มีของ ${first} ชิ้น แล้วได้เพิ่ม ${Math.max(1, second - 1)} ชิ้น`
            ]
            : [
                `มีของ ${first} ชิ้น แล้วได้เพิ่ม ${second} ชิ้น`,
                `มีของ ${first} ชิ้น นำออก ${Math.max(0, second - 1)} ชิ้น`,
                `มีของ ${first} ชิ้น นำออก ${second} ชิ้น แล้วได้คืน 1 ชิ้น`
            ];
        return textQuestion(
            `เลือกสถานการณ์ที่ตรงกับประโยคสัญลักษณ์\n${equation} = □`,
            correct,
            `การกระทำในเรื่องตรงกับ ${equation}`,
            candidates, rng
        );
    }

    function textStripToEquation(rng) {
        const first = randomInt(1, 15, rng);
        const second = randomInt(1, Math.min(15, 20 - first), rng);
        const add = rng() < 0.5;
        const expression = add ? `${first} + ${second}` : `${first} - ${second}`;
        const text = add
            ? `ข้อความ: “มีลูกปัด ${first} เม็ด แล้วได้เพิ่มอีก ${second} เม็ด”`
            : `ข้อความ: “มีลูกปัด ${first} เม็ด นำออก ${second} เม็ด”`;
        return textQuestion(
            `${text}\nเลือกประโยคสัญลักษณ์ที่ตรงกับข้อความ`,
            expression,
            `ข้อความบอกให้${add ? "รวม" : "เอาออก"} จึงเขียน ${expression}`,
            add
                ? [`${first} - ${second}`, `${first} + ${second - 1}`, `${first} + ${second} - 1`]
                : [`${first} + ${second}`, `${first} - ${Math.max(0, second - 1)}`, `${first} - ${second} + 1`],
            rng
        );
    }

    function visualStoryToEquation(rng) {
        const first = randomInt(1, 8, rng);
        const second = randomInt(1, 10 - first, rng);
        const icon = ["🍎", "⭐", "🐟"][randomInt(0, 2, rng)];
        const answer = `${first} + ${second}`;
        return textQuestion(
            `ภาพแสดงของกลุ่มแรกและกลุ่มที่นำมาเพิ่ม\n${icon.repeat(first)} + ${icon.repeat(second)}\nเลือกประโยคสัญลักษณ์ที่แทนภาพ`,
            answer,
            `มี ${first} ชิ้น เพิ่ม ${second} ชิ้น จึงเขียน ${answer}`,
            [`${first} - ${second}`, `${first} + ${second + 1}`, `${first} + ${second} - 1`],
            rng
        );
    }

    function leftRightPosition(rng) {
        const line = shuffle(positionObjects, rng).slice(0, 5);
        const index = randomInt(1, line.length - 2, rng);
        const askLeft = rng() < 0.5;
        const target = line[index];
        const answer = line[index + (askLeft ? -1 : 1)];
        return textQuestion(
            `เรียงจากซ้ายไปขวา\n${line.map(object => object.icon).join("  ")}\nสิ่งใดอยู่${askLeft ? "ทางซ้าย" : "ทางขวา"}ติดกับ${target.name}?`,
            answer.name,
            `${answer.name}อยู่${askLeft ? "ทางซ้าย" : "ทางขวา"}ติดกับ${target.name}`,
            positionObjects.filter(object => object.name !== target.name).map(object => object.name),
            rng
        );
    }

    function verticalPosition(rng) {
        const objects = shuffle(positionObjects, rng).slice(0, 6);
        const column = randomInt(0, 2, rng);
        const askBelow = rng() < 0.5;
        const upper = objects[column];
        const lower = objects[column + 3];
        return textQuestion(
            `มองแถวบนและแถวล่าง\n${objects.slice(0, 3).map(object => object.icon).join("  ")}\n${objects.slice(3).map(object => object.icon).join("  ")}\nสิ่งใดอยู่${askBelow ? "ใต้" : "เหนือ"}${askBelow ? upper.name : lower.name}?`,
            askBelow ? lower.name : upper.name,
            `${askBelow ? lower.name : upper.name}อยู่${askBelow ? "ใต้" : "เหนือ"}${askBelow ? upper.name : lower.name}`,
            objects.filter(object => object.name !== (askBelow ? upper.name : lower.name)).map(object => object.name),
            rng
        );
    }

    function insideOutsidePosition(rng) {
        const objects = shuffle(positionObjects, rng).slice(0, 4);
        const insideCount = randomInt(1, 3, rng);
        const inside = objects.slice(0, insideCount);
        const outside = objects.slice(insideCount);
        const target = objects[randomInt(0, objects.length - 1, rng)];
        const answer = inside.includes(target) ? "อยู่ในกล่อง" : "อยู่นอกกล่อง";
        const display = `ในกล่อง: ${inside.map(object => object.icon).join(" ")}\nด้านนอก: ${outside.map(object => object.icon).join(" ")}`;
        return textQuestion(
            `${display}\n${target.name}อยู่ในกล่องหรืออยู่นอกกล่อง?`,
            answer,
            `${target.name}${answer}`,
            ["อยู่ในกล่อง", "อยู่นอกกล่อง"], rng
        );
    }

    function betweenPosition(rng) {
        const line = shuffle(positionObjects, rng).slice(0, 5);
        const left = line[1];
        const middle = line[2];
        const right = line[3];
        return textQuestion(
            `เรียงจากซ้ายไปขวา\n${line.map(object => object.icon).join("  ")}\nสิ่งใดอยู่ระหว่าง${left.name}กับ${right.name}?`,
            middle.name,
            `${middle.name}อยู่ระหว่าง${left.name}กับ${right.name}`,
            line.filter(object => object.name !== middle.name).map(object => object.name),
            rng
        );
    }

    function arrangeByClue(rng) {
        const order = shuffle(positionObjects, rng).slice(0, 4);
        const answer = order.map(object => object.name).join(" – ");
        const choices = [
            order.slice().reverse().map(object => object.name).join(" – "),
            [order[0], order[2], order[1], order[3]].map(object => object.name).join(" – "),
            [order[1], order[0], order[2], order[3]].map(object => object.name).join(" – ")
        ];
        return textQuestion(
            `จัดสิ่งของจากซ้ายไปขวา\n${order[0].name} อยู่ซ้ายสุด, ${order[1].name} อยู่ถัดไป และ ${order[3].name} อยู่ขวาสุด\nเลือกแถวที่ตรงกับเงื่อนไข`,
            answer,
            `แถวนี้เริ่มด้วย ${order[0].name}, ตามด้วย ${order[1].name} และลงท้ายด้วย ${order[3].name}`,
            choices,
            rng
        );
    }

    function shapePatternAB(rng) {
        const pairs = [["○", "△"], ["□", "☆"], ["◇", "●"]];
        const [first, second] = pairs[randomInt(0, pairs.length - 1, rng)];
        return textQuestion(
            `เติมรูปถัดไปในแบบรูป\n${first} ${second} ${first} ${second} ${first} □`,
            second,
            `แบบรูปสลับ ${first}, ${second}`,
            pairs.flat(), rng
        );
    }

    function shapePatternAAB(rng) {
        const pairs = [["●", "▲"], ["□", "○"], ["☆", "◇"]];
        const [first, second] = pairs[randomInt(0, pairs.length - 1, rng)];
        return textQuestion(
            `เติมรูปถัดไปในแบบรูป\n${first} ${first} ${second} ${first} ${first} □`,
            second,
            `รูปแบบซ้ำคือ ${first}, ${first}, ${second}`,
            pairs.flat(), rng
        );
    }

    function shapePatternABC(rng) {
        const patterns = [["○", "△", "□"], ["●", "☆", "◇"], ["▲", "□", "○"]];
        const pattern = patterns[randomInt(0, patterns.length - 1, rng)];
        return textQuestion(
            `เติมรูปถัดไปในแบบรูป\n${pattern.join(" ")} ${pattern.join(" ")} □`,
            pattern[0],
            `แบบรูปสามรูปวนซ้ำ โดยรูปแรกคือ ${pattern[0]}`,
            patterns.flat(), rng
        );
    }

    function constructShapePattern(rng) {
        const pairs = [["○", "△"], ["□", "☆"], ["●", "◇"]];
        const [first, second] = pairs[randomInt(0, pairs.length - 1, rng)];
        const answer = `${first} ${second} ${first} ${second} ${first} ${second}`;
        return textQuestion(
            `วาดแบบรูปสลับ ${first}, ${second} ต่อกัน 3 รอบ\nเลือกแถวที่ตรงกับคำสั่ง`,
            answer,
            `รูป ${first} และ ${second} สลับกันครบ 3 รอบ`,
            [
                `${first} ${first} ${second} ${first} ${first} ${second}`,
                `${second} ${first} ${second} ${first} ${second} ${first}`,
                `${first} ${second} ${second} ${first} ${second} ${first}`
            ],
            rng
        );
    }

    function numberPatternUpOne(rng) {
        const step = 1;
        const start = randomInt(0, 100 - 4 * step, rng);
        const seq = Array.from({ length: 4 }, (_, index) => start + index * step);
        return numericQuestion(
            `เติมจำนวนถัดไปในแบบรูป\n${seq.join(", ")}, □`,
            start + 4 * step,
            `เพิ่มทีละ ${step} ได้ ${start + 4 * step}`,
            rng, 0, 100
        );
    }

    function numberPatternDownOne(rng) {
        const step = 1;
        const start = randomInt(4 * step, 100, rng);
        const seq = Array.from({ length: 4 }, (_, index) => start - index * step);
        return numericQuestion(
            `เติมจำนวนถัดไปในแบบรูป\n${seq.join(", ")}, □`,
            start - 4 * step,
            `ลดทีละ ${step} ได้ ${start - 4 * step}`,
            rng, 0, 100
        );
    }

    function numberPatternUpTen(rng) {
        const start = randomInt(0, 6, rng) * 10;
        const missing = randomInt(1, 3, rng);
        const seq = Array.from({ length: 5 }, (_, index) =>
            index === missing ? "□" : String(start + index * 10)
        );
        return numericQuestion(
            `เติมจำนวนที่หายไปในแบบรูป\n${seq.join(", ")}`,
            start + missing * 10,
            `เพิ่มทีละ 10 ได้ ${start + missing * 10}`,
            rng, 0, 100
        );
    }

    function numberPatternDownTen(rng) {
        const start = randomInt(4, 10, rng) * 10;
        const missing = randomInt(1, 3, rng);
        const seq = Array.from({ length: 5 }, (_, index) =>
            index === missing ? "□" : String(start - index * 10)
        );
        return numericQuestion(
            `เติมจำนวนที่หายไปในแบบรูป\n${seq.join(", ")}`,
            start - missing * 10,
            `ลดทีละ 10 ได้ ${start - missing * 10}`,
            rng, 0, 100
        );
    }

    function numberPatternMixed(rng) {
        const step = (rng() < 0.5 ? 1 : 10) * (rng() < 0.5 ? -1 : 1);
        const min = step > 0 ? 0 : Math.abs(step) * 4;
        const max = step > 0 ? 100 - step * 4 : 100;
        const start = randomInt(min, max, rng);
        const answer = start + step * 4;
        const seq = Array.from({ length: 4 }, (_, index) => start + step * index);
        return numericQuestion(
            `กฎของแบบรูปคือ ${step > 0 ? "เพิ่ม" : "ลด"}ทีละ ${Math.abs(step)}\n${seq.join(", ")}, □`,
            answer,
            `ทำตามกฎต่อไปอีกหนึ่งครั้ง ได้ ${answer}`,
            rng, 0, 100
        );
    }

    const planarShapes = [
        { name: "รูปสามเหลี่ยม", symbol: "△", sides: 3, kind: "2 มิติ" },
        { name: "รูปสี่เหลี่ยมจัตุรัส", symbol: "□", sides: 4, kind: "2 มิติ" },
        { name: "รูปสี่เหลี่ยมผืนผ้า", symbol: "▭", sides: 4, kind: "2 มิติ" },
        { name: "รูปวงกลม", symbol: "○", sides: 0, kind: "2 มิติ" },
        { name: "รูปวงรี", symbol: "⬭", sides: 0, kind: "2 มิติ" }
    ];

    function identifyTwoDimensionalShape(rng) {
        const shape = planarShapes[randomInt(0, planarShapes.length - 1, rng)];
        return textQuestion(
            `รูป ${shape.symbol} เรียกว่าอะไร?`,
            shape.name,
            `${shape.symbol} คือ${shape.name}`,
            planarShapes.map(item => item.name), rng
        );
    }

    function sidesOfShape(rng) {
        const shape = planarShapes[randomInt(0, planarShapes.length - 1, rng)];
        return numericQuestion(
            `${shape.name} มีด้านเป็นเส้นตรงกี่ด้าน?`,
            shape.sides,
            `${shape.name}มีด้านตรง ${shape.sides} ด้าน`,
            rng, 0, 4
        );
    }

    function classifyTwoOrThreeDimensional(rng) {
        const shapes = planarShapes.concat(solids);
        const shape = shapes[randomInt(0, shapes.length - 1, rng)];
        const answer = shape.kind;
        return textQuestion(
            `${shape.name} เป็นรูปกี่มิติ?`,
            answer,
            `${shape.name}เป็นรูป${answer}`,
            ["2 มิติ", "3 มิติ"], rng
        );
    }

    const solids = [
        { name: "ทรงสี่เหลี่ยมมุมฉาก", object: "กล่องนม", icon: "📦", feature: "มีหน้าราบเป็นรูปสี่เหลี่ยม", kind: "3 มิติ" },
        { name: "ทรงกลม", object: "ลูกบอล", icon: "⚽", feature: "กลิ้งได้รอบทิศและไม่มีหน้าราบ", kind: "3 มิติ" },
        { name: "ทรงกระบอก", object: "กระป๋อง", icon: "🥫", feature: "มีหน้าราบเป็นวงกลมสองด้าน", kind: "3 มิติ" },
        { name: "กรวย", object: "กรวยจราจร", icon: "🔺", feature: "มีฐานวงกลมและยอดแหลม", kind: "3 มิติ" }
    ];

    function objectToSolid(rng) {
        const solid = solids[randomInt(0, solids.length - 1, rng)];
        return textQuestion(
            `${solid.icon} ${solid.object} มีลักษณะคล้ายรูปทรงใด?`,
            solid.name,
            `${solid.object}มีลักษณะคล้าย${solid.name}`,
            solids.map(item => item.name), rng
        );
    }

    function featuresOfSolid(rng) {
        const solid = solids[randomInt(0, solids.length - 1, rng)];
        return textQuestion(
            `ข้อใดบอกลักษณะของ${solid.name}ได้ถูกต้อง?`,
            solid.feature,
            `${solid.name}: ${solid.feature}`,
            solids.filter(item => item.name !== solid.name).map(item => item.feature),
            rng
        );
    }

    function matchShapeDescription(rng) {
        const shape = planarShapes[randomInt(0, planarShapes.length - 1, rng)];
        const descriptions = {
            "รูปสามเหลี่ยม": "มีด้านตรง 3 ด้านและมี 3 มุม",
            "รูปสี่เหลี่ยมจัตุรัส": "มีด้านตรง 4 ด้านและทั้ง 4 ด้านยาวเท่ากัน",
            "รูปสี่เหลี่ยมผืนผ้า": "มีด้านตรง 4 ด้านและด้านตรงข้ามยาวเท่ากัน",
            "รูปวงกลม": "กลม ไม่มีด้านตรงและไม่มีมุม",
            "รูปวงรี": "รี ไม่มีด้านตรงและไม่มีมุม"
        };
        const description = descriptions[shape.name];
        return textQuestion(
            `รูปใดมีลักษณะว่า “${description}”?`,
            shape.name,
            `${shape.name}${description}`,
            planarShapes.filter(item => item.name !== shape.name).map(item => item.name),
            rng
        );
    }

    function chooseStencilOutline(rng) {
        const objects = [
            { object: "ฝาขวดกลม", name: "รูปวงกลม" },
            { object: "หน้าต่างบานสี่เหลี่ยมจัตุรัส", name: "รูปสี่เหลี่ยมจัตุรัส" },
            { object: "ปกสมุด", name: "รูปสี่เหลี่ยมผืนผ้า" },
            { object: "ธงสามเหลี่ยม", name: "รูปสามเหลี่ยม" },
            { object: "กระจกทรงรี", name: "รูปวงรี" }
        ];
        const target = objects[randomInt(0, objects.length - 1, rng)];
        return textQuestion(
            `ใช้ขอบของ${target.object}เป็นแบบลากเส้นรอบนอก\nจะได้รูปใด?`,
            target.name,
            `เส้นรอบนอกของ${target.object}เป็น${target.name}`,
            objects.filter(item => item.name !== target.name).map(item => item.name),
            rng
        );
    }

    const chartLabels = [
        { name: "แอปเปิล", icon: "🍎" },
        { name: "กล้วย", icon: "🍌" },
        { name: "ส้ม", icon: "🍊" },
        { name: "แตงโม", icon: "🍉" },
        { name: "สตรอว์เบอร์รี", icon: "🍓" }
    ];

    function createPictureChart(rng) {
        const categories = shuffle(chartLabels, rng).slice(0, 3);
        const counts = shuffle(Array.from({ length: 8 }, (_, index) => index + 1), rng).slice(0, 3);
        return categories.map((category, index) => ({
            ...category,
            count: counts[index]
        }));
    }

    function pictureChartText(data) {
        return `หนึ่งรูปแทน 1 หน่วย\n${data.map(row =>
            `${row.name}: ${row.icon.repeat(row.count)}`
        ).join("\n")}`;
    }

    function pictographCount(rng) {
        const data = createPictureChart(rng);
        const row = data[randomInt(0, data.length - 1, rng)];
        return numericQuestion(
            `${pictureChartText(data)}\nมี${row.name}กี่หน่วย?`,
            row.count,
            `นับรูป${row.icon}ได้ ${row.count} รูป`,
            rng, 0, 20
        );
    }

    function pictographCompare(rng) {
        const data = createPictureChart(rng);
        const largest = data.reduce((best, row) => row.count > best.count ? row : best);
        return textQuestion(
            `${pictureChartText(data)}\nมีสิ่งใดมากที่สุด?`,
            largest.name,
            `${largest.name}มี ${largest.count} หน่วย มากที่สุด`,
            data.map(row => row.name),
            rng
        );
    }

    function pictographTotal(rng) {
        const data = createPictureChart(rng);
        const total = data.reduce((sum, row) => sum + row.count, 0);
        return numericQuestion(
            `${pictureChartText(data)}\nมีสิ่งของทั้งหมดกี่หน่วย?`,
            total,
            `รวม ${data.map(row => row.count).join(" + ")} = ${total}`,
            rng, 0, 30
        );
    }

    function pictographDifference(rng) {
        const data = createPictureChart(rng);
        const first = data[0];
        const second = data[1];
        const more = first.count > second.count ? first : second;
        const less = more === first ? second : first;
        return numericQuestion(
            `${pictureChartText(data)}\n${more.name}มากกว่า${less.name}กี่หน่วย?`,
            more.count - less.count,
            `${more.count} - ${less.count} = ${more.count - less.count}`,
            rng, 0, 10
        );
    }

    function tallyChartQuestion(rng) {
        const count = randomInt(1, 15, rng);
        const groups = Math.floor(count / 5);
        const remainder = count % 5;
        const tally = `${"||||/ ".repeat(groups)}${"| ".repeat(remainder)}`.trim();
        return numericQuestion(
            `รอยขีดแทนจำนวนผลไม้\n${tally}\nมีรอยขีดทั้งหมดกี่รอย?`,
            count,
            `นับกลุ่มละ 5 และรอยที่เหลือ ได้ ${count} รอย`,
            rng, 0, 20
        );
    }

    function constructTallyFromCount(rng) {
        const count = randomInt(1, 15, rng);
        const renderTally = value => `${"||||/ ".repeat(Math.floor(value / 5))}${"| ".repeat(value % 5)}`.trim();
        const alternatives = Array.from(new Set([
            Math.max(1, count - 2),
            count === 15 ? 14 : count + 1,
            count > 12 ? count - 1 : count + 2
        ])).filter(value => value !== count).map(renderTally);
        return textQuestion(
            `มีส้ม ${count} ผล\nเลือกรอยขีดที่แทนจำนวนผลส้มได้ถูกต้อง`,
            renderTally(count),
            `นับรอยขีดเป็นกลุ่มละ 5 ได้ ${count} รอย`,
            alternatives,
            rng
        );
    }

    function chartFromObjects(rng) {
        const data = createPictureChart(rng);
        const target = data[randomInt(0, data.length - 1, rng)];
        return textQuestion(
            `สำรวจผลไม้ในตะกร้า (หนึ่งรูปแทน 1 ผล)\n${pictureChartText(data)}\nแถวใดแสดง ${target.count} ผล?`,
            target.name,
            `${target.name}มี ${target.count} รูป`,
            data.filter(row => row.name !== target.name).map(row => row.name),
            rng
        );
    }

    function constructPictograph(rng) {
        const count = randomInt(1, 8, rng);
        const icon = chartLabels[randomInt(0, chartLabels.length - 1, rng)].icon;
        const renderRow = value => `${icon.repeat(value)} (${value})`;
        const alternatives = Array.from(new Set([
            Math.max(1, count - 2),
            count === 8 ? 7 : count + 1,
            count > 6 ? count - 1 : count + 2
        ])).filter(value => value !== count).map(renderRow);
        return textQuestion(
            `ผลสำรวจพบ${count}ชิ้น (หนึ่งรูปแทน 1 ชิ้น)\nเลือกแถวแผนภูมิรูปภาพที่ตรงกับข้อมูล`,
            renderRow(count),
            `แผนภูมิต้องมีรูป ${count} รูป`,
            alternatives,
            rng
        );
    }

    function nonstandardWeight(rng) {
        const units = randomInt(1, 10, rng);
        const unit = rng() < 0.5 ? "ก้อนดินน้ำมัน" : "ลูกแก้ว";
        const symbol = unit === "ก้อนดินน้ำมัน" ? "🟤" : "🔵";
        return numericQuestion(
            `ถุงหนึ่งสมดุลกับตุ้มน้ำหนักที่เหมือนกัน ${symbol.repeat(units)}\nถุงนี้หนักกี่${unit}?`,
            units,
            `ใช้ตุ้มน้ำหนักเหมือนกัน ${units} ชิ้น`,
            rng, 0, 15
        );
    }

    function balanceScale(rng) {
        const leftWeight = randomInt(1, 10, rng);
        let rightWeight = randomInt(1, 10, rng);
        while (rightWeight === leftWeight) rightWeight = randomInt(1, 10, rng);
        const answer = leftWeight > rightWeight ? "ตะกร้าซ้าย" : "ตะกร้าขวา";
        return textQuestion(
            `เครื่องชั่งสองแขนใช้ตุ้มแบบเดียวกัน\nซ้าย: ตะกร้า ${"● ".repeat(leftWeight)}\nขวา: ตะกร้า ${"● ".repeat(rightWeight)}\nตะกร้าใดหนักกว่า?`,
            answer,
            `${leftWeight} หน่วยหนักกว่า ${rightWeight} หน่วย`,
            ["ตะกร้าซ้าย", "ตะกร้าขวา"], rng
        );
    }

    function weightInKilograms(rng) {
        const weight = randomInt(1, 50, rng);
        return numericQuestion(
            `เครื่องชั่งแสดงน้ำหนัก ${weight} กิโลกรัม\nอ่านได้กี่กิโลกรัม?`,
            weight,
            `อ่านค่าบนเครื่องชั่งได้ ${weight} กิโลกรัม`,
            rng, 0, 100
        );
    }

    function estimateKilograms(rng) {
        const objects = [
            { name: "แตงโมลูกหนึ่ง", about: 3 },
            { name: "ถุงข้าวสารขนาดเล็ก", about: 5 },
            { name: "กระเป๋านักเรียน", about: 2 },
            { name: "แมวโตหนึ่งตัว", about: 4 }
        ];
        const object = objects[randomInt(0, objects.length - 1, rng)];
        return numericQuestion(
            `คาดคะเนสิ่งของ: ${object.name} หนักประมาณกี่กิโลกรัม?`,
            object.about,
            `ใช้ค่าประมาณสำหรับโจทย์นี้ คือประมาณ ${object.about} กิโลกรัม`,
            rng, 0, 20
        );
    }

    function compareKilograms(rng) {
        const first = randomInt(1, 40, rng);
        let second = randomInt(1, 40, rng);
        while (second === first) second = randomInt(1, 40, rng);
        const answer = first < second ? "<" : ">";
        return textQuestion(
            `เปรียบเทียบน้ำหนัก\n${first} กิโลกรัม □ ${second} กิโลกรัม`,
            answer,
            `${first} ${answer} ${second}`,
            ["<", ">", "="], rng
        );
    }

    function weightInKhits(rng) {
        const weight = randomInt(1, 9, rng);
        return numericQuestion(
            `ถุงถั่วหนัก ${weight} ขีด\nถุงถั่วหนักกี่ขีด?`,
            weight,
            `น้ำหนักที่ระบุคือ ${weight} ขีด`,
            rng, 0, 10
        );
    }

    function compareKhits(rng) {
        const first = randomInt(1, 9, rng);
        let second = randomInt(1, 9, rng);
        while (second === first) second = randomInt(1, 9, rng);
        const answer = first < second ? "<" : ">";
        return textQuestion(
            `เปรียบเทียบน้ำหนัก\n${first} ขีด □ ${second} ขีด`,
            answer,
            `${first} ${answer} ${second}`,
            ["<", ">", "="], rng
        );
    }

    function springScale(rng) {
        const weight = randomInt(1, 20, rng);
        return numericQuestion(
            `หน้าปัดเครื่องชั่งสปริงชี้ที่ ${weight} kg\nของชิ้นนี้หนักกี่กิโลกรัม?`,
            weight,
            `อ่านตำแหน่งเข็มได้ ${weight} กิโลกรัม`,
            rng, 0, 25
        );
    }

    function weightWordProblem(rng) {
        const useKilograms = rng() < 0.5;
        const unit = useKilograms ? "กิโลกรัม" : "ขีด";
        const max = useKilograms ? 40 : 20;
        const first = randomInt(1, Math.floor(max / 2), rng);
        const second = randomInt(1, max - first, rng);
        const add = rng() < 0.5;
        const answer = add ? first + second : Math.max(first, second);
        const removed = add ? second : Math.min(first, second);
        const start = add ? first : Math.max(first, second);
        const result = add ? answer : start - removed;
        return numericQuestion(
            add
                ? `ข้าวสารถุงหนึ่งหนัก ${first} ${unit} อีกถุงหนัก ${second} ${unit}\nรวมกันหนักกี่${unit}?`
                : `ฟักทองหนัก ${start} ${unit} แบ่งไป ${removed} ${unit}\nเหลือหนักกี่${unit}?`,
            result,
            add ? `${first} + ${second} = ${result} ${unit}` : `${start} - ${removed} = ${result} ${unit}`,
            rng, 0, 50
        );
    }

    function nonstandardLength(rng) {
        const count = randomInt(2, 12, rng);
        const unit = rng() < 0.5 ? "คลิปหนีบกระดาษ" : "ช่วงก้าว";
        const symbol = unit === "คลิปหนีบกระดาษ" ? "📎" : "👣";
        return numericQuestion(
            `แท่งไม้ยาวเท่ากับ ${symbol.repeat(count)}\nแท่งไม้ยาวกี่${unit}?`,
            count,
            `วัดได้ ${count} ${unit}`,
            rng, 0, 15
        );
    }

    function compareLengths(rng) {
        const first = randomInt(1, 100, rng);
        let second = randomInt(1, 100, rng);
        while (second === first) second = randomInt(1, 100, rng);
        const answer = first < second ? "<" : ">";
        return textQuestion(
            `เปรียบเทียบความยาว\n${first} เซนติเมตร □ ${second} เซนติเมตร`,
            answer,
            `${first} ${answer} ${second}`,
            ["<", ">", "="], rng
        );
    }

    function compareNonstandardLength(rng) {
        const first = randomInt(1, 10, rng);
        let second = randomInt(1, 10, rng);
        while (second === first) second = randomInt(1, 10, rng);
        const unit = rng() < 0.5 ? "ช่วงก้าว" : "แท่งบล็อก";
        return textQuestion(
            `ไม้สีแดงยาว ${first} ${unit} และไม้สีฟ้ายาว ${second} ${unit}\nไม้ใดยาวกว่า?`,
            first > second ? "ไม้สีแดง" : "ไม้สีฟ้า",
            `เมื่อใช้หน่วยเดียวกัน ${Math.max(first, second)} มากกว่า ${Math.min(first, second)}`,
            ["ไม้สีแดง", "ไม้สีฟ้า"], rng
        );
    }

    function measureCentimeters(rng) {
        const length = randomInt(1, 100, rng);
        return numericQuestion(
            `ปลายวัตถุอยู่ที่ขีด ${length} บนไม้บรรทัดที่เริ่มจาก 0\nวัตถุยาวกี่เซนติเมตร?`,
            length,
            `อ่านจาก 0 ถึงขีด ${length} ได้ ${length} เซนติเมตร`,
            rng, 0, 100
        );
    }

    function measureHeightCentimeters(rng) {
        const height = randomInt(30, 100, rng);
        return numericQuestion(
            `วัดความสูงของต้นกล้าได้ ${height} เซนติเมตร\nต้นกล้าสูงกี่เซนติเมตร?`,
            height,
            `ความสูงที่วัดได้คือ ${height} เซนติเมตร`,
            rng, 0, 100
        );
    }

    function measureHeightMeters(rng) {
        const height = randomInt(1, 10, rng);
        const object = rng() < 0.5 ? "ต้นไม้" : "เสาธง";
        return numericQuestion(
            `${object}สูง ${height} เมตร\n${object}สูงกี่เมตร?`,
            height,
            `ความสูงที่วัดได้คือ ${height} เมตร`,
            rng, 0, 10
        );
    }

    function estimateCentimeters(rng) {
        const objects = [
            { name: "ยางลบก้อนเล็ก", about: 5 },
            { name: "ดินสอหนึ่งแท่ง", about: 15 },
            { name: "หนังสือเรียน", about: 25 },
            { name: "โต๊ะเรียน", about: 60 }
        ];
        const object = objects[randomInt(0, objects.length - 1, rng)];
        return numericQuestion(
            `คาดคะเนความยาวของ${object.name} ประมาณกี่เซนติเมตร?`,
            object.about,
            `สำหรับโจทย์นี้ใช้ค่าประมาณ ${object.about} เซนติเมตร`,
            rng, 0, 100
        );
    }

    function measureMeters(rng) {
        const length = randomInt(1, 20, rng);
        return numericQuestion(
            `หนึ่งช่วงแทนความยาว 1 เมตร\n${"🧵 ".repeat(length)}\nเชือกยาวกี่เมตร?`,
            length,
            `ความยาวที่ระบุคือ ${length} เมตร`,
            rng, 0, 25
        );
    }

    function compareCentimetersAndMeters(rng) {
        const meters = randomInt(1, 3, rng);
        let centimeters = randomInt(50, 300, rng);
        while (centimeters === meters * 100) centimeters = randomInt(50, 300, rng);
        const meterInCentimeters = meters * 100;
        const answer = centimeters > meterInCentimeters ? "ระยะที่วัดเป็นเซนติเมตร" : "ระยะที่วัดเป็นเมตร";
        return textQuestion(
            `ระยะ A ยาว ${centimeters} เซนติเมตร\nระยะ B ยาว ${meters} เมตร\nระยะใดยาวกว่า?`,
            answer,
            `${meters} เมตร = ${meterInCentimeters} เซนติเมตร`,
            ["ระยะที่วัดเป็นเซนติเมตร", "ระยะที่วัดเป็นเมตร"], rng
        );
    }

    function lengthWordProblem(rng) {
        const first = randomInt(10, 60, rng);
        const second = randomInt(1, Math.min(40, 100 - first), rng);
        const add = rng() < 0.5;
        const answer = add ? first + second : Math.max(first, second);
        const removed = add ? second : Math.min(first, second);
        const start = add ? first : Math.max(first, second);
        const result = add ? answer : start - removed;
        return numericQuestion(
            add
                ? `ริบบิ้นเส้นหนึ่งยาว ${first} เซนติเมตร อีกเส้นยาว ${second} เซนติเมตร\nนำมาต่อกันยาวกี่เซนติเมตร?`
                : `เชือกยาว ${start} เซนติเมตร ตัดไป ${removed} เซนติเมตร\nเหลือเชือกยาวกี่เซนติเมตร?`,
            result,
            add ? `${first} + ${second} = ${result}` : `${start} - ${removed} = ${result}`,
            rng, 0, 100
        );
    }

    function lengthHeightProblem(rng) {
        const first = randomInt(20, 80, rng);
        let second = randomInt(20, 80, rng);
        while (second === first) second = randomInt(20, 80, rng);
        const answer = Math.abs(first - second);
        return numericQuestion(
            `เชือกสีแดงยาว ${first} เซนติเมตร ส่วนเชือกสีฟ้ายาว ${second} เซนติเมตร\nสองเส้นยาวต่างกันกี่เซนติเมตร?`,
            answer,
            `${Math.max(first, second)} - ${Math.min(first, second)} = ${answer}`,
            rng, 0, 100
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
            renderPrompt(questionElement, question.prompt, topic);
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
