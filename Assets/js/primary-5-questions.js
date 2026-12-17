(function (root) {
    "use strict";

    const roundSize = 10;

    function randomInt(min, max, rng) {
        return min + Math.floor((rng || Math.random)() * (max - min + 1));
    }

    function pick(values, rng) {
        return values[randomInt(0, values.length - 1, rng)];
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
        const question = { format: "order", prompt, items: shuffle(values.map(String), rng), answerOrder: ordered.map(String), explanation };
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

    function milliText(value) {
        const whole = Math.floor(value / 1000), decimal = String(value % 1000).padStart(3, "0").replace(/0+$/, "");
        return decimal ? `${whole}.${decimal}` : String(whole);
    }

    function fractionText(n, d) {
        return `${n}/${d}`;
    }

    function gcd(a, b) {
        while (b) [a, b] = [b, a % b];
        return a;
    }

    function fractionResult(n, d) {
        const divisor = gcd(Math.abs(n), d);
        n /= divisor;
        d /= divisor;
        if (n >= d) {
            const whole = Math.floor(n / d), remainder = n % d;
            return remainder ? `${whole} ${remainder}/${d}` : String(whole);
        }
        return fractionText(n, d);
    }

    function parseNumberText(value) {
        return String(value).trim().toLowerCase().replace(/[\s,]/g, "");
    }

    function decimalsFraction(rng) {
        const denominator = pick([2, 4, 5, 8, 10, 20, 25, 50, 100], rng);
        const numerator = randomInt(1, denominator - 1, rng);
        const milli = numerator * 1000 / denominator;
        const answer = milliText(milli);
        return choiceQuestion(`เขียนเศษส่วน ${numerator}/${denominator} ในรูปทศนิยม`,
            answer, [milliText(milli + 100), milliText(Math.max(0, milli - 100)), milliText(milli + 10)],
            `นำตัวเศษหารด้วยตัวส่วน: ${numerator} ÷ ${denominator} = ${answer}`, rng,
            { type: "fraction", numerator, denominator });
    }

    function decimalsToFraction(rng) {
        const denominator = pick([10, 100, 1000], rng), numerator = randomInt(1, denominator - 1, rng);
        const decimal = milliText(numerator * 1000 / denominator);
        const simplified = gcd(numerator, denominator);
        const answer = fractionText(numerator / simplified, denominator / simplified);
        return choiceQuestion(`เขียนทศนิยม ${decimal} ในรูปเศษส่วนอย่างต่ำ`, answer,
            [fractionText(numerator, denominator * 10), fractionText(numerator + 1, denominator), fractionText(denominator, numerator)],
            `เขียนทศนิยมเป็นเศษส่วนส่วนสิบ/ร้อย/พัน แล้วหารด้วยตัวประกอบร่วม`, rng);
    }

    function decimalsMultiplyWhole(rng) {
        const value = randomInt(1, 99999, rng);
        const multiplier = randomInt(2, 15, rng), operand = milliText(value);
        return inputQuestion(`${operand} × ${multiplier} = □`, milliText(value * multiplier),
            "คูณเหมือนจำนวนเต็ม แล้วกำหนดจุดทศนิยมให้มีจำนวนตำแหน่งเดิม");
    }

    function decimalsMultiplyDecimals(rng) {
        const a = randomInt(10, 99, rng), b = randomInt(1, 9, rng);
        const answer = a * b;
        const left = milliText(a * 10), right = milliText(b * 100);
        return inputQuestion(`${left} × ${right} = □`, milliText(answer),
            "คูณตัวเลขโดยไม่สนใจจุดก่อน แล้วนับตำแหน่งทศนิยมรวมของตัวคูณทั้งสอง");
    }

    function decimalsDivideWhole(rng) {
        const divisor = randomInt(2, 9, rng), quotient = randomInt(101, 99999, rng);
        const dividend = quotient * divisor;
        return inputQuestion(`${milliText(dividend)} ÷ ${divisor} = □`, milliText(quotient),
            "หารตัวตั้งด้วยจำนวนนับ โดยคงค่าประจำหลักทศนิยมให้ถูกต้อง");
    }

    function decimalsDivideDecimals(rng) {
        const divisorTenths = randomInt(2, 9, rng), quotientTenths = randomInt(11, 99, rng);
        const dividendMilli = divisorTenths * quotientTenths * 10;
        const dividend = milliText(dividendMilli), divisor = milliText(divisorTenths * 100);
        const answer = milliText(quotientTenths * 100);
        return inputQuestion(`${dividend} ÷ ${divisor} = □`, answer,
            "คูณตัวตั้งและตัวหารด้วย 10 เพื่อให้ตัวหารเป็นจำนวนนับ แล้วหาร");
    }

    function decimalsRound(rng) {
        const value = randomInt(101, 99999, rng), decimal = milliText(value);
        const places = pick([1, 2], rng), scale = places === 1 ? 100 : 10;
        const rounded = Math.floor(value / scale + 0.5) * scale;
        const answer = milliText(rounded);
        return choiceQuestion(`ปัด ${decimal} ให้เป็นทศนิยม ${places} ตำแหน่ง`, answer,
            [milliText(rounded - scale), milliText(rounded + scale), decimal],
            `ดูหลักถัดไปแล้วปัดตามค่าของเลขโดด`, rng);
    }

    function decimalsMissing(rng) {
        const value = randomInt(1100, 80000, rng), addend = randomInt(100, 9000, rng);
        return inputQuestion(`${milliText(value)} + □ = ${milliText(value + addend)}`,
            milliText(addend), "นำผลบวกตั้งลบด้วยจำนวนที่ทราบ");
    }

    function decimalsMixedProblem(rng) {
        const unit = randomInt(125, 9500, rng), count = randomInt(2, 9, rng), extra = randomInt(50, unit, rng);
        const total = unit * count - extra;
        return choiceQuestion(`มีน้ำผลไม้ ${milliText(unit)} ลิตร ${count} ขวด ใช้ไป ${milliText(extra)} ลิตร เหลือเท่าใด`,
            milliText(total), [milliText(total + 100), milliText(Math.max(0, total - 100)), milliText(unit * count)],
            `คูณปริมาตรต่อขวดด้วยจำนวนขวด แล้วลบส่วนที่ใช้ไป`, rng);
    }

    function decimalsMoney(rng) {
        const price = randomInt(1000, 25000, rng), paid = price + randomInt(100, 10000, rng);
        return inputQuestion(`สินค้าราคา ${milliText(price)} บาท จ่ายเงิน ${milliText(paid)} บาท ได้เงินทอนเท่าใด`,
            milliText(paid - price), "เงินทอน = เงินที่จ่าย − ราคาสินค้า");
    }

    function fractionsCompare(rng) {
        const d1 = randomInt(2, 12, rng), d2 = randomInt(2, 12, rng);
        const n1 = randomInt(1, d1 - 1, rng), n2 = randomInt(1, d2 - 1, rng);
        const diff = n1 * d2 - n2 * d1, answer = diff === 0 ? "=" : diff > 0 ? ">" : "<";
        return choiceQuestion(`${n1}/${d1} □ ${n2}/${d2} เติม >, < หรือ =`, answer, ["<", ">", "="],
            "ทำตัวส่วนให้เท่ากัน หรือเปรียบเทียบผลคูณไขว้", rng);
    }

    function fractionsOrder(rng) {
        const denominator = randomInt(5, 12, rng);
        const nums = shuffle(Array.from({ length: denominator - 1 }, (_, index) => index + 1), rng).slice(0, 4);
        const values = nums.map(n => fractionText(n, denominator));
        const ordered = nums.slice().sort((a, b) => a - b).map(n => fractionText(n, denominator));
        return orderQuestion(`เรียงเศษส่วนจากน้อยไปมาก: ${values.join(" · ")}`, values, ordered,
            "เมื่อส่วนเท่ากัน ให้เรียงตามตัวเศษ", rng);
    }

    function fractionsAdd(rng) {
        const d1 = randomInt(2, 8, rng), multiplier = randomInt(2, 4, rng), d2 = d1 * multiplier;
        const n1 = randomInt(1, d1 - 1, rng), n2 = randomInt(1, d2 - 1, rng);
        const numerator = n1 * multiplier + n2, answer = fractionResult(numerator, d2);
        return choiceQuestion(`${n1}/${d1} + ${n2}/${d2} = ?`, answer,
            [fractionResult(n1 + n2, d1 + d2), fractionText(n1 * multiplier + n2, d2 * 2), fractionResult(Math.abs(n1 * multiplier - n2), d2)],
            `ทำส่วนให้เป็น ${d2} ก่อน แล้วบวกตัวเศษ`, rng);
    }

    function fractionsSubtract(rng) {
        const d1 = randomInt(2, 8, rng), multiplier = randomInt(2, 4, rng), d2 = d1 * multiplier;
        const n1 = randomInt(1, d1 - 1, rng), top = n1 * multiplier;
        let n2 = randomInt(1, d2 - 1, rng);
        if (n2 === top) n2 = n2 === 1 ? 2 : 1;
        const answerNumerator = Math.abs(top - n2);
        const prompt = top > n2 ? `${n1}/${d1} − ${n2}/${d2}` : `${n2}/${d2} − ${n1}/${d1}`;
        return choiceQuestion(`${prompt} = ?`, fractionResult(answerNumerator, d2),
            [fractionText(answerNumerator, d1), fractionText(top + n2, d2), fractionText(answerNumerator + 1, d2)],
            `ทำส่วนให้เท่ากันก่อน แล้วลบตัวเศษ`, rng);
    }

    function fractionsMixedAdd(rng) {
        const d = randomInt(3, 10, rng), w1 = randomInt(1, 5, rng), w2 = randomInt(1, 4, rng);
        const n1 = randomInt(1, d - 1, rng), n2 = randomInt(1, d - 1, rng);
        const total = (w1 + w2) * d + n1 + n2;
        return choiceQuestion(`${w1} ${n1}/${d} + ${w2} ${n2}/${d} = ?`, fractionResult(total, d),
            [`${w1 + w2} ${n1 + n2}/${d}`, `${w1 + w2 + 1} ${n1}/${d}`, fractionResult((w1 + w2) * d + n1 - n2, d)],
            "บวกจำนวนเต็มและเศษส่วน จากนั้นทดเศษส่วนที่เกินหนึ่ง", rng);
    }

    function fractionsMultiplyNumber(rng) {
        const n = randomInt(1, 8, rng), d = randomInt(n + 1, 12, rng), multiplier = randomInt(2, 9, rng);
        return choiceQuestion(`${multiplier} × ${n}/${d} = ?`, fractionResult(multiplier * n, d),
            [fractionResult(n, d * multiplier), fractionResult(multiplier + n, d), fractionResult(Math.abs(multiplier * n - 1), d)],
            "คูณตัวเศษด้วยจำนวนนับและคงตัวส่วนเดิม", rng);
    }

    function fractionsMultiply(rng) {
        const a = randomInt(1, 9, rng), b = randomInt(a + 1, 12, rng);
        const c = randomInt(1, 8, rng), d = randomInt(c + 1, 11, rng);
        return choiceQuestion(`${a}/${b} × ${c}/${d} = ?`, fractionResult(a * c, b * d),
            [fractionResult(a * d, b * c), fractionResult(a + c, b + d), fractionResult(a * c, b + d)],
            "คูณตัวเศษกับตัวเศษ และตัวส่วนกับตัวส่วน", rng);
    }

    function fractionsReciprocal(rng) {
        const n = randomInt(2, 11, rng), d = randomInt(1, n - 1, rng);
        return choiceQuestion(`ส่วนกลับของ ${n}/${d} คือข้อใด`, fractionText(d, n),
            [fractionText(n, d), fractionText(n + 1, d + 1), fractionText(d + 1, n)],
            "สลับตำแหน่งตัวเศษกับตัวส่วน", rng);
    }

    function fractionsDivide(rng) {
        const a = randomInt(1, 8, rng), b = randomInt(a + 1, 12, rng);
        const c = randomInt(1, 7, rng), d = randomInt(c + 1, 10, rng);
        return choiceQuestion(`${a}/${b} ÷ ${c}/${d} = ?`, fractionResult(a * d, b * c),
            [fractionResult(a * c, b * d), fractionResult(a * d, b * d), fractionResult(a + c, b + d)],
            `คูณด้วยส่วนกลับของ ${c}/${d}`, rng);
    }

    function fractionsMixedOperation(rng) {
        const d = randomInt(3, 9, rng), a = randomInt(1, d - 1, rng), b = randomInt(1, d - 1, rng);
        const multiplier = randomInt(2, 5, rng), total = a + b * multiplier;
        return choiceQuestion(`${a}/${d} + ${b}/${d} × ${multiplier} = ?`,
            fractionResult(total, d),
            [fractionResult((a + b) * multiplier, d), fractionResult(a + b, d * multiplier), fractionResult(a + b * multiplier, d * multiplier)],
            "คูณก่อนบวกตามลำดับการคำนวณ", rng);
    }

    function fractionsStory(rng) {
        const denominator = randomInt(4, 12, rng), a = randomInt(1, denominator - 1, rng), b = randomInt(1, denominator - 1, rng);
        return choiceQuestion(`ใช้แป้ง ${a}/${denominator} กก. ทำขนมชุดแรก และ ${b}/${denominator} กก. ในชุดที่สอง ใช้แป้งรวมเท่าใด`,
            fractionResult(a + b, denominator),
            [fractionText(a + b, denominator * 2), fractionResult(Math.abs(a - b), denominator), fractionResult(a * b, denominator)],
            "บวกเศษส่วนที่มีตัวส่วนเท่ากัน", rng);
    }

    function percentConvert(rng) {
        const percent = pick([10, 20, 25, 30, 40, 50, 60, 75, 80], rng);
        const fraction = fractionResult(percent, 100), decimal = milliText(percent * 10);
        const mode = pick(["fraction", "decimal"], rng);
        const answer = mode === "fraction" ? fraction : decimal;
        return choiceQuestion(`เขียน ${percent}% ในรูป${mode === "fraction" ? "เศษส่วนอย่างต่ำ" : "ทศนิยม"}`, answer,
            mode === "fraction" ? [fractionText(percent, 100), fractionText(percent + 10, 100), fractionText(100, percent)] : [milliText(percent * 100), milliText(percent), milliText(percent * 10 + 100)],
            `${percent}% = ${percent}/100 = ${decimal}`, rng);
    }

    function percentOfNumber(rng) {
        const percent = randomInt(5, 95, rng), number = randomInt(2, 100, rng) * 100;
        const answer = percent * number / 100;
        return choiceQuestion(`${percent}% ของ ${number.toLocaleString("en-US")} เท่ากับเท่าใด`, answer,
            [percent * number, answer + 100, Math.max(0, answer - 100)],
            `คำนวณ ${percent}/100 × ${number}`, rng);
    }

    function percentFindWhole(rng) {
        const whole = randomInt(2, 100, rng) * 100, percent = pick([10, 20, 25, 40, 50, 75], rng);
        const amount = whole * percent / 100;
        return inputQuestion(`${amount} เป็น ${percent}% ของจำนวนใด`, whole, `จำนวนทั้งหมด = ${amount} ÷ ${percent} × 100`);
    }

    function percentDiscount(rng) {
        const price = randomInt(10, 300, rng) * 100, percent = pick([5, 10, 15, 20, 25, 30, 40], rng);
        const discount = price * percent / 100;
        return choiceQuestion(`เสื้อราคา ${price} บาท ลด ${percent}% ได้ส่วนลดกี่บาท`, discount,
            [price - discount, discount + 10, Math.max(0, discount - 10)],
            `ส่วนลด = ${percent}% × ${price}`, rng);
    }

    function percentSalePrice(rng) {
        const price = randomInt(10, 300, rng) * 100, percent = pick([5, 10, 15, 20, 25, 30], rng);
        const discount = price * percent / 100, answer = price - discount;
        return inputQuestion(`สินค้าราคา ${price} บาท ลด ${percent}% ต้องจ่ายเงินกี่บาท`,
            answer, `ราคาหลังลด = ${price} − ${discount}`);
    }

    function percentProfitLoss(rng) {
        const cost = randomInt(20, 500, rng) * 100, percent = pick([5, 10, 15, 20, 25, 30], rng);
        const gain = cost * percent / 100, profit = rng() < 0.5;
        const answer = profit ? cost + gain : cost - gain;
        return choiceQuestion(`ซื้อสินค้าทุน ${cost} บาท แล้ว ${profit ? "ได้กำไร" : "ขาดทุน"} ${percent}% ราคาขายเป็นเท่าใด`,
            answer, [cost, cost + (profit ? -gain : gain), answer + 100],
            `คำนวณ ${percent}% ของทุน ${cost} แล้ว ${profit ? "บวก" : "ลบ"}กับทุน`, rng);
    }

    function percentTwoStep(rng) {
        const price = randomInt(100, 400, rng) * 100, first = pick([10, 20, 25], rng), second = pick([5, 10, 20], rng);
        const afterFirst = price * (100 - first) / 100, answer = afterFirst * (100 - second) / 100;
        return choiceQuestion(`ราคา ${price} บาท ลด ${first}% แล้วลดเพิ่มอีก ${second}% จากราคาที่เหลือ ต้องจ่ายเท่าใด`,
            answer, [price * (100 - first - second) / 100, afterFirst, answer + 100],
            `คิดส่วนลดครั้งแรกก่อน แล้วคิดส่วนลดครั้งที่สองจากราคาหลังลด`, rng);
    }

    function percentUnitary(rng) {
        const whole = randomInt(4, 20, rng) * 100, parts = randomInt(1, 4, rng) * 10;
        const percent = parts, amount = whole * percent / 100;
        return choiceQuestion(`สินค้า ${whole} ชิ้น มีตำหนิ ${amount} ชิ้น คิดเป็นกี่เปอร์เซ็นต์`,
            `${percent}%`, [`${percent + 5}%`, `${percent * 2}%`, `${Math.max(1, percent - 5)}%`],
            `หาส่วนของ 100: ${amount} ÷ ${whole} × 100`, rng);
    }

    function percentRatio(rng) {
        const base = randomInt(2, 12, rng), factor = randomInt(2, 8, rng);
        return choiceQuestion(`อัตราส่วน ${base}:${base * 2} เท่ากับร้อยละเท่าใดของจำนวนแรก`,
            "200%", ["50%", "100%", "150%"], `จำนวนที่สองเป็น ${base * 2 / base} เท่าของจำนวนแรก`, rng);
    }

    function percentMatch(rng) {
        const pairs = [
            { left: "25%", right: "1/4" },
            { left: "50%", right: "1/2" },
            { left: "75%", right: "3/4" },
            { left: "20%", right: "1/5" }
        ];
        return matchingQuestion("จับคู่ร้อยละกับเศษส่วนอย่างต่ำ", pairs, "เขียนร้อยละเป็นเศษส่วนส่วน 100 แล้วลดทอน", rng);
    }

    function ratioRead(rng) {
        const red = randomInt(2, 9, rng), blue = randomInt(2, 9, rng);
        return choiceQuestion(`ลูกปัดสีแดง ${red} เม็ด สีน้ำเงิน ${blue} เม็ด อัตราส่วนแดงต่อสีน้ำเงินคือข้อใด`,
            `${red}:${blue}`, [`${blue}:${red}`, `${red + blue}:${blue}`, `${red}:${red + blue}`],
            "เขียนจำนวนสีแรกเทียบกับจำนวนสีที่สองตามลำดับ", rng,
            { type: "ratioBars", first: red, second: blue });
    }

    function ratioEquivalent(rng) {
        const a = randomInt(2, 12, rng), b = randomInt(2, 12, rng), k = randomInt(2, 8, rng);
        return inputQuestion(`เติมอัตราส่วนที่เท่ากัน ${a}:${b} = ${a * k}:□`, b * k,
            `คูณทั้งสองจำนวนด้วย ${k}`);
    }

    function ratioSimplify(rng) {
        const a = randomInt(2, 12, rng), b = randomInt(2, 12, rng), factor = randomInt(2, 8, rng);
        const divisor = gcd(a, b), first = a / divisor, second = b / divisor;
        return choiceQuestion(`อัตราส่วน ${a * factor}:${b * factor} เขียนอย่างต่ำได้อย่างไร`,
            `${first}:${second}`, [`${a * factor}:${b}`, `${a}:${b * factor}`, `${a + 1}:${b + 1}`],
            `หารทั้งสองจำนวนด้วย ${factor * divisor}`, rng);
    }

    function ratioCompare(rng) {
        const a = randomInt(2, 8, rng), b = randomInt(2, 8, rng);
        const k = randomInt(2, 6, rng);
        const first = `${a}:${b}`, second = `${a * k}:${b * k}`;
        return choiceQuestion(`อัตราส่วน ${first} และ ${second} เป็นอย่างไร`,
            "เท่ากัน", ["อัตราส่วนแรกมากกว่า", "อัตราส่วนที่สองมากกว่า", "หาค่าไม่ได้"],
            "อัตราส่วนที่สองได้จากการคูณทั้งสองพจน์ของอัตราส่วนแรกด้วยจำนวนเดียวกัน", rng);
    }

    function ratioProportion(rng) {
        const a = randomInt(2, 12, rng), b = randomInt(2, 12, rng), k = randomInt(2, 9, rng);
        return inputQuestion(`${a}:${b} = ${a * k}:□`, b * k, "ใช้อัตราส่วนที่เท่ากันโดยคูณทั้งสองพจน์ด้วยตัวคูณเดียวกัน");
    }

    function ratioDirect(rng) {
        const per = randomInt(3, 25, rng), quantity = randomInt(2, 9, rng), target = quantity * randomInt(2, 6, rng);
        return choiceQuestion(`${quantity} แก้วใช้น้ำเชื่อม ${quantity * per} มล. ถ้าใช้ ${target} แก้ว ต้องใช้น้ำเชื่อมกี่มิลลิลิตร`,
            target * per, [quantity * per, target * per + per, target + per],
            `หาอัตราต่อแก้ว ${per} มล. แล้วคูณด้วย ${target}`, rng);
    }

    function ratioInverse(rng) {
        const workers = randomInt(2, 5, rng), factor = randomInt(2, 4, rng), days = randomInt(4, 10, rng) * factor;
        const more = workers * factor;
        return choiceQuestion(`คนงาน ${workers} คนทำงานเสร็จใน ${days} วัน หากมีคนงาน ${more} คนและทำงานได้เท่ากัน จะใช้เวลากี่วัน`,
            days * workers / more, [days * more / workers, days - 1, days + workers],
            "จำนวนคนงานกับจำนวนวันแปรผกผัน: คูณคนงาน × วันให้คงเดิม", rng);
    }

    function ratioScale(rng) {
        const cm = randomInt(2, 15), scale = pick([1000, 5000, 10000, 25000], rng);
        const meters = cm * scale / 100;
        return inputQuestion(`แผนที่มาตราส่วน 1:${scale} วัดระยะได้ ${cm} ซม. ระยะจริงกี่เมตร`,
            meters, `ระยะจริง = ${cm} × ${scale} ซม. แล้วแปลงเซนติเมตรเป็นเมตร`);
    }

    function ratioUnitRate(rng) {
        const count = randomInt(3, 12, rng), total = count * randomInt(15, 90, rng);
        return inputQuestion(`ส้ม ${count} ผล ราคา ${total} บาท ส้มผลละกี่บาท`, total / count, "หารราคารวมด้วยจำนวนส้ม");
    }

    function unitaryRecipe(rng) {
        const base = randomInt(2, 6, rng), scale = randomInt(2, 5, rng), flour = base * randomInt(100, 400, rng);
        return inputQuestion(`สูตรขนม ${base} ชิ้นใช้แป้ง ${flour} กรัม ถ้าทำ ${base * scale} ชิ้นต้องใช้แป้งกี่กรัม`,
            flour * scale, `หาแป้งต่อชิ้นแล้วคูณจำนวนชิ้นที่ต้องการ`);
    }

    function unitaryPrice(rng) {
        const count = randomInt(2, 10, rng), unitPrice = randomInt(5, 40, rng), target = randomInt(2, 10, rng);
        return choiceQuestion(`ดินสอ ${count} แท่ง ราคา ${count * unitPrice} บาท ดินสอ ${target} แท่งราคาเท่าใด`,
            target * unitPrice, [count * unitPrice, target * unitPrice + unitPrice, target + unitPrice],
            "หารราคารวมด้วยจำนวนดินสอเพื่อหาราคาต่อแท่ง แล้วคูณจำนวนที่ต้องการ", rng);
    }

    function unitaryMissing(rng) {
        const unit = randomInt(3, 30, rng), count = randomInt(2, 12, rng), total = unit * count;
        return inputQuestion(`${total} บาทซื้อสมุดได้ ${count} เล่ม สมุดเล่มละกี่บาท`, unit,
            `หารเงินรวมด้วยจำนวนเล่ม`);
    }

    function geometryAngleRelations(rng) {
        const degree = pick([35, 40, 55, 65, 75, 110, 125, 140], rng), relation = pick(["มุมแย้ง", "มุมสมนัย"], rng);
        return choiceQuestion(`เส้นขนานสองเส้นถูกเส้นตัดตัดกัน มุมหนึ่งมีขนาด ${degree}° มุม${relation}มีขนาดเท่าใด`,
            `${degree}°`, [`${180 - degree}°`, `${degree + 10}°`, `${360 - degree}°`],
            `เมื่อเส้นขนานถูกเส้นตัดตัด มุมแย้งและมุมสมนัยมีขนาดเท่ากัน`, rng,
            { type: "transversal", degree, relation });
    }

    function geometrySameSideInterior(rng) {
        const degree = pick([35, 50, 65, 75, 110, 125, 140], rng);
        return inputQuestion(`เส้นขนานถูกเส้นตัดตัด มุมภายในด้านเดียวกันมุมหนึ่ง ${degree}° อีกมุมมีขนาดกี่องศา`,
            180 - degree, "มุมภายในที่อยู่บนข้างเดียวกันของเส้นตัดรวมกันได้ 180°",
            { type: "transversal", degree, relation: "sameSide" });
    }

    function geometryParallelTest(rng) {
        const first = randomInt(35, 145, rng);
        const isParallel = rng() < 0.5, second = isParallel ? 180 - first : 180 - first + (rng() < 0.5 ? -10 : 10);
        return choiceQuestion(`มุมภายในด้านเดียวกันที่เกิดจากเส้นตัดมีขนาด ${first}° และ ${second}° เส้นตรงคู่นี้ขนานกันหรือไม่`,
            isParallel ? "ขนานกัน" : "ไม่ขนานกัน", ["ขนานกัน", "ไม่ขนานกัน", "ข้อมูลไม่พอ"],
            "ตรวจว่ามุมภายในด้านเดียวกันรวมกันได้ 180° หรือไม่", rng);
    }

    function geometryPolygonAngleSum(rng) {
        const sides = randomInt(3, 8), answer = (sides - 2) * 180;
        return choiceQuestion(`ผลรวมมุมภายในของรูปหลายเหลี่ยม ${sides} เหลี่ยมเท่ากับกี่องศา`,
            answer, [(sides - 1) * 180, sides * 180, (sides - 2) * 90],
            `แบ่งรูป ${sides} เหลี่ยมเป็น ${sides - 2} รูปสามเหลี่ยม`, rng);
    }

    function geometryTriangleAngle(rng) {
        const a = randomInt(25, 110, rng), b = randomInt(20, 160 - a, rng), c = 180 - a - b;
        return inputQuestion(`สามเหลี่ยมมีมุม ${a}° และ ${b}° มุมที่เหลือมีขนาดกี่องศา`, c,
            "ผลรวมมุมภายในสามเหลี่ยมเท่ากับ 180°");
    }

    function geometryParallelMatch(rng) {
        return matchingQuestion("จับคู่สมบัติของมุมที่เกิดจากเส้นขนานกับเส้นตัด", [
            { left: "มุมแย้ง", right: "อยู่คนละด้านของเส้นตัด" },
            { left: "มุมสมนัย", right: "อยู่ตำแหน่งเดียวกันของจุดตัด" },
            { left: "มุมภายในด้านเดียวกัน", right: "รวมกันได้ 180°" }
        ], "ใช้สมบัติของเส้นขนานและเส้นตัดขวาง", rng);
    }

    function shapeClassify(rng) {
        const cases = [
            { name: "สี่เหลี่ยมด้านขนาน", property: "ด้านตรงข้ามขนานกันสองคู่" },
            { name: "สี่เหลี่ยมขนมเปียกปูน", property: "ด้านทั้งสี่ยาวเท่ากัน" },
            { name: "สี่เหลี่ยมคางหมู", property: "มีด้านขนานกันหนึ่งคู่" },
            { name: "สี่เหลี่ยมรูปว่าว", property: "มีด้านประชิดยาวเท่ากันสองคู่" }
        ];
        const item = pick(cases, rng);
        return choiceQuestion(`รูปใดมีสมบัติว่า${item.property}`, item.name,
            cases.filter(candidate => candidate.name !== item.name).map(candidate => candidate.name),
            "เปรียบเทียบจำนวนคู่ของด้านที่ขนานกันและด้านที่ยาวเท่ากัน", rng);
    }

    function shapeProperties(rng) {
        const pairs = [
            { left: "ด้านขนาน", right: "ด้านตรงข้ามขนานกัน" },
            { left: "รูปว่าว", right: "ด้านประชิดยาวเท่ากัน" },
            { left: "สี่เหลี่ยมคางหมู", right: "มีด้านขนานหนึ่งคู่" },
            { left: "สี่เหลี่ยมขนมเปียกปูน", right: "ด้านทั้งสี่ยาวเท่ากัน" }
        ];
        return matchingQuestion("จับคู่รูปสี่เหลี่ยมกับสมบัติเด่น", pairs, "พิจารณาด้านและเส้นทแยงมุมของรูป", rng);
    }

    function shapeConstruction(rng) {
        const name = pick(["สี่เหลี่ยมด้านขนาน", "สี่เหลี่ยมคางหมู", "สี่เหลี่ยมรูปว่าว"], rng);
        const steps = name === "สี่เหลี่ยมด้านขนาน"
            ? ["ลากด้าน AB ตามความยาวที่กำหนด", "สร้างมุมที่จุด A ตามขนาดกำหนด", "ลากด้าน AD ตามความยาวกำหนด", "ลากด้านคู่ขนานให้ตัดกันครบรูป"]
            : name === "สี่เหลี่ยมคางหมู"
                ? ["ลากฐาน AB ตามความยาวที่กำหนด", "กำหนดด้าน CD ให้ขนานกับ AB", "กำหนดความยาวด้านข้าง", "เชื่อมจุดยอดให้ครบรูป"]
                : ["ลากเส้นทแยงมุม AC", "กำหนดความยาวด้านประชิดคู่แรก", "กำหนดด้านประชิดอีกคู่ให้เท่ากัน", "เชื่อมจุดยอดรอบรูป"];
        return orderQuestion(`เรียงขั้นตอนสร้าง${name}โดยใช้ความยาวด้านและมุมตามที่กำหนด`, steps, steps,
            "กำหนดด้านและแนวขนาน/มุมตามเงื่อนไขก่อน แล้วเชื่อมให้ครบรูป", rng, { type: "quadrilateral", shape: name });
    }

    function areaTriangle(rng) {
        const base = randomInt(4, 30, rng) * 2, height = randomInt(3, 25, rng);
        return choiceQuestion(`สามเหลี่ยมมีฐาน ${base} ซม. สูง ${height} ซม. มีพื้นที่กี่ตารางเซนติเมตร`,
            base * height / 2, [base * height, (base + height) / 2, base + height],
            "พื้นที่สามเหลี่ยม = 1/2 × ฐาน × สูง", rng, { type: "triangle", base, height });
    }

    function areaParallelogram(rng) {
        const base = randomInt(5, 35, rng), height = randomInt(3, 20, rng);
        return inputQuestion(`สี่เหลี่ยมด้านขนานมีฐาน ${base} ซม. และสูง ${height} ซม. พื้นที่เท่าใด`,
            base * height, "พื้นที่สี่เหลี่ยมด้านขนาน = ฐาน × สูง", { type: "parallelogram", base, height });
    }

    function areaRhombus(rng) {
        const d1 = randomInt(4, 20, rng) * 2, d2 = randomInt(3, 18, rng) * 2;
        return choiceQuestion(`รูปสี่เหลี่ยมขนมเปียกปูนมีเส้นทแยงมุม ${d1} และ ${d2} ซม. พื้นที่เท่าใด`,
            d1 * d2 / 2, [d1 * d2, d1 + d2, d1 * d2 / 4],
            "พื้นที่ = 1/2 × ผลคูณของเส้นทแยงมุม", rng);
    }

    function areaTrapezoid(rng) {
        const a = randomInt(5, 30, rng), b = randomInt(5, 30, rng), height = randomInt(2, 16, rng) * 2;
        return inputQuestion(`สี่เหลี่ยมคางหมูมีด้านคู่ขนาน ${a} และ ${b} ซม. สูง ${height} ซม. พื้นที่เท่าใด`,
            (a + b) * height / 2, "พื้นที่สี่เหลี่ยมคางหมู = 1/2 × ผลบวกด้านคู่ขนาน × สูง");
    }

    function areaPerimeterTriangle(rng) {
        const a = randomInt(6, 20, rng), b = randomInt(6, 20, rng);
        const c = randomInt(Math.abs(a - b) + 1, a + b - 1, rng);
        return inputQuestion(`ด้านของสามเหลี่ยมยาว ${a}, ${b} และ ${c} ซม. ความยาวรอบรูปเท่าใด`,
            a + b + c, "บวกความยาวด้านทั้งสาม");
    }

    function areaPolygonStory(rng) {
        const base = randomInt(8, 30, rng), height = randomInt(4, 20, rng), border = randomInt(2, 8, rng);
        return choiceQuestion(`แปลงดอกไม้รูปสี่เหลี่ยมด้านขนานมีฐาน ${base} ม. สูง ${height} ม. ต้องการปูหญ้าให้ครอบคลุมพื้นที่กี่ตารางเมตร`,
            base * height, [2 * (base + height), base + height, base * height / 2],
            "หาพื้นที่จากฐานคูณความสูง", rng);
    }

    function areaConvert(rng) {
        const volume = randomInt(2, 12, rng);
        return choiceQuestion(`${volume} ลูกบาศก์เมตร เท่ากับกี่ลูกบาศก์เซนติเมตร`,
            volume * 1000000, [volume * 1000, volume * 100, volume * 100000],
            "1 ลูกบาศก์เมตร = 1,000,000 ลูกบาศก์เซนติเมตร", rng);
    }

    function volumePrism(rng) {
        const l = randomInt(3, 20, rng), w = randomInt(2, 12, rng), h = randomInt(2, 10, rng);
        return inputQuestion(`ทรงสี่เหลี่ยมมุมฉากยาว ${l} ซม. กว้าง ${w} ซม. สูง ${h} ซม. มีปริมาตรกี่ลูกบาศก์เซนติเมตร`,
            l * w * h, "ปริมาตร = ยาว × กว้าง × สูง", { type: "prism", length: l, width: w, height: h });
    }

    function volumeMissingDimension(rng) {
        const w = randomInt(2, 12, rng), h = randomInt(2, 10, rng), l = randomInt(3, 20, rng), volume = l * w * h;
        return inputQuestion(`กล่องมีปริมาตร ${volume} ลบ.ซม. กว้าง ${w} ซม. สูง ${h} ซม. ยาวกี่เซนติเมตร`,
            l, `ความยาว = ปริมาตร ÷ (กว้าง × สูง)`);
    }

    function volumeCapacity(rng) {
        const liters = randomInt(2, 40, rng);
        return inputQuestion(`ถังมีความจุ ${liters} ลิตร เท่ากับกี่ลูกบาศก์เซนติเมตร`,
            liters * 1000, "1 ลิตร = 1,000 มิลลิลิตร = 1,000 ลูกบาศก์เซนติเมตร");
    }

    function volumeCmToM(rng) {
        const m3 = randomInt(1, 20, rng), cm3 = m3 * 1000000;
        return choiceQuestion(`${cm3.toLocaleString("en-US")} ลูกบาศก์เซนติเมตร เท่ากับกี่ลูกบาศก์เมตร`,
            m3, [m3 * 1000, m3 * 100, m3 / 10],
            "1 ลูกบาศก์เมตรมี 1,000,000 ลูกบาศก์เซนติเมตร", rng);
    }

    function volumeStory(rng) {
        const l = randomInt(5, 18, rng), w = randomInt(3, 12, rng), h = randomInt(2, 8, rng);
        const volume = l * w * h;
        return choiceQuestion(`ตู้ปลายาว ${l} เดซิเมตร กว้าง ${w} เดซิเมตร และสูง ${h} เดซิเมตร เติมน้ำได้กี่ลิตรเมื่อเต็มพอดี`,
            volume, [volume * 10, volume / 10, l * w + h],
            "1 ลูกบาศก์เดซิเมตร = 1 ลิตร", rng, { type: "prism", length: l, width: w, height: h });
    }

    function volumeCompare(rng) {
        const a = randomInt(2, 20, rng) * 1000, b = randomInt(2, 20, rng);
        return choiceQuestion(`${a} ลูกบาศก์เซนติเมตร □ ${b} ลิตร เติม >, < หรือ =`,
            a === b * 1000 ? "=" : a > b * 1000 ? ">" : "<", ["<", ">", "="],
            "แปลงลิตรเป็นลูกบาศก์เซนติเมตรโดยคูณ 1,000", rng);
    }

    function volumeCubeCount(rng) {
        const l = randomInt(3, 10, rng), w = randomInt(2, 8, rng), h = randomInt(2, 7, rng);
        return choiceQuestion(`กล่องเต็มด้วยลูกบาศก์หน่วย เรียง ${l} ลูกตามยาว ${w} ลูกตามกว้าง ${h} ชั้น จะมีทั้งหมดกี่ลูก`,
            l * w * h, [l * w + h, l + w + h, 2 * l * w * h],
            "จำนวนลูกบาศก์ = จำนวนตามยาว × จำนวนตามกว้าง × จำนวนชั้น");
    }

    function volumeCapacityStory(rng) {
        const l = randomInt(4, 12, rng), w = randomInt(3, 10, rng), h = randomInt(2, 8, rng);
        const capacity = l * w * h;
        return inputQuestion(`ภาชนะทรงสี่เหลี่ยมมุมฉากยาว ${l} เดซิเมตร กว้าง ${w} เดซิเมตร สูง ${h} เดซิเมตร จุน้ำได้กี่ลิตรเมื่อเต็ม`,
            capacity, "ปริมาตรเป็นลูกบาศก์เดซิเมตรมีค่าเท่ากับความจุลิตร");
    }

    function dataLineRead(rng) {
        const names = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค."];
        const values = [randomInt(5, 12, rng), randomInt(13, 20, rng), randomInt(21, 28, rng), randomInt(29, 36, rng), randomInt(37, 45, rng)];
        const index = randomInt(0, 3, rng), difference = values[index + 1] - values[index];
        return choiceQuestion(`จากกราฟ อุณหภูมิเพิ่มขึ้นจาก ${names[index]} ถึง ${names[index + 1]} กี่องศา`,
            difference, [values[index + 1], values[index], difference + 2],
            `${values[index + 1]} − ${values[index]} = ${difference}`, rng,
            { type: "lineChart", rows: names.map((name, i) => ({ name, value: values[i] })) });
    }

    function dataLineOrder(rng) {
        const rows = [
            { name: "วันจันทร์", value: randomInt(10, 20, rng) },
            { name: "วันอังคาร", value: randomInt(21, 30, rng) },
            { name: "วันพุธ", value: randomInt(31, 40, rng) },
            { name: "วันพฤหัสบดี", value: randomInt(41, 50, rng) }
        ];
        const values = rows.map(row => `${row.name} ${row.value}`);
        return orderQuestion("เรียงจุดข้อมูลในกราฟจากค่าน้อยไปมาก", values, values,
            "อ่านค่าบนแกนตั้งแล้วเรียงตามเวลา", rng, { type: "lineChart", rows: rows.map(row => ({ name: row.name.slice(0, 3), value: row.value })) });
    }

    function dataBarCompare(rng) {
        const rows = [
            { name: "ทีม A", value: randomInt(10, 25, rng) },
            { name: "ทีม B", value: randomInt(26, 40, rng) },
            { name: "ทีม C", value: randomInt(41, 55, rng) }
        ];
        const answer = rows[2].value - rows[0].value;
        return inputQuestion("จากแผนภูมิแท่งเปรียบเทียบ ทีม C มีคะแนนมากกว่าทีม A กี่คะแนน",
            answer, `${rows[2].value} − ${rows[0].value} = ${answer}`, { type: "barChart", rows });
    }

    function dataPieRead(rng) {
        const values = [20, 30, 50], names = ["กีฬา", "ดนตรี", "ศิลปะ"];
        const index = randomInt(0, 2, rng), percent = values[index], degrees = percent * 3.6;
        return choiceQuestion(`ในแผนภูมิวงกลม มีนักเรียน ${names[index]} คิดเป็น ${degrees}° จากวงกลมทั้งหมด คิดเป็นกี่เปอร์เซ็นต์`,
            `${percent}%`, [`${percent + 10}%`, `${percent - 10}%`, `${100 - percent}%`],
            `${degrees}° ÷ 360° × 100 = ${percent}%`, rng,
            { type: "pieChart", rows: names.map((name, i) => ({ name, value: values[i] })) });
    }

    function dataPieTotal(rng) {
        const total = randomInt(10, 50, rng) * 10, percent = pick([10, 20, 25, 30, 40, 50], rng);
        const count = total * percent / 100;
        return inputQuestion(`จากนักเรียน ${total} คน ${percent}% เลือกเดินทางด้วยรถโดยสาร มีนักเรียนกี่คน`,
            count, `คำนวณ ${percent}/100 × ${total}`);
    }

    function dataCollect(rng) {
        const cases = [
            { prompt: "ต้องการทราบกิจกรรมที่นักเรียนชอบ ควรเก็บข้อมูลอย่างไร", answer: "สอบถามนักเรียน" },
            { prompt: "ต้องการนับรถที่ผ่านโรงเรียน ควรเก็บข้อมูลอย่างไร", answer: "สังเกตและนับ" },
            { prompt: "ต้องการทราบจำนวนหนังสือในห้องสมุด ควรเก็บข้อมูลอย่างไร", answer: "ตรวจนับหนังสือ" }
        ];
        const item = pick(cases, rng);
        return choiceQuestion(item.prompt, item.answer, ["คาดเดา", "ถามเพียงคนเดียว", "นับข้อมูลคนละเรื่อง"],
            "เลือกวิธีเก็บข้อมูลให้ตรงกับคำถาม", rng);
    }

    function dataPieMatch(rng) {
        return matchingQuestion("จับคู่สัดส่วนของแผนภูมิวงกลมกับขนาดมุม", [
            { left: "25%", right: "90°" },
            { left: "50%", right: "180°" },
            { left: "10%", right: "36°" },
            { left: "75%", right: "270°" }
        ], "หนึ่งรอบวงกลมมี 360°", rng);
    }

    function probabilityLikelihood(rng) {
        const events = [
            { prompt: "โยนลูกเต๋ามาตรฐานแล้วได้แต้ม 1 ถึง 6", answer: "แน่นอน" },
            { prompt: "หยิบลูกบอลสีแดงจากถุงที่มีแต่ลูกบอลสีน้ำเงิน", answer: "เป็นไปไม่ได้" },
            { prompt: "โยนเหรียญแล้วออกหัว", answer: "อาจเกิดขึ้นหรือไม่ก็ได้" }
        ];
        const event = pick(events, rng);
        return choiceQuestion(`เหตุการณ์ใดอธิบาย “${event.prompt}” ได้ถูกต้อง`, event.answer,
            ["แน่นอน", "อาจเกิดขึ้นหรือไม่ก็ได้", "เป็นไปไม่ได้"],
            "พิจารณาว่าเหตุการณ์เกิดได้ทุกครั้ง บางครั้ง หรือเกิดไม่ได้เลย", rng);
    }

    function probabilityFraction(rng) {
        const total = randomInt(4, 12, rng), favorable = randomInt(1, total - 1, rng);
        return choiceQuestion(`ในถุงมีลูกบอลทั้งหมด ${total} ลูก เป็นสีแดง ${favorable} ลูก ความน่าจะเป็นที่จะหยิบได้สีแดงคือเท่าใด`,
            fractionResult(favorable, total),
            [fractionText(total, favorable), fractionResult(total - favorable, total), fractionText(favorable + 1, total)],
            "ความน่าจะเป็น = จำนวนผลที่ต้องการ ÷ จำนวนผลทั้งหมด", rng,
            { type: "probability", favorable, total });
    }

    function probabilityCompare(rng) {
        const a = randomInt(1, 5, rng), b = randomInt(6, 10, rng);
        const c = randomInt(1, 4, rng), d = randomInt(6, 10, rng);
        const first = a / b, second = c / d, answer = first === second ? "=" : first > second ? ">" : "<";
        return choiceQuestion(`เปรียบเทียบโอกาส ${a}/${b} □ ${c}/${d}`, answer, ["<", ">", "="],
            "เปรียบเทียบเศษส่วนด้วยการทำตัวส่วนเท่ากันหรือคูณไขว้", rng);
    }

    const topics = {
        decimals: {
            title: "ทศนิยมและการคำนวณ",
            description: "เศษส่วนกับทศนิยม · คูณและหารทศนิยม · ปัดเศษ · โจทย์หลายขั้น",
            templates: [decimalsFraction, decimalsToFraction, decimalsMultiplyWhole, decimalsMultiplyDecimals, decimalsDivideWhole, decimalsDivideDecimals, decimalsRound, decimalsMissing, decimalsMixedProblem, decimalsMoney]
        },
        fractions: {
            title: "เศษส่วนและจำนวนคละ",
            description: "เปรียบเทียบ · เรียงลำดับ · บวก ลบ คูณ หาร · ส่วนกลับและโจทย์ปัญหา",
            templates: [fractionsCompare, fractionsOrder, fractionsAdd, fractionsSubtract, fractionsMixedAdd, fractionsMultiplyNumber, fractionsMultiply, fractionsReciprocal, fractionsDivide, fractionsMixedOperation, fractionsStory]
        },
        percent: {
            title: "ร้อยละ กำไร ขาดทุน และส่วนลด",
            description: "แปลงร้อยละ · หาร้อยละของจำนวน · ราคาขาย · ส่วนลดและกำไรขาดทุน",
            templates: [percentConvert, percentOfNumber, percentFindWhole, percentDiscount, percentSalePrice, percentProfitLoss, percentTwoStep, percentUnitary, percentRatio, percentMatch]
        },
        ratio: {
            title: "อัตราส่วนและสัดส่วน",
            description: "อ่านและทำอัตราส่วนอย่างต่ำ · สัดส่วนตรง/ผกผัน · มาตราส่วนและอัตราต่อหน่วย",
            templates: [ratioRead, ratioEquivalent, ratioSimplify, ratioCompare, ratioProportion, ratioDirect, ratioInverse, ratioScale, ratioUnitRate]
        },
        unitary: {
            title: "บัญญัติไตรยางศ์และอัตราต่อหน่วย",
            description: "เทียบหน่วย · สูตรและราคา · หาค่าที่ไม่ทราบจากสัดส่วน",
            templates: [unitaryRecipe, unitaryPrice, unitaryMissing, ratioDirect, ratioInverse, ratioUnitRate]
        },
        geometry: {
            title: "เส้นขนาน มุม และรูปหลายเหลี่ยม",
            description: "มุมจากเส้นตัด · สมบัติเส้นขนาน · มุมภายในและรูปสามเหลี่ยม",
            templates: [geometryAngleRelations, geometrySameSideInterior, geometryParallelTest, geometryPolygonAngleSum, geometryTriangleAngle, geometryParallelMatch]
        },
        quadrilaterals: {
            title: "รูปสี่เหลี่ยมและการสร้างรูป",
            description: "จำแนกรูป · สมบัติด้าน/มุม · เรียงขั้นตอนการสร้างรูป",
            templates: [shapeClassify, shapeProperties, shapeConstruction]
        },
        area: {
            title: "พื้นที่และความยาวรอบรูป",
            description: "สามเหลี่ยม · สี่เหลี่ยมด้านขนาน · ขนมเปียกปูน · คางหมูและรูปหลายเหลี่ยม",
            templates: [areaTriangle, areaParallelogram, areaRhombus, areaTrapezoid, areaPerimeterTriangle, areaPolygonStory]
        },
        volume: {
            title: "ปริมาตรและความจุ",
            description: "ทรงสี่เหลี่ยมมุมฉาก · แปลงหน่วย · หามิติที่หายไปและแก้โจทย์",
            templates: [volumePrism, volumeMissingDimension, volumeCapacity, volumeCmToM, volumeStory, volumeCompare, volumeCubeCount, volumeCapacityStory, areaConvert]
        },
        data: {
            title: "สถิติ แผนภูมิ และความน่าจะเป็น",
            description: "อ่านกราฟเส้น · แผนภูมิแท่ง/วงกลม · เก็บข้อมูลและเหตุการณ์สุ่ม",
            templates: [dataLineRead, dataLineOrder, dataBarCompare, dataPieRead, dataPieTotal, dataCollect, dataPieMatch, probabilityLikelihood, probabilityFraction, probabilityCompare]
        }
    };

    function createQuestion(topic, rng) {
        const selected = topics[topic] || topics.decimals, random = rng || Math.random;
        return selected.templates[randomInt(0, selected.templates.length - 1, random)](random);
    }

    function createQuestions(topic, count, rng) {
        const selected = topics[topic] || topics.decimals, random = rng || Math.random;
        const size = count === undefined ? roundSize : count, questions = [];
        while (questions.length < size) {
            shuffle(selected.templates, random).slice(0, size - questions.length)
                .forEach(template => questions.push(template(random)));
        }
        return questions;
    }

    const api = { topics, createQuestion, createQuestions, roundSize };
    root.Primary5Questions = api;
    if (typeof module !== "undefined" && module.exports) module.exports = api;

    if (!root.document) return;

    function svg(tag, attributes) {
        const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.keys(attributes).forEach(key => element.setAttribute(key, attributes[key]));
        return element;
    }

    function renderVisual(container, visual) {
        if (!visual) return;
        if (visual.type === "table") {
            const table = document.createElement("table");
            table.className = "p5-data-table";
            const head = document.createElement("thead"), row = document.createElement("tr");
            visual.headers.forEach(value => { const cell = document.createElement("th"); cell.textContent = value; row.appendChild(cell); });
            head.appendChild(row);
            const body = document.createElement("tbody");
            visual.rows.forEach(values => { const tr = document.createElement("tr"); values.forEach(value => { const td = document.createElement("td"); td.textContent = String(value); tr.appendChild(td); }); body.appendChild(tr); });
            table.append(head, body);
            container.appendChild(table);
            return;
        }
        const picture = svg("svg", { viewBox: "0 0 300 190", role: "img", "aria-label": "ภาพประกอบโจทย์" });
        if (visual.type === "fraction") {
            const width = 260 / visual.denominator;
            for (let i = 0; i < visual.denominator; i++) picture.appendChild(svg("rect", { x: 20 + i * width, y: 65, width, height: 45, fill: i < visual.numerator ? "#75b6d2" : "#fff", stroke: "#315a78", "stroke-width": 2 }));
        } else if (visual.type === "transversal") {
            picture.appendChild(svg("line", { x1: 40, y1: 55, x2: 260, y2: 55, stroke: "#315a78", "stroke-width": 3 }));
            picture.appendChild(svg("line", { x1: 40, y1: 135, x2: 260, y2: 135, stroke: "#315a78", "stroke-width": 3 }));
            picture.appendChild(svg("line", { x1: 90, y1: 160, x2: 215, y2: 25, stroke: "#e85a71", "stroke-width": 3 }));
            const label = svg("text", { x: 105, y: 48, "font-size": 14, fill: "#1d3145" });
            label.textContent = `${visual.degree}°`;
            picture.appendChild(label);
        } else if (visual.type === "triangle") {
            picture.appendChild(svg("polygon", { points: "150,30 55,155 245,155", fill: "#d8edf2", stroke: "#315a78", "stroke-width": 3 }));
            const base = svg("text", { x: 150, y: 176, "text-anchor": "middle", "font-size": 14 });
            base.textContent = `ฐาน ${visual.base} · สูง ${visual.height}`;
            picture.appendChild(base);
        } else if (visual.type === "parallelogram") {
            picture.appendChild(svg("polygon", { points: "70,55 250,55 215,145 35,145", fill: "#d8edf2", stroke: "#315a78", "stroke-width": 3 }));
            const label = svg("text", { x: 145, y: 175, "text-anchor": "middle", "font-size": 14 });
            label.textContent = `ฐาน ${visual.base} · สูง ${visual.height}`;
            picture.appendChild(label);
        } else if (visual.type === "quadrilateral") {
            const points = visual.shape === "สี่เหลี่ยมคางหมู" ? "65,55 235,55 210,145 90,145"
                : visual.shape === "สี่เหลี่ยมรูปว่าว" ? "150,25 230,95 150,165 70,95"
                    : "75,50 240,50 215,140 50,140";
            picture.appendChild(svg("polygon", { points, fill: "#d8edf2", stroke: "#315a78", "stroke-width": 3 }));
        } else if (visual.type === "prism") {
            const { length, width, height } = visual;
            picture.appendChild(svg("polygon", { points: "70,75 185,75 225,45 110,45", fill: "#e8f5f8", stroke: "#315a78", "stroke-width": 2 }));
            picture.appendChild(svg("polygon", { points: "70,75 70,145 185,145 185,75", fill: "#c9e8ef", stroke: "#315a78", "stroke-width": 2 }));
            picture.appendChild(svg("polygon", { points: "185,75 225,45 225,115 185,145", fill: "#b2d8e4", stroke: "#315a78", "stroke-width": 2 }));
            const label = svg("text", { x: 150, y: 177, "text-anchor": "middle", "font-size": 13 });
            label.textContent = `${length} × ${width} × ${height}`;
            picture.appendChild(label);
        } else if (visual.type === "barChart" || visual.type === "lineChart") {
            const rows = visual.rows, max = Math.max(...rows.map(row => row.value)), left = 42, top = 25, height = 115, step = 220 / Math.max(1, rows.length - 1);
            const points = rows.map((row, i) => `${left + i * step},${top + height - row.value / max * height}`);
            if (visual.type === "lineChart") picture.appendChild(svg("polyline", { points: points.join(" "), fill: "none", stroke: "#287e91", "stroke-width": 4 }));
            rows.forEach((row, i) => {
                const x = visual.type === "barChart" ? left + (i + 0.5) * (220 / rows.length) : rows.length > 1 ? left + i * step : 150;
                const y = top + height - row.value / max * height;
                if (visual.type === "barChart") {
                    const barWidth = Math.min(34, 180 / rows.length), barX = x - barWidth / 2;
                    picture.appendChild(svg("rect", { x: barX, y, width: barWidth, height: top + height - y, fill: "#56a8b8" }));
                } else picture.appendChild(svg("circle", { cx: x, cy: y, r: 5, fill: "#e85a71" }));
                const label = svg("text", { x, y: top + height + 18, "text-anchor": "middle", "font-size": 10 });
                label.textContent = row.name.slice(0, 5);
                picture.appendChild(label);
                const value = svg("text", { x, y: y - 7, "text-anchor": "middle", "font-size": 11 });
                value.textContent = String(row.value);
                picture.appendChild(value);
            });
            picture.appendChild(svg("line", { x1: 30, y1: top + height, x2: 285, y2: top + height, stroke: "#315a78", "stroke-width": 2 }));
        } else if (visual.type === "pieChart") {
            const colors = ["#55a6b8", "#f0a36f", "#8c83c5", "#75b784"];
            let angle = -Math.PI / 2;
            visual.rows.forEach((row, i) => {
                const next = angle + row.value / 100 * Math.PI * 2;
                const x1 = 150 + 70 * Math.cos(angle), y1 = 90 + 70 * Math.sin(angle);
                const x2 = 150 + 70 * Math.cos(next), y2 = 90 + 70 * Math.sin(next);
                picture.appendChild(svg("path", { d: `M 150 90 L ${x1} ${y1} A 70 70 0 ${row.value > 50 ? 1 : 0} 1 ${x2} ${y2} Z`, fill: colors[i % colors.length], stroke: "#fff", "stroke-width": 2 }));
                angle = next;
            });
            const label = svg("text", { x: 150, y: 177, "text-anchor": "middle", "font-size": 13 });
            label.textContent = visual.rows.map(row => `${row.name} ${row.value}%`).join(" · ");
            picture.appendChild(label);
        } else if (visual.type === "ratioBars") {
            const max = Math.max(visual.first, visual.second);
            [[visual.first, 65], [visual.second, 120]].forEach(([value, y]) => {
                picture.appendChild(svg("rect", { x: 60, y, width: 180 * value / max, height: 28, rx: 5, fill: "#75b6d2" }));
                const label = svg("text", { x: 250, y: y + 20, "font-size": 14 });
                label.textContent = String(value);
                picture.appendChild(label);
            });
        } else if (visual.type === "probability") {
            for (let i = 0; i < visual.total; i++) {
                const x = 35 + (i % 6) * 40, y = 55 + Math.floor(i / 6) * 40;
                picture.appendChild(svg("circle", { cx: x, cy: y, r: 14, fill: i < visual.favorable ? "#e56e77" : "#7baed0", stroke: "#315a78", "stroke-width": 1.5 }));
            }
        }
        container.appendChild(picture);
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
            } else element.appendChild(document.createTextNode(part));
        });
    }

    function matchesAnswer(value, expected) {
        const actual = String(value).trim(), answer = String(expected).trim();
        if (/^-?\d+(?:\.\d+)?$/.test(actual) && /^-?\d+(?:\.\d+)?$/.test(answer)) return Number(actual) === Number(answer);
        return parseNumberText(actual) === parseNumberText(answer);
    }

    function renderQuestion(question, round, score, topic, onAnswered) {
        const prompt = document.getElementById("questionText"), answers = document.getElementById("answerArea");
        const result = document.getElementById("resultMessage"), explanation = document.getElementById("explanation");
        document.getElementById("topicTitle").textContent = topics[topic].title;
        document.getElementById("progress").textContent = `ข้อ ${round} / ${roundSize} · คะแนน ${score}`;
        renderPrompt(prompt, question.prompt);
        result.textContent = "";
        result.className = "p5-result";
        explanation.textContent = "";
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
            result.className = `p5-result ${correct ? "is-correct" : "is-incorrect"}`;
            explanation.textContent = question.explanation;
            answers.querySelectorAll("button,input,select").forEach(control => { control.disabled = true; });
            onAnswered(correct);
        };

        if (question.format === "choice") {
            question.choices.forEach(value => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "p5-choice";
                button.textContent = value;
                button.addEventListener("click", () => submit(value));
                answers.appendChild(button);
            });
        } else if (question.format === "input") {
            const form = document.createElement("form");
            form.className = "p5-answer-row";
            const input = document.createElement("input");
            input.type = "text";
            input.inputMode = /^-?\d+(?:\.\d+)?$/.test(question.answer) ? "decimal" : "text";
            input.autocomplete = "off";
            input.setAttribute("aria-label", "คำตอบ");
            input.placeholder = "พิมพ์คำตอบ";
            const button = document.createElement("button");
            button.type = "submit";
            button.className = "p5-submit";
            button.textContent = "ตรวจคำตอบ";
            form.addEventListener("submit", event => { event.preventDefault(); submit(input.value); });
            form.append(input, button);
            answers.appendChild(form);
            input.focus();
        } else if (question.format === "order") {
            const selects = [];
            question.items.forEach((item, index) => {
                const row = document.createElement("label");
                row.className = "p5-sort-row";
                row.appendChild(document.createTextNode(`ลำดับที่ ${index + 1}`));
                const select = document.createElement("select");
                select.setAttribute("aria-label", `ลำดับที่ ${index + 1}`);
                select.add(new Option("เลือกคำตอบ", ""));
                question.items.forEach(value => select.add(new Option(value, value)));
                row.appendChild(select);
                answers.appendChild(row);
                selects.push(select);
            });
            const button = document.createElement("button");
            button.type = "button";
            button.className = "p5-submit";
            button.textContent = "ตรวจลำดับ";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        } else if (question.format === "match") {
            const selects = [];
            question.pairs.forEach(pair => {
                const row = document.createElement("label");
                row.className = "p5-match-row";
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
            button.className = "p5-submit";
            button.textContent = "ตรวจการจับคู่";
            button.addEventListener("click", () => submit(selects.map(select => select.value)));
            answers.appendChild(button);
        }
    }

    function startQuiz() {
        const params = new URLSearchParams(root.location.search);
        const topic = topics[params.get("topic")] ? params.get("topic") : "decimals";
        const questions = createQuestions(topic, roundSize);
        let index = 0, score = 0;
        const restart = document.getElementById("restartButton");

        function showQuestion() {
            restart.hidden = true;
            renderQuestion(questions[index], index + 1, score, topic, correct => {
                if (correct) score++;
                if (index + 1 < questions.length) {
                    const next = document.createElement("button");
                    next.type = "button";
                    next.className = "p5-submit p5-next";
                    next.textContent = "ข้อต่อไป";
                    next.addEventListener("click", () => { index++; showQuestion(); });
                    document.getElementById("answerArea").appendChild(next);
                } else {
                    document.getElementById("progress").textContent = `จบชุดฝึก · ได้ ${score} จาก ${roundSize} คะแนน`;
                    restart.hidden = false;
                }
            });
        }

        restart.addEventListener("click", () => {
            index = 0;
            score = 0;
            questions.splice(0, questions.length, ...createQuestions(topic, roundSize));
            showQuestion();
        });
        showQuestion();
    }

    if (document.getElementById("questionText")) startQuiz();
})(typeof globalThis !== "undefined" ? globalThis : this);
