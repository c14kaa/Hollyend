/* Curriculum map and the question sets that cover it.
   Millie: Year 5 (school curriculum overview + Term 1 guide). Kristan: Year 8 curriculum overview.
   Statuses ("done", "now", "next", "later") are updated by the school run each week. */

/* ===================== Millie · Year 5 ===================== */
function bq(topic, bank, tip) { var s = pick(bank); return q(topic, s[0], s[1], s[2], s[3], "", { notes: s[4] || {}, tip: tip || null, steps: s[5] || null }); }

/* --- Maths: squares and cubes --- */
M.squareCube = function (L) {
  var kind = L === 1 ? "sq" : pick(["sq", "cube", L === 3 ? "spot" : "cube"]);
  if (kind === "sq") {
    var n = L === 1 ? rnd(2, 10) : rnd(6, 12), a = n * n, notes = {};
    notes[n * 2] = "That's " + n + " × 2. Squared means " + n + " × " + n + ".";
    notes[n + n * n - n + 1] = "Nearly. Check " + n + " × " + n + " again.";
    return q("Square & cube numbers", "What is " + n + "²?", a, [n * 2, a + n, a - n, n * 3], n + "² means " + n + " × " + n + " = " + a + ".", "",
      { notes: notes, steps: ["The little 2 means 'squared': multiply the number by itself.", n + " × " + n + " = " + a + "."], tip: "Squared ² = two of the number multiplied. Cubed ³ = three of them." });
  }
  if (kind === "cube") {
    var m = rnd(2, L === 3 ? 6 : 5), c = m * m * m, n2 = {};
    n2[m * 3] = "That's " + m + " × 3. Cubed means " + m + " × " + m + " × " + m + ".";
    n2[m * m] = "That's " + m + " squared. Cubed needs one more × " + m + ".";
    return q("Square & cube numbers", "What is " + m + "³?", c, [m * 3, m * m, c + m, c - m], m + "³ = " + m + " × " + m + " × " + m + " = " + (m * m) + " × " + m + " = " + c + ".", "",
      { notes: n2, steps: [m + " × " + m + " = " + (m * m) + ".", (m * m) + " × " + m + " = " + c + "."], tip: "Cubed ³ = multiply three of the number: 2³ = 2 × 2 × 2 = 8." });
  }
  var sqs = [16, 25, 36, 49, 64, 81, 100, 121, 144], pickSq = pick(sqs), others = shuffle([18, 24, 30, 40, 45, 50, 60, 72, 90, 20, 32]).slice(0, 3);
  return q("Square & cube numbers", "Which of these is a square number?", pickSq, others,
    pickSq + " = " + Math.sqrt(pickSq) + " × " + Math.sqrt(pickSq) + ", so it's a square number.", "",
    { steps: ["A square number is a number times itself.", "Test each: " + pickSq + " = " + Math.sqrt(pickSq) + " × " + Math.sqrt(pickSq) + "."], tip: "Learn the squares to 12 × 12: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144." });
};

/* --- Maths: multiply and divide by 10, 100 and 1000 --- */
M.mulDiv10 = function (L) {
  var p = pick(L === 1 ? [10, 100] : [10, 100, 1000]), div = Math.random() < 0.5;
  var base = L === 1 ? rnd(3, 99) : L === 2 ? pick([rnd(12, 999), rnd(1, 99) / 10]) : pick([rnd(1, 999) / 10, rnd(1, 999) / 100, rnd(1001, 9999)]);
  var ans = div ? base / p : base * p;
  var clean = function (x) { return String(Math.round(x * 100000) / 100000); };
  var wrongs = [div ? base * p : base / p, div ? base / (p * 10) : base * p * 10, div ? base / (p / 10) : base * (p / 10)].map(clean);
  var notes = {}; notes[wrongs[0]] = div ? "You multiplied. Dividing makes the number SMALLER." : "You divided. Multiplying makes the number BIGGER.";
  notes[wrongs[1]] = "That's one place too far. " + p + " has " + (String(p).length - 1) + " zero(s), so the digits move " + (String(p).length - 1) + " place(s).";
  notes[wrongs[2]] = "One place short. The digits move " + (String(p).length - 1) + " places for " + p + ".";
  var z = String(p).length - 1;
  return q("× and ÷ by 10, 100, 1000", nf(base) + (div ? " ÷ " : " × ") + nf(p) + " = ?", clean(ans), wrongs,
    "Each digit moves " + z + " place" + (z > 1 ? "s" : "") + (div ? " to the right (smaller)" : " to the left (bigger)") + ": " + nf(base) + (div ? " ÷ " : " × ") + nf(p) + " = " + clean(ans) + ".", "",
    { notes: notes, steps: [nf(p) + " has " + z + " zero" + (z > 1 ? "s" : "") + ", so the digits move " + z + " place" + (z > 1 ? "s" : "") + ".", (div ? "Dividing: digits move right, the number gets smaller." : "Multiplying: digits move left, the number gets bigger."), "Answer: " + clean(ans) + "."], tip: "The digits move, not the decimal point: × moves them left, ÷ moves them right." });
};

/* --- Maths: formal multiplication --- */
M.multiply = function (L) {
  var a, b;
  if (L === 3) { a = rnd(23, 99); b = rnd(12, 39); } else if (L === 2) { a = rnd(1000, 4999); b = rnd(3, 9); } else { a = rnd(112, 999); b = rnd(2, 6); }
  var ans = a * b, notes = {};
  var noCarry = String(a).split("").map(function (d) { return (+d * b) % 10; }).join("");
  notes[noCarry] = "Looks like the carried digits were missed. Write the carry under the next column and add it on.";
  if (L === 3) { var t = a * (b % 10); notes[t] = "That's only " + a + " × " + (b % 10) + ". Long multiplication also needs " + a + " × " + (b - b % 10) + ", then add the two rows."; }
  return q("Multiplication", a + " × " + b + " = ?", ans, [noCarry, L === 3 ? a * (b % 10) : ans + 10 * b, ans - b, ans + a].filter(function (x) { return String(x) !== String(ans); }),
    a + " × " + b + " = " + nf(ans) + ".", "",
    { notes: notes, steps: L === 3 ? [a + " × " + (b % 10) + " = " + a * (b % 10) + ".", a + " × " + (b - b % 10) + " = " + a * (b - b % 10) + ".", "Add the rows: " + a * (b % 10) + " + " + a * (b - b % 10) + " = " + ans + "."]
      : ["Multiply each digit by " + b + ", starting with the ones.", "Carry any tens into the next column.", "Answer: " + nf(ans) + "."], tip: "Estimate first: round, multiply, and check your answer is close." });
};

/* --- Maths: short division with remainders --- */
M.shortDiv = function (L) {
  var d = rnd(3, 9), qn = L === 1 ? rnd(12, 99) : rnd(120, 999), r = L === 1 ? 0 : rnd(1, d - 1), n = d * qn + r;
  var ans = r ? qn + " r" + r : String(qn), notes = {};
  notes[(qn + 1) + (r ? " r" + r : "")] = "One too many. Check each step of the bus stop.";
  notes[r ? qn + " r" + (r + d > 9 ? r : r + 1) : String(qn - 1)] = "Close. Recheck the last division.";
  notes[r ? String(qn) : qn + " r1"] = r ? "Don't forget the remainder: " + d + " × " + qn + " = " + d * qn + ", and " + n + " − " + d * qn + " = " + r + "." : "It divides exactly: no remainder.";
  return q("Short division", nf(n) + " ÷ " + d + " = ?", ans, Object.keys(notes),
    nf(n) + " ÷ " + d + " = " + ans + (r ? " (because " + d + " × " + qn + " = " + d * qn + ", with " + r + " left over)" : "") + ".", "",
    { notes: notes, steps: ["Set it out as a bus stop: " + d + " outside, " + n + " inside.", "Divide each digit from the left, carrying remainders to the next digit.", "Answer: " + ans + "."], tip: "Check with the inverse: answer × divisor + remainder = the starting number." });
};

/* --- Maths: fractions, decimals and percentages --- */
M.fdp = function (L) {
  var forms = [[1, 2, "0.5", "50%"], [1, 4, "0.25", "25%"], [3, 4, "0.75", "75%"], [1, 10, "0.1", "10%"], [3, 10, "0.3", "30%"], [7, 10, "0.7", "70%"], [1, 5, "0.2", "20%"], [2, 5, "0.4", "40%"], [3, 5, "0.6", "60%"], [9, 10, "0.9", "90%"]];
  if (L >= 2) forms = forms.concat([[23, 100, "0.23", "23%"], [71, 100, "0.71", "71%"], [9, 100, "0.09", "9%"], [45, 100, "0.45", "45%"]]);
  var f = pick(forms), mode = pick(["f2d", "d2p", "p2f", "f2p"]), fs = f[0] + "/" + f[1];
  var pct = f[3], dec = f[2], pnum = parseInt(pct, 10);
  if (mode === "f2d") return q("Fractions, decimals & %", "Write " + fs + " as a decimal.", dec, ["0." + f[0] + f[1], String(f[0] + f[1] / 10), String(pnum), String(round2(+dec / 10))].filter(function (x) { return x !== dec; }),
    fs + " = " + pnum + "/100 = " + dec + ".", "", { steps: ["Make the denominator 100: " + fs + " = " + pnum + "/100.", pnum + " hundredths = " + dec + "."], tip: "Tenths, hundredths, then the decimal: 3/10 = 0.3, 23/100 = 0.23." });
  if (mode === "d2p") return q("Fractions, decimals & %", "Write " + dec + " as a percentage.", pct, [dec + "%", (pnum / 10) + "%", (pnum * 10) + "%"],
    dec + " = " + pnum + " hundredths = " + pct + ".", "", { notes: { [dec + "%"]: "Per cent means 'out of 100', so multiply the decimal by 100." }, steps: ["Multiply the decimal by 100.", dec + " × 100 = " + pnum + ", so " + pct + "."], tip: "Per cent = out of 100. Decimal → % : × 100." });
  if (mode === "f2p") return q("Fractions, decimals & %", "What is " + fs + " as a percentage?", pct, [(f[0] * 10) + "%", f[0] + "%", (100 - pnum) + "%"].filter(function (x) { return x !== pct; }),
    fs + " = " + pnum + "/100 = " + pct + ".", "", { steps: ["Make an equivalent fraction out of 100.", fs + " = " + pnum + "/100.", pnum + "/100 = " + pct + "."], tip: "Percentages are fractions out of 100." });
  var gf = gcd(pnum, 100), simp = (pnum / gf) + "/" + (100 / gf);
  return q("Fractions, decimals & %", "Write " + pct + " as a fraction in its simplest form.", simp, [pnum + "/10", "1/" + pnum, (100 - pnum) + "/100", pnum + "/1000"].filter(function (x) { return x !== simp; }),
    pct + " = " + pnum + "/100" + (gf > 1 ? " = " + simp + " (divide top and bottom by " + gf + ")" : "") + ".", "", { steps: ["Write it out of 100: " + pnum + "/100.", gf > 1 ? "Divide top and bottom by " + gf + ": " + simp + "." : "It can't be simplified: " + simp + "."], tip: "% → fraction: put it over 100, then simplify." });
};

/* --- Maths: converting units of time --- */
M.timeConv = function (L) {
  var opts = [
    function () { var h = rnd(2, L === 1 ? 5 : 9); return ["How many minutes are in " + h + " hours?", h * 60, [h * 100, h * 10, h * 24], "1 hour = 60 minutes, so " + h + " × 60 = " + h * 60 + " minutes.", { [h * 100]: "There are 60 minutes in an hour, not 100." }]; },
    function () { var m = pick([90, 120, 150, 180, 240, 75, 135]); var h = Math.floor(m / 60), r = m % 60; var a = h + " h " + r + " min"; return ["Write " + m + " minutes in hours and minutes.", a, [Math.floor(m / 100) + " h " + (m % 100) + " min", (h + 1) + " h " + r + " min", h + " h " + (r + 10) + " min"], m + " ÷ 60 = " + h + " remainder " + r + ", so " + a + ".", {}]; },
    function () { var d = rnd(2, 6); return ["How many hours are in " + d + " days?", d * 24, [d * 12, d * 60, d * 7], "1 day = 24 hours, so " + d + " × 24 = " + d * 24 + ".", { [d * 12]: "A day is 24 hours, not 12." }]; },
    function () { var w = rnd(2, 8); return ["How many days are in " + w + " weeks?", w * 7, [w * 5, w * 10, w * 30], "1 week = 7 days, so " + w + " × 7 = " + w * 7 + ".", {}]; },
    function () { var s = pick([120, 180, 240, 300, 600]); return ["How many minutes is " + s + " seconds?", s / 60, [s / 100, s / 10, s / 30], "60 seconds = 1 minute, so " + s + " ÷ 60 = " + s / 60 + ".", {}]; },
    function () { var y = rnd(2, 6); return ["How many months are in " + y + " years?", y * 12, [y * 10, y * 52, y * 4], "1 year = 12 months, so " + y + " × 12 = " + y * 12 + ".", {}]; },
    function () { var m = pick([30, 45, 15]); return ["What fraction of an hour is " + m + " minutes?", { 30: "1/2", 45: "3/4", 15: "1/4" }[m], ["1/3", "1/2", "3/4", "1/4", "2/3"], m + " out of 60 minutes = " + { 30: "1/2", 45: "3/4", 15: "1/4" }[m] + " of an hour.", {}]; }
  ];
  var s = pick(opts)();
  return q("Converting time", s[0], s[1], s[2], s[3], "", { notes: s[4], steps: [s[3]], tip: "60 seconds = 1 min · 60 min = 1 hour · 24 hours = 1 day · 7 days = 1 week · 12 months = 1 year." });
};

/* --- Maths: 12- and 24-hour times and durations (Week 9: plan a day out) --- */
function hm24(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mi = m % 60; return (h < 10 ? "0" : "") + h + ":" + (mi < 10 ? "0" : "") + mi; }
function hm12(m) { m = ((m % 1440) + 1440) % 1440; var h = Math.floor(m / 60), mi = m % 60, ap = h < 12 ? "am" : "pm", h12 = h % 12 === 0 ? 12 : h % 12; return h12 + ":" + (mi < 10 ? "0" : "") + mi + " " + ap; }
function durTxt(d) { var h = Math.floor(d / 60), m = d % 60; return (h ? h + " h" : "") + (h && m ? " " : "") + (m ? m + " min" : "") || "0 min"; }
M.timeTable = function (L) {
  var places = ["the Grand Mosque", "the Louvre", "Yas Island", "the beach", "the aquarium", "the Corniche", "the souk", "the museum"];
  var kind = pick(L === 1 ? ["to24", "to12", "dur"] : L === 2 ? ["to24", "to12", "dur", "dur", "finish"] : ["dur", "dur", "finish", "total"]);
  if (kind === "to24" || kind === "to12") {
    var t = rnd(13, 22) * 60 + pick([0, 15, 30, 45, 5, 50]), ans = kind === "to24" ? hm24(t) : hm12(t), from = kind === "to24" ? hm12(t) : hm24(t);
    var wr = kind === "to24" ? [hm24(t - 720).replace(/^0/, ""), hm24(t + 120), hm24(t - 60)] : [hm12(t).replace("pm", "am"), hm12(t + 60), hm24(t) + " pm"];
    var nt = {}; nt[wr[0]] = kind === "to24" ? "Afternoon times are 12 more in 24-hour time: add 12 to the hour." : "Any hour after 12 in 24-hour time is in the afternoon or evening, so it is pm, not am.";
    return q("12- and 24-hour time", "Write " + from + " in " + (kind === "to24" ? "24-hour" : "12-hour") + " time.", ans, wr, from + " = " + ans + ". " + (kind === "to24" ? "For pm times, add 12 to the hour." : "For hours after 12, take away 12 and add pm."), "",
      { notes: nt, steps: [kind === "to24" ? "It's pm, so add 12 to the hour." : "The hour is bigger than 12, so take away 12.", "Keep the minutes the same.", "Answer: " + ans + "."], tip: "24-hour time: 1 pm = 13:00, 6 pm = 18:00. Always 4 digits, e.g. 09:05." });
  }
  var a = rnd(8, 15) * 60 + pick([0, 10, 15, 20, 30, 40, 45]), d = pick(L === 1 ? [30, 45, 60, 90] : [35, 50, 75, 85, 95, 110, 125, 140, 155]), b = a + d, pl = pick(places);
  if (kind === "dur") {
    var nt2 = {}; nt2[durTxt(d + 40)] = "Times don't work like normal numbers: there are 60 minutes in an hour, not 100. Count on to the next o'clock first.";
    return q("Durations", "You arrive at " + pl + " at " + hm24(a) + " and leave at " + hm24(b) + ". How long were you there?", durTxt(d), [durTxt(d + 40), durTxt(d + 10), durTxt(Math.max(5, d - 15))].filter(function (x) { return x !== durTxt(d); }),
      "Count on from " + hm24(a) + " to " + hm24(b) + ": that's " + durTxt(d) + ".", "",
      { notes: nt2, steps: (a % 60 && Math.ceil(a / 60) * 60 < b ? ["Count on to the next o'clock: " + hm24(a) + " → " + hm24(Math.ceil(a / 60) * 60) + " is " + (Math.ceil(a / 60) * 60 - a) + " min.", "Then count on to " + hm24(b) + "."] : ["Count on from " + hm24(a) + " to " + hm24(b) + " in hours, then minutes."]).concat(["Add the pieces: " + durTxt(d) + "."]), tip: "Use a number line: jump to the next hour, then the hours, then the minutes." });
  }
  if (kind === "finish") {
    var nt3 = {}; nt3[hm24(a + Math.floor(d / 60) * 100 + d % 60)] = "Don't add minutes like hundreds: 60 minutes makes an hour.";
    return q("Durations", "You leave home at " + hm12(a) + ". The journey to " + pl + " takes " + durTxt(d) + ". What time do you arrive (24-hour)?", hm24(b), [hm24(b + 60), hm24(b - 10), hm24(b + 40)],
      hm12(a) + " is " + hm24(a) + ". Add " + durTxt(d) + ": " + hm24(b) + ".", "", { notes: nt3, steps: ["Change to 24-hour: " + hm24(a) + ".", "Add the hours, then the minutes.", "If the minutes go past 60, carry 1 hour: " + hm24(b) + "."], tip: "60 minutes = 1 hour. 75 minutes = 1 h 15 min." });
  }
  var d2 = pick([40, 55, 70, 90]), d3 = pick([25, 35, 45]), tot = d + d2 + d3;
  return q("Durations", "A day out: " + durTxt(d) + " at the aquarium, " + durTxt(d2) + " at the park and " + durTxt(d3) + " travelling. What is the total time?", durTxt(tot),
    [durTxt(tot + 40), durTxt(tot - 15), durTxt(tot + 20)], d + " + " + d2 + " + " + d3 + " = " + tot + " minutes = " + durTxt(tot) + ".", "",
    { steps: ["Change everything to minutes.", d + " + " + d2 + " + " + d3 + " = " + tot + " minutes.", "Every 60 minutes is an hour: " + durTxt(tot) + "."], tip: "Add in minutes, then change back to hours and minutes." });
};

/* --- Maths: converting metric units --- */
M.unitConv = function (L) {
  var pairs = [["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["kg", "g", 1000], ["l", "ml", 1000]];
  var p = pick(pairs), big = Math.random() < 0.5, v;
  if (big) { v = L === 1 ? rnd(2, 9) : pick([rnd(2, 9) + 0.5, rnd(12, 40) / 10, rnd(2, 9)]); }
  else { v = L === 1 ? p[2] * rnd(2, 9) : pick([p[2] * rnd(2, 9) + p[2] / 2, p[2] * rnd(2, 9)]); }
  var ans = big ? v * p[2] : v / p[2], from = big ? p[0] : p[1], to = big ? p[1] : p[0];
  var cl = function (x) { return String(Math.round(x * 1000) / 1000); };
  var w = [big ? v * p[2] / 10 : v / p[2] * 10, big ? v * p[2] * 10 : v / p[2] / 10, big ? v / p[2] : v * p[2]].map(cl);
  var notes = {}; notes[w[2]] = big ? "Going from a big unit (" + from + ") to a small unit (" + to + ") means MORE of them: multiply." : "Going from a small unit to a big unit means FEWER of them: divide.";
  return q("Converting measures", "Convert " + cl(v) + " " + from + " into " + to + ".", cl(ans) + " " + to, w.map(function (x) { return x + " " + to; }),
    "1 " + p[0] + " = " + p[2] + " " + p[1] + ", so " + cl(v) + " " + from + " = " + cl(ans) + " " + to + ".", "",
    { notes: Object.keys(notes).reduce(function (o, k) { o[k + " " + to] = notes[k]; return o; }, {}), steps: ["1 " + p[0] + " = " + p[2] + " " + p[1] + ".", big ? "Big → small unit: × " + p[2] + "." : "Small → big unit: ÷ " + p[2] + ".", cl(v) + (big ? " × " : " ÷ ") + p[2] + " = " + cl(ans) + "."], tip: "km→m ×1000 · m→cm ×100 · cm→mm ×10 · kg→g ×1000 · l→ml ×1000. Going back? Divide." });
};

/* --- Maths: negative numbers in context --- */
M.negatives = function (L) {
  var start = rnd(-8, 6), ch = rnd(3, L === 1 ? 8 : 15), up = Math.random() < 0.5, end = up ? start + ch : start - ch;
  var notes = {}; notes[up ? start - ch : start + ch] = up ? "The temperature ROSE, so count up." : "The temperature FELL, so count down.";
  notes[-end] = "Right size, wrong side of zero. Count on a number line through 0.";
  return q("Negative numbers", "The temperature is " + start + "°C. It " + (up ? "rises" : "falls") + " by " + ch + "°C. What is it now?", end + "°C", [(up ? start - ch : start + ch) + "°C", (-end) + "°C", (end + 1) + "°C"].filter(function (x) { return x !== end + "°C"; }),
    start + (up ? " + " : " − ") + ch + " = " + end + "°C.", "",
    { notes: Object.keys(notes).reduce(function (o, k) { o[k + "°C"] = notes[k]; return o; }, {}), steps: ["Start at " + start + " on a number line.", (up ? "Count up " : "Count down ") + ch + ", passing through 0 if you need to.", "You land on " + end + "."], tip: "Draw a number line. Up = add, down = subtract. Zero is just another step." });
};

/* --- Maths: equivalent fractions, mixed numbers --- */
M.fractions = function (L) {
  if (L === 1 || Math.random() < 0.5) {
    var n = rnd(1, 4), d = rnd(n + 1, 8), k = rnd(2, 5);
    var notes = {}; notes[(n + k) + "/" + (d + k)] = "You added " + k + " to top and bottom. Equivalent fractions MULTIPLY both by the same number.";
    return q("Fractions", n + "/" + d + " = ?/" + (d * k), n * k + "/" + d * k, [(n + k) + "/" + (d * k), n + "/" + (d * k), (n * k + 1) + "/" + (d * k)], "The bottom was multiplied by " + k + ", so multiply the top by " + k + ": " + n * k + "/" + d * k + ".", "",
      { notes: notes, steps: [d + " × " + k + " = " + d * k + ".", "Do the same to the top: " + n + " × " + k + " = " + n * k + "."], tip: "Whatever you do to the bottom, do to the top." });
  }
  var den = rnd(3, 8), whole = rnd(1, 3), num = rnd(1, den - 1), imp = whole * den + num;
  if (Math.random() < 0.5) return q("Fractions", "Write " + imp + "/" + den + " as a mixed number.", whole + " " + num + "/" + den, [(whole + 1) + " " + num + "/" + den, whole + " " + (num + 1) + "/" + den, num + " " + whole + "/" + den], imp + " ÷ " + den + " = " + whole + " remainder " + num + ", so " + whole + " " + num + "/" + den + ".", "",
    { steps: ["How many whole " + den + "s fit into " + imp + "? " + whole + ".", "What's left over? " + imp + " − " + whole * den + " = " + num + ".", "So " + whole + " " + num + "/" + den + "."], tip: "Improper → mixed: divide; the remainder stays over the same denominator." });
  return q("Fractions", "Write " + whole + " " + num + "/" + den + " as an improper fraction.", imp + "/" + den, [(whole + num) + "/" + den, (whole * num + den) + "/" + den, (imp + 1) + "/" + den], whole + " × " + den + " = " + whole * den + ", plus " + num + " = " + imp + ", so " + imp + "/" + den + ".", "",
    { steps: ["Multiply the whole number by the denominator: " + whole + " × " + den + " = " + whole * den + ".", "Add the numerator: " + whole * den + " + " + num + " = " + imp + ".", "Keep the denominator: " + imp + "/" + den + "."], tip: "Mixed → improper: whole × bottom + top, over the same bottom." });
};

/* --- Maths: angles --- */
M.angles = function (L) {
  if (L === 1 || Math.random() < 0.4) {
    var a = pick([rnd(10, 85), 90, rnd(95, 175), rnd(185, 350)]), t = a < 90 ? "acute" : a === 90 ? "right angle" : a < 180 ? "obtuse" : "reflex";
    return q("Angles", "What type of angle is " + a + "°?", t, ["acute", "obtuse", "reflex", "right angle"].filter(function (x) { return x !== t; }),
      a + "° is " + t + ": acute < 90°, right = 90°, obtuse 90°–180°, reflex > 180°.", "", { steps: ["Compare with 90° and 180°.", a + "° → " + t + "."], tip: "Acute is a-CUTE little angle (< 90°). Obtuse is wide (90°–180°). Reflex is over 180°." });
  }
  var line = L === 2 || Math.random() < 0.5, tot = line ? 180 : 360, k = rnd(30, line ? 150 : 300), ans = tot - k;
  var notes = {}; notes[(line ? 360 : 180) - k] = line ? "Angles on a straight line make 180°, not 360°." : "Angles around a point make 360°, not 180°.";
  return q("Angles", "Two angles " + (line ? "sit on a straight line" : "go all the way round a point") + ". One is " + k + "°. What is the other?", ans + "°", [((line ? 360 : 180) - k) + "°", (ans + 10) + "°", (90 - (k % 90 || 1)) + "°"].filter(function (x) { return x !== ans + "°"; }),
    "Angles " + (line ? "on a straight line" : "around a point") + " add up to " + tot + "°: " + tot + " − " + k + " = " + ans + "°.", "",
    { notes: Object.keys(notes).reduce(function (o, kk) { o[kk + "°"] = notes[kk]; return o; }, {}), steps: [(line ? "Straight line = 180°." : "Full turn = 360°."), tot + " − " + k + " = " + ans + "°."], tip: "Straight line 180°, full turn 360°, right angle 90°." });
};

/* --- Maths: perimeter and area --- */
M.perimArea = function (L) {
  var w = rnd(3, L === 1 ? 9 : 15), h = rnd(2, L === 1 ? 8 : 12), area = Math.random() < 0.5, unit = pick(["cm", "m"]);
  if (L === 3 && Math.random() < 0.5) {
    var P = 2 * (w + h);
    return q("Perimeter & area", "A rectangle has a perimeter of " + P + " " + unit + ". One side is " + w + " " + unit + ". How long is the other side?", h + " " + unit, [(P - w) + " " + unit, (P / 2) + " " + unit, (P - 2 * w) + " " + unit],
      "Two sides of " + w + " use up " + 2 * w + ". That leaves " + (P - 2 * w) + " for the other two sides, so each is " + h + " " + unit + ".", "", { steps: [w + " + " + w + " = " + 2 * w + ".", P + " − " + 2 * w + " = " + (P - 2 * w) + ".", (P - 2 * w) + " ÷ 2 = " + h + "."], tip: "Perimeter of a rectangle = 2 × (length + width)." });
  }
  var ans = area ? w * h : 2 * (w + h), u = area ? unit + "²" : unit, notes = {};
  notes[(area ? 2 * (w + h) : w * h) + " " + (area ? unit : unit + "²")] = area ? "That's the perimeter (distance round). Area is length × width." : "That's the area. Perimeter is the distance all the way round.";
  return q("Perimeter & area", "A rectangle is " + w + " " + unit + " by " + h + " " + unit + ". What is its " + (area ? "area" : "perimeter") + "?", ans + " " + u,
    [(area ? 2 * (w + h) + " " + unit : w * h + " " + unit + "²"), (w + h) + " " + u, (ans + 2) + " " + u],
    area ? w + " × " + h + " = " + ans + " " + unit + "²." : w + " + " + h + " + " + w + " + " + h + " = " + ans + " " + unit + ".", "",
    { notes: notes, steps: [area ? "Area = length × width." : "Perimeter = add all four sides.", area ? w + " × " + h + " = " + ans + "." : "2 × (" + w + " + " + h + ") = " + ans + "."], tip: "Perimeter: walk round the edge (add). Area: cover the inside (multiply), in square units." });
};

/* --- English: figurative language --- */
var FIGURATIVE = [
  ["“The waves were as tall as houses.” This is a…", "simile", ["metaphor", "personification", "alliteration"], "It compares two things using 'as', so it's a simile.", { metaphor: "A metaphor says something IS something else, without 'like' or 'as'." }],
  ["“The storm was a roaring lion.” This is a…", "metaphor", ["simile", "onomatopoeia", "alliteration"], "It says the storm IS a lion (no 'like' or 'as'), so it's a metaphor.", { simile: "A simile uses 'like' or 'as'. This one doesn't." }],
  ["“The wind howled angrily at the boat.” This is…", "personification", ["simile", "metaphor", "onomatopoeia"], "The wind is given a human feeling (anger), so it's personification.", {}],
  ["“Crash! Bang! The thunder boomed.” Crash and bang are examples of…", "onomatopoeia", ["alliteration", "simile", "personification"], "They sound like the noises they describe: onomatopoeia.", {}],
  ["“Slippery, slimy sea snakes slid silently.” This uses…", "alliteration", ["onomatopoeia", "a metaphor", "a simile"], "Lots of words start with the same sound (s): alliteration.", {}],
  ["Which sentence is a simile?", "The sea sparkled like diamonds.", ["The sea was a sheet of glass.", "The sea whispered secrets.", "The silver sea shimmered."], "It uses 'like' to compare the sea to diamonds.", {}],
  ["Which sentence uses personification?", "The old ship groaned in pain.", ["The ship was as old as time.", "The ship was a wooden giant.", "Splash! The ship hit the water."], "A ship can't feel pain: it's been given a human quality.", {}],
  ["Which sentence is a metaphor?", "The island was a green jewel in the ocean.", ["The island looked like a jewel.", "The island smiled at the sailors.", "Big, bright, beautiful island."], "It says the island IS a jewel, without 'like' or 'as'.", {}],
  ["Why might a writer use a simile in a storm story?", "to help the reader picture the storm", ["to make the story shorter", "to tell the reader the time", "to list the characters"], "Comparisons help readers imagine how big, loud or scary something is.", {}],
  ["“The lightning danced across the sky.” Which word shows personification?", "danced", ["lightning", "across", "sky"], "Dancing is something people do. Giving it to lightning is personification.", {}],
  ["“Her voice was music to his ears.” This is a…", "metaphor", ["simile", "onomatopoeia", "personification"], "It says her voice IS music, with no 'like' or 'as'.", {}],
  ["Which word is onomatopoeia?", "sizzle", ["sea", "storm", "slowly"], "‘Sizzle’ sounds like the noise it describes.", {}]
];
M.figurative = function () { return bq("Figurative language", FIGURATIVE, "Simile: like/as. Metaphor: IS something else. Personification: human actions or feelings for a thing."); };

/* --- English: Year 5 grammar and punctuation --- */
var GRAMMAR5 = [
  ["Which noun is formed from the verb 'decide'?", "decision", ["decided", "decisive", "deciding"], "A noun names a thing: 'decide' (verb) → 'decision' (noun). The suffix -sion turns it into a noun.", {"decisive": "That's an adjective (describes a noun)."}],
  ["Which prefix can go in front of 'build', 'write' and 'play'?", "re", ["un", "dis", "mis"], "Re- means 'again': rebuild, rewrite, replay.", {"un": "Unbuild and unwrite aren't words."}],
  ["Which word is the adverb? 'Tom quietly closed the door.'", "quietly", ["Tom", "closed", "door"], "An adverb tells you HOW, WHEN or WHERE something happens. 'Quietly' tells you how Tom closed it.", {"closed": "That's the verb. The adverb describes the verb."}],
  ["Which part is the subordinate clause? 'Because it was raining, we stayed inside.'", "Because it was raining", ["we stayed inside", "it was", "stayed inside"], "A subordinate clause doesn't make sense on its own. It often starts with because, when, if or although.", {"we stayed inside": "That's the main clause: it makes sense on its own."}],
  ["Which sentence uses commas in a list correctly?", "I packed a towel, sun cream and a hat.", ["I packed a towel sun cream, and a hat.", "I packed, a towel sun cream and a hat.", "I packed a towel, sun cream, and, a hat."], "Put a comma between list items, but usually not before the final 'and'.", {}],
  ["Which word is a relative pronoun?", "whose", ["they", "because", "then"], "Relative pronouns start relative clauses: who, which, that, whose, where, when.", {"they": "That's a personal pronoun."}],
  ["Which word is a pronoun? 'Sara lost her bag, so she looked everywhere.'", "she", ["lost", "bag", "everywhere"], "A pronoun replaces a noun: 'she' stands for Sara.", {}],
  ["Which sentence has a modal verb?", "We should leave early tomorrow.", ["We left early yesterday.", "We are leaving early.", "We leave early on Mondays."], "Modal verbs (should, could, might, will, must, shall) show how likely or necessary something is.", {}],
  ["Which sentence uses brackets for parenthesis correctly?", "Kensuke (who lived alone) watched the boy.", ["Kensuke (who lived alone watched the boy).", "(Kensuke) who lived alone watched the boy.", "Kensuke who (lived alone) watched the boy."], "Parenthesis adds extra information. If you take the brackets out, the sentence still makes sense.", {}],
  ["In “Michael, who was tired, fell asleep”, the part between the commas is a…", "relative clause", ["fronted adverbial", "main clause", "conjunction"], "It begins with 'who' and adds information about Michael: a relative clause.", {}],
  ["Which word starts a relative clause?", "which", ["because", "and", "but"], "Relative clauses start with who, which, where, when, whose or that.", {}],
  ["Which word is a modal verb?", "might", ["running", "quickly", "beautiful"], "Modal verbs show how likely something is: might, could, should, will, must.", {}],
  ["Which modal verb shows something is most certain?", "will", ["might", "could", "may"], "'Will' is definite. 'Might', 'could' and 'may' are only possible.", {}],
  ["“After the storm, the boat drifted.” What is “After the storm,”?", "a fronted adverbial", ["a relative clause", "a noun phrase", "a modal verb"], "It's an adverbial (when) moved to the front, followed by a comma.", {}],
  ["Which is an expanded noun phrase?", "the tiny, frightened puppy with muddy paws", ["the puppy ran", "quickly and quietly", "because it rained"], "It's a noun (puppy) with extra detail before and after it.", {}],
  ["Which sentence uses dashes for parenthesis?", "The island – hot and quiet – was perfect.", ["The island – was hot and quiet.", "The – island was hot and quiet.", "The island was hot – and – quiet."], "A pair of dashes goes around the extra information.", {}],
  ["Which sentence is in the passive voice?", "The window was broken by the ball.", ["The ball broke the window.", "Sam kicked the ball.", "The ball is round."], "In the passive, the thing that had the action done to it comes first.", {}],
  ["Which sentence uses the present perfect form?", "She has finished her homework.", ["She finishes her homework.", "She finished her homework.", "She will finish her homework."], "Present perfect = has/have + past participle (has finished).", {}],
  ["Which sentence uses a colon correctly?", "Pack three things: water, a hat and a map.", ["Pack: three things water, a hat and a map.", "Pack three: things water, a hat and a map.", "Pack three things water: a hat and a map."], "A colon can introduce a list after a complete sentence.", {}],
  ["Which is a fronted adverbial of time?", "Early the next morning,", ["Kensuke's old cave", "because he was lost", "the shining sea"], "It tells you WHEN and comes at the front of the sentence.", {}]
];
M.grammar5 = function () { return bq("Grammar", GRAMMAR5, "Parenthesis = extra information in brackets, dashes or commas. Take it out and the sentence still works."); };

/* --- Science: Earth, Sun and Moon --- */
var EARTHMOON = [
  ["Why do we have day and night?", "The Earth spins on its axis.", ["The Sun moves around the Earth.", "The Moon blocks the Sun.", "The Earth moves closer to the Sun."], "The Earth rotates once every 24 hours. The side facing the Sun has day.", { "The Sun moves around the Earth.": "It looks like the Sun moves, but it's the Earth that spins." }],
  ["How long does the Earth take to spin round once?", "about 24 hours", ["about 365 days", "about 28 days", "about 12 hours"], "One full spin (rotation) takes about 24 hours: one day.", {}],
  ["How long does the Earth take to orbit the Sun?", "about 365 days", ["about 24 hours", "about 28 days", "about 30 days"], "One orbit of the Sun takes about 365¼ days: one year.", {}],
  ["How long does the Moon take to orbit the Earth?", "about 27 days", ["about 365 days", "about 24 hours", "about 7 days"], "The Moon orbits the Earth about every 27 days (and goes through its phases about every 29½ days).", {}],
  ["What shape are the Sun, Earth and Moon?", "roughly spheres", ["flat discs", "cubes", "flat circles"], "They are all approximately spherical, like balls.", {}],
  ["The Sun seems to rise in the…", "east", ["west", "north", "south"], "As the Earth spins, the Sun appears to rise in the east and set in the west.", {}],
  ["The Sun seems to set in the…", "west", ["east", "north", "south"], "The Sun rises in the east and sets in the west.", {}],
  ["Why does the Sun seem to move across the sky?", "because the Earth is rotating", ["because the Sun orbits the Earth", "because clouds push it", "because the Moon pulls it"], "We're spinning with the Earth, so the Sun appears to travel across the sky.", {}],
  ["What does the Moon orbit?", "the Earth", ["the Sun only", "Mars", "nothing"], "The Moon is the Earth's natural satellite: it orbits the Earth.", {}],
  ["Which of these is a star?", "the Sun", ["the Moon", "the Earth", "Jupiter"], "The Sun is a star. Planets and moons don't make their own light.", {}],
  ["Why can we see the Moon at night?", "it reflects light from the Sun", ["it makes its own light", "it is on fire", "it reflects light from Earth's cities"], "The Moon doesn't make light: it reflects the Sun's light.", {}],
  ["Which planet is closest to the Sun?", "Mercury", ["Venus", "Earth", "Mars"], "Order from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", {}]
];
M.earthMoon = function () { return bq("Earth, Sun & Moon", EARTHMOON, "Earth spins (24 hours = a day) and orbits the Sun (365 days = a year). The Moon orbits Earth (about 27 days)."); };

/* --- Science: reversible and irreversible changes --- */
var CHANGES = [
  ["Is melting chocolate reversible or irreversible?", "reversible", ["irreversible"], "Melted chocolate can set again when it cools.", {}],
  ["Is burning wood reversible or irreversible?", "irreversible", ["reversible"], "Burning makes new materials (ash, smoke, gases). You can't get the wood back.", {}],
  ["Is dissolving salt in water reversible or irreversible?", "reversible", ["irreversible"], "Evaporate the water and the salt is left behind.", {}],
  ["Is baking a cake reversible or irreversible?", "irreversible", ["reversible"], "Baking makes a new material. You can't un-bake a cake.", {}],
  ["Is freezing water reversible or irreversible?", "reversible", ["irreversible"], "Ice melts back into water.", {}],
  ["Is a nail rusting reversible or irreversible?", "irreversible", ["reversible"], "Rust is a new material made from iron, water and oxygen.", {}],
  ["Mixing vinegar and bicarbonate of soda makes bubbles of…", "carbon dioxide", ["oxygen", "water vapour", "hydrogen"], "The acid (vinegar) reacts with bicarbonate of soda to make carbon dioxide gas: a new material.", {}],
  ["Why is mixing vinegar and bicarbonate of soda irreversible?", "a new material (a gas) is made", ["it gets warm", "it changes colour", "it is a liquid"], "Making a new material is the sign of an irreversible change.", {}],
  ["Which is a sign that an irreversible change has happened?", "a new material has formed", ["the shape has changed", "it has melted", "it has been cut"], "Changes of shape or state can usually be reversed. New materials can't.", {}],
  ["Which of these changes is reversible?", "water evaporating", ["toast burning", "an egg frying", "paper burning"], "Water vapour can condense back into water.", {}],
  ["Which of these changes is irreversible?", "an egg cooking", ["ice melting", "sugar dissolving", "water freezing"], "Cooking changes the egg into a new material.", {}],
  ["Mixing sand and gravel is a…", "reversible change", ["irreversible change", "chemical reaction", "burning change"], "You can sieve them apart again.", {}]
];
M.changes = function () { return bq("Reversible & irreversible changes", CHANGES, "Can you get the original back? Reversible. Has a new material been made? Irreversible."); };

/* --- Science: forces (later this year) --- */
var FORCES5 = [
  ["Why does an apple fall to the ground?", "gravity pulls it towards the Earth", ["air pushes it down", "friction pulls it", "magnets in the soil"], "Gravity pulls unsupported objects towards the Earth.", {}],
  ["Which force slows down a parachute?", "air resistance", ["gravity", "magnetism", "upthrust from the ground"], "The large parachute pushes against lots of air, creating air resistance.", {}],
  ["Which force slows a boat moving through water?", "water resistance", ["air resistance", "gravity", "magnetism"], "Water pushes against things moving through it.", {}],
  ["Which force makes it hard to slide a box across carpet?", "friction", ["gravity", "air resistance", "upthrust"], "Friction acts between two surfaces moving against each other.", {}],
  ["Why do fish and boats have streamlined shapes?", "to reduce water resistance", ["to increase friction", "to sink faster", "to increase gravity"], "A smooth, pointed shape lets water flow past more easily.", {}],
  ["Which surface gives the most friction?", "a rubber mat", ["ice", "a polished floor", "glass"], "Rough, grippy surfaces create more friction.", {}],
  ["What does a lever help you do?", "lift a heavy load with a smaller force", ["make a load heavier", "remove gravity", "create electricity"], "A lever turns around a pivot, so a small push can move a big load.", {}],
  ["What is the point a lever turns around called?", "the pivot (fulcrum)", ["the load", "the effort", "the gear"], "The pivot or fulcrum is the turning point.", {}],
  ["A pulley helps you lift something by…", "changing the direction of the pull", ["making it lighter", "removing friction", "using magnets"], "With a pulley you can pull down to lift something up; more wheels mean less force is needed.", {}],
  ["Gears are used to…", "change the speed or force of turning", ["make things float", "stop gravity", "make light"], "Linked gears can make turning faster, slower or stronger.", {}],
  ["What is the unit of force?", "newton (N)", ["kilogram (kg)", "metre (m)", "litre (l)"], "Forces are measured in newtons, named after Isaac Newton.", {}]
];
M.forces = function () { return bq("Forces", FORCES5, "Gravity pulls down; air resistance, water resistance and friction slow things down."); };

/* --- Science: life cycles and growing up (later this year) --- */
var LIFE5 = [
  ["What is the correct order for a frog's life cycle?", "egg → tadpole → froglet → frog", ["tadpole → egg → frog → froglet", "egg → froglet → tadpole → frog", "frog → tadpole → egg → froglet"], "Frogs are amphibians: frogspawn hatches into tadpoles, which grow legs (froglets) and become frogs.", {}],
  ["What is the correct order for a butterfly's life cycle?", "egg → caterpillar → chrysalis → butterfly", ["egg → chrysalis → caterpillar → butterfly", "caterpillar → egg → butterfly → chrysalis", "egg → butterfly → caterpillar → chrysalis"], "Insects like butterflies go through complete metamorphosis.", {}],
  ["What is metamorphosis?", "a big change in body shape as an animal grows", ["laying eggs", "breathing underwater", "moving to a new home"], "Caterpillar to butterfly and tadpole to frog are metamorphosis.", {}],
  ["How do most mammals start life?", "born live and fed on milk", ["hatched from eggs in water", "as larvae", "as seeds"], "Most mammals give birth to live young and feed them milk.", {}],
  ["Which animal's life cycle includes a pupa?", "a butterfly", ["a dog", "a robin", "a human"], "The pupa (chrysalis) stage is part of an insect's complete metamorphosis.", {}],
  ["Birds begin life as…", "eggs with hard shells", ["tadpoles", "live babies fed on milk", "seeds"], "Birds lay hard-shelled eggs, usually in a nest.", {}],
  ["In plants, what does pollination do?", "moves pollen to the female part of a flower", ["makes the roots grow", "turns leaves green", "makes the plant taller"], "Pollen moves from the stamen to the stigma, often carried by insects or wind.", {}],
  ["Which part of a plant can grow into a new plant?", "a seed", ["a petal", "a thorn", "a leaf vein"], "After fertilisation, seeds form; each can grow into a new plant.", {}],
  ["What is the stage when a child's body changes into an adult's?", "puberty", ["infancy", "old age", "metamorphosis"], "Puberty is usually between about 9 and 16 years old.", {}],
  ["Put the human life stages in order.", "baby → child → adolescent → adult", ["child → baby → adult → adolescent", "baby → adolescent → child → adult", "adult → child → baby → adolescent"], "Humans grow from babies to children, adolescents (teenagers) and adults.", {}],
  ["Strawberry plants send out runners that grow new plants. This is…", "asexual reproduction", ["pollination", "metamorphosis", "germination"], "Only one parent plant is needed: asexual reproduction.", {}]
];
M.lifeCycles = function () { return bq("Life cycles", LIFE5, "Mammal: born live. Bird: hard-shelled egg. Amphibian: egg → tadpole → adult. Insect: egg → larva → pupa → adult."); };

/* ===================== Kristan · Year 8 ===================== */
function sgn(n) { return n < 0 ? "− " + (-n) : "+ " + n; }
function neg(v) { return String(v).replace(/^-/, "−"); }
function kb(topic, bank, tip) {
  var s = pick(bank), notes = Object.assign({}, s[4] || {});
  return q(topic, s[0], s[1], s[2], s[3], "", { notes: notes, tip: tip || null });
}

/* --- Maths: equations with unknowns on both sides, brackets and fractions --- */
K.eqBoth = function (L) {
  var x = rnd(-4, 9) || 2, t = L === 1 ? 1 : pick(L === 2 ? [1, 2] : [1, 2, 3]), prompt, steps, notes = {}, wrong;
  if (t === 1) {
    var a = rnd(3, 9), c = rnd(1, a - 1), b = rnd(-10, 12) || 4, d = (a - c) * x + b;
    if (d === 0) { b += 1; d += 1; }
    prompt = a + "x " + sgn(b) + " = " + c + "x " + sgn(d);
    steps = ["Take " + c + "x from both sides: " + (a - c) + "x " + sgn(b) + " = " + neg(d) + ".", (b >= 0 ? "Subtract " + b : "Add " + (-b)) + " on both sides: " + (a - c) + "x = " + neg(d - b) + ".", "Divide by " + (a - c) + ": x = " + neg(x) + "."];
    wrong = [round2((d - b) / (a + c)), round2((d + b) / (a - c)), -x, x + 1];
    notes[neg(round2((d - b) / (a + c)))] = "You ADDED the x terms. Take the smaller x term away from both sides: " + a + "x − " + c + "x = " + (a - c) + "x.";
    notes[neg(round2((d + b) / (a - c)))] = "Check the sign when you move " + neg(b) + " across: do the opposite operation to both sides.";
  } else if (t === 2) {
    var k = rnd(2, 5), p = rnd(-5, 6) || 1, r = k * (x + p);
    prompt = k + "(x " + sgn(p) + ") = " + neg(r);
    steps = ["Expand: " + k + "x " + sgn(k * p) + " = " + neg(r) + " (or divide both sides by " + k + " first).", "x " + sgn(p) + " = " + neg(r / k) + ".", "x = " + neg(x) + "."];
    wrong = [r - p, round2((r - p) / k), -x, x + 2];
    notes[neg(round2((r - p) / k))] = "Expand the bracket fully: " + k + " × " + neg(p) + " = " + neg(k * p) + ", not " + neg(p) + ".";
  } else {
    var dd = rnd(2, 5), m = rnd(1, 4), n = rnd(-6, 8), xx = dd * rnd(-2, 5), rhs = m * xx / dd + n;
    x = xx;
    prompt = (m === 1 ? "" : m) + "x/" + dd + " " + sgn(n) + " = " + neg(rhs);
    steps = [(n >= 0 ? "Subtract " + n : "Add " + (-n)) + ": " + (m === 1 ? "" : m) + "x/" + dd + " = " + neg(rhs - n) + ".", "Multiply both sides by " + dd + ": " + (m === 1 ? "" : m) + "x = " + neg((rhs - n) * dd) + ".", m === 1 ? "x = " + neg(x) + "." : "Divide by " + m + ": x = " + neg(x) + "."];
    wrong = [round2((rhs - n) / dd / m), round2((rhs + n) * dd / m), -x, x + dd];
    notes[neg(round2((rhs - n) / dd / m))] = "You divided by " + dd + ". The x is already divided by " + dd + ", so MULTIPLY both sides by " + dd + " to undo it.";
  }
  return q("Solving equations", "Solve " + prompt, neg(x), wrong.filter(function (w) { return w !== x; }).map(neg),
    "x = " + neg(x) + ". Check: substitute it back into both sides.", "", { notes: notes, steps: steps, tip: "Do the same to both sides. Get the x terms on one side first (take away the smaller one)." });
};

/* --- Maths: percentages with multipliers, reverse %, compound interest --- */
K.pctMult = function (L) {
  var t = L === 1 ? pick(["mult", "change"]) : L === 2 ? pick(["mult", "change", "reverse"]) : pick(["reverse", "compound", "depr"]);
  if (t === "mult") {
    var p = pick([5, 12, 15, 20, 25, 30, 35, 40, 3, 8]), up = Math.random() < 0.5, m = round2(up ? 1 + p / 100 : 1 - p / 100);
    var notes = {}; notes[String(round2(p / 100))] = "That multiplier finds " + p + "% OF the amount, not the amount after the change.";
    notes[String(round2(up ? 1 - p / 100 : 1 + p / 100))] = up ? "That's a decrease. An increase means 100% + " + p + "%." : "That's an increase. A decrease means 100% − " + p + "%.";
    return q("Percentages", "What single multiplier " + (up ? "increases" : "decreases") + " an amount by " + p + "%?", String(m), [String(round2(p / 100)), String(round2(up ? 1 - p / 100 : 1 + p / 100)), String(up ? 1 + p / 10 : round2(1 - p / 1000)), String(p)],
      (up ? "100% + " : "100% − ") + p + "% = " + Math.round(m * 100) + "% = " + m + ".", "", { notes: notes, steps: ["Start from 100%.", (up ? "Add " : "Subtract ") + p + "%: " + Math.round(m * 100) + "%.", "Divide by 100: " + m + "."], tip: "Increase by r% → × (1 + r/100). Decrease by r% → × (1 − r/100)." });
  }
  if (t === "change") {
    var amt = pick([40, 60, 80, 120, 150, 200, 250, 360, 480]), pc = pick([10, 15, 20, 25, 30, 35]), inc = Math.random() < 0.5, mm = inc ? 1 + pc / 100 : 1 - pc / 100, ans = round2(amt * mm);
    var notes2 = {}; notes2["£" + fmt(amt * pc / 100)] = "That's the " + (inc ? "increase" : "decrease") + " itself. Now " + (inc ? "add it to" : "take it from") + " the original.";
    notes2["£" + fmt(inc ? amt * (1 - pc / 100) : amt * (1 + pc / 100))] = inc ? "That's a decrease. The price went UP." : "That's an increase. The price went DOWN.";
    return q("Percentages", "A pair of boots costs £" + amt + ". The price " + (inc ? "rises" : "falls") + " by " + pc + "%. What is the new price?", "£" + fmt(ans), ["£" + fmt(amt * pc / 100), "£" + fmt(inc ? amt * (1 - pc / 100) : amt * (1 + pc / 100)), "£" + fmt(amt + (inc ? pc : -pc))],
      "£" + amt + " × " + round2(mm) + " = £" + fmt(ans) + ".", "", { notes: notes2, steps: ["Multiplier: " + (inc ? "1 + " : "1 − ") + pc / 100 + " = " + round2(mm) + ".", amt + " × " + round2(mm) + " = " + fmt(ans) + "."], tip: "One step: original × multiplier." });
  }
  if (t === "reverse") {
    var orig = pick([40, 50, 60, 80, 120, 160, 200, 240]), rp = pick([10, 20, 25, 40, 50]), up2 = Math.random() < 0.5, mul = up2 ? 1 + rp / 100 : 1 - rp / 100, now = round2(orig * mul);
    var wrongR = round2(up2 ? now * (1 - rp / 100) : now * (1 + rp / 100)), n3 = {}; n3["£" + fmt(wrongR)] = "Classic trap: the " + rp + "% was of the ORIGINAL price, not the new one. Divide by the multiplier instead.";
    return q("Reverse percentages", "After a " + rp + "% " + (up2 ? "increase" : "discount") + ", a FIFA game costs £" + fmt(now) + ". What was the original price?", "£" + fmt(orig), ["£" + fmt(wrongR), "£" + fmt(now * rp / 100), "£" + fmt(up2 ? now - rp : now + rp)],
      "£" + fmt(now) + " = " + Math.round(mul * 100) + "% of the original, so original = " + fmt(now) + " ÷ " + round2(mul) + " = £" + fmt(orig) + ".", "", { notes: n3, steps: ["The new price is " + Math.round(mul * 100) + "% of the original.", "Multiplier: " + round2(mul) + ".", "Original = " + fmt(now) + " ÷ " + round2(mul) + " = " + fmt(orig) + "."], tip: "Reverse %: divide by the multiplier. Never take the % off the new amount." });
  }
  var P = pick([200, 500, 1000, 1500, 2000]), r = pick([2, 3, 4, 5, 10]), n = rnd(2, 3), dep = t === "depr", f = dep ? 1 - r / 100 : 1 + r / 100, A = round2(P * Math.pow(f, n)), simple = round2(dep ? P - P * r / 100 * n : P + P * r / 100 * n);
  var n4 = {}; n4["£" + fmt(simple)] = "That's simple interest (the same amount each year). Compound means the % is worked out on the NEW amount each year: × " + round2(f) + " each year.";
  return q(dep ? "Depreciation" : "Compound interest", dep ? "A car worth £" + P + " loses " + r + "% of its value each year. What is it worth after " + n + " years?" : "£" + P + " is invested at " + r + "% compound interest per year. How much is there after " + n + " years?", "£" + fmt(A), ["£" + fmt(simple), "£" + fmt(P * f), "£" + fmt(P * Math.pow(f, n + 1))],
    fmt(P) + " × " + round2(f) + "^" + n + " = £" + fmt(A) + ".", "", { notes: n4, steps: ["Multiplier for one year: " + round2(f) + ".", "For " + n + " years: × " + round2(f) + "^" + n + ".", P + " × " + round2(f) + "^" + n + " = " + fmt(A) + "."], tip: "Compound: amount × multiplier^years." });
};

/* --- Maths: grouped frequency classes (Dr Frost 313: modal and median class, estimated range) --- */
K.groupedClass = function (L) {
  var w = pick([5, 10, 20]), start = pick([0, 10, 20, 40, 50]), n = L === 1 ? 4 : 5, rows = [];
  for (var i = 0; i < n; i++) rows.push({ lo: start + i * w, hi: start + (i + 1) * w, f: rnd(2, 30) });
  var maxF = Math.max.apply(null, rows.map(function (r) { return r.f; }));
  rows.forEach(function (r, i) { if (r.f === maxF && rows.findIndex(function (x) { return x.f === maxF; }) !== i) r.f = Math.max(1, r.f - 1); });
  var lbl = function (r) { return r.lo + " < x ≤ " + r.hi; }, table = rows.map(function (r) { return lbl(r) + ": " + r.f; }).join(" · ");
  var thing = pick(["Heights of sunflowers (cm)", "Times for a 100 m sprint (s)", "Minutes spent on homework", "Goals-per-season of youth players", "Lengths of fish caught (cm)"]);
  var kind = pick(L === 1 ? ["modal", "range", "modal"] : ["modal", "median", "median", "range"]);
  var others = function (r) { return rows.filter(function (x) { return x !== r; }).map(lbl); };
  if (kind === "modal") {
    var m = rows.filter(function (r) { return r.f === maxF; })[0], last = rows[rows.length - 1], nt = {};
    if (last !== m) nt[lbl(last)] = "That's the class with the biggest VALUES. The modal class is the one with the biggest FREQUENCY.";
    nt[String(m.f)] = "That's the frequency. The modal class is the group it belongs to.";
    var wr = others(m).slice(0, 3).concat(last === m ? [] : []);
    if (wr.indexOf(lbl(last)) < 0 && last !== m) wr[0] = lbl(last);
    return q("Grouped data", thing + " — " + table + ". What is the modal class?", lbl(m), wr.concat([String(m.f)]), "The modal class has the highest frequency (" + m.f + "): " + lbl(m) + ".", "",
      { notes: nt, steps: ["Look only at the frequency column.", "The biggest frequency is " + m.f + ".", "Its class is " + lbl(m) + "."], tip: "Modal class = biggest frequency, not biggest numbers." });
  }
  if (kind === "range") {
    var lo = rows[0].lo, hi = rows[rows.length - 1].hi, ans = hi - lo, nt2 = {};
    nt2[String(maxF - Math.min.apply(null, rows.map(function (r) { return r.f; })))] = "You used the frequencies. Range is about the data values: biggest possible minus smallest possible.";
    return q("Grouped data", thing + " — " + table + ". Estimate the range of the data.", String(ans),
      [String(maxF - Math.min.apply(null, rows.map(function (r) { return r.f; }))), String(ans - w), String(rows[rows.length - 1].lo - rows[0].hi)].filter(function (x) { return x !== String(ans) && +x > 0; }),
      "Largest possible value " + hi + " − smallest possible value " + lo + " = " + ans + ".", "", { notes: nt2, steps: ["Smallest possible value: the bottom of the first class, " + lo + ".", "Largest possible value: the top of the last class, " + hi + ".", hi + " − " + lo + " = " + ans + "."], tip: "Estimated range = top of the last class − bottom of the first class." });
  }
  var total = rows.reduce(function (a, r) { return a + r.f; }, 0), pos = (total + 1) / 2, run = 0, med = null;
  rows.forEach(function (r) { if (!med) { run += r.f; if (run >= pos) med = r; } });
  var nt3 = {}, mid = rows[Math.floor(rows.length / 2)];
  if (mid !== med) nt3[lbl(mid)] = "That's the middle CLASS in the table. The median is the middle VALUE: count up the frequencies to position " + pos + ".";
  var wr3 = others(med); if (mid !== med && wr3.indexOf(lbl(mid)) > 0) { wr3.splice(wr3.indexOf(lbl(mid)), 1); wr3.unshift(lbl(mid)); }
  return q("Grouped data", thing + " — " + table + ". Which class contains the median?", lbl(med), wr3.slice(0, 3),
    "There are " + total + " values, so the median is the " + pos + (pos % 1 ? " (between two values)" : "") + "th value. Running totals reach it in " + lbl(med) + ".", "",
    { notes: nt3, steps: ["Total frequency: " + total + ".", "Median position: (" + total + " + 1) ÷ 2 = " + pos + ".", "Add up the frequencies until you pass " + pos + ": it's in " + lbl(med) + "."], tip: "Median class: find (n + 1) ÷ 2, then count up the running total." });
};

/* --- Maths: value after a simple % change, no calculator (Dr Frost 220) --- */
K.pctChangeNC = function (L) {
  var amt = pick(L === 1 ? [40, 60, 80, 120, 200, 300] : [36, 48, 64, 140, 240, 360, 450, 520, 680]), p = pick(L === 1 ? [10, 20, 25, 50] : [5, 15, 30, 35, 45, 75, 12.5]);
  var up = Math.random() < 0.5, part = amt * p / 100, ans = round2(up ? amt + part : amt - part), sym = function (x) { x = round2(x); return "£" + (x % 1 ? x.toFixed(2) : String(x)); };
  var nt = {}; nt[sym(part)] = "That's just " + p + "% of £" + amt + ". Now " + (up ? "add it on" : "take it away") + ".";
  nt[sym(up ? amt - part : amt + part)] = up ? "That's a decrease. An increase means add the percentage on." : "That's an increase. A decrease means take the percentage away.";
  var steps = p === 12.5 ? ["10% = £" + fmt(amt / 10) + ", 2.5% = £" + fmt(amt / 40) + ".", "12.5% = £" + fmt(part) + "."] : p % 5 === 0 && p % 10 ? ["10% = £" + fmt(amt / 10) + ", 5% = half of that = £" + fmt(amt / 20) + ".", p + "% = £" + fmt(part) + "."] : ["10% = £" + fmt(amt / 10) + ".", p + "% = £" + fmt(part) + "."];
  return q("Percentages (no calculator)", "A " + pick(["football shirt", "pair of boots", "game console", "bike", "season ticket"]) + " costs £" + amt + ". The price " + (up ? "rises" : "falls") + " by " + p + "%. What is the new price?", sym(ans),
    [sym(part), sym(up ? amt - part : amt + part), sym(round2(up ? amt + p : amt - p))].filter(function (x) { return x !== sym(ans); }),
    p + "% of £" + amt + " = £" + fmt(part) + ", so the new price is £" + amt + (up ? " + " : " − ") + "£" + fmt(part) + " = " + sym(ans) + ".", "",
    { notes: nt, steps: steps.concat([(up ? "Add: " : "Subtract: ") + amt + (up ? " + " : " − ") + fmt(part) + " = " + fmt(ans) + "."]), tip: "Build percentages from 10%, 5% and 1%, then add or subtract." });
};

/* --- Maths: grouped frequency (estimate of mean, modal class) --- */
K.grouped = function (L) {
  var w = pick([5, 10]), start = pick([0, 10, 20]), rows = [], tot = 0, fx = 0;
  for (var i = 0; i < 4; i++) { var f = rnd(1, 9), lo = start + i * w, hi = lo + w, mid = (lo + hi) / 2; rows.push([lo, hi, f, mid]); tot += f; fx += f * mid; }
  var maxF = Math.max.apply(null, rows.map(function (r) { return r[2]; })), modal = rows.filter(function (r) { return r[2] === maxF; });
  if (modal.length > 1) { modal[modal.length - 1][2] = maxF + 1; modal = [modal[modal.length - 1]]; }
  var table = rows.map(function (r) { return r[0] + " < x ≤ " + r[1] + ": " + r[2]; }).join(" · ");
  if (L === 1 || Math.random() < 0.35) {
    var lbl = function (r) { return r[0] + " < x ≤ " + r[1]; };
    return q("Grouped data", "Minutes of FIFA played per day — " + table + ". What is the modal class?", lbl(modal[0]), rows.filter(function (r) { return r !== modal[0]; }).map(lbl).concat([String(modal[0][2])]),
      "The modal class is the group with the highest frequency: " + lbl(modal[0]) + ".", "", { notes: { [String(modal[0][2])]: "That's the frequency. The modal class is the GROUP it belongs to." }, steps: ["Look down the frequency column.", "The biggest is " + modal[0][2] + ", in " + lbl(modal[0]) + "."], tip: "Modal class = the group with the biggest frequency." });
  }
  tot = 0; fx = 0; rows.forEach(function (r) { tot += r[2]; fx += r[2] * r[3]; });
  var est = round2(fx / tot), loSum = 0; rows.forEach(function (r) { loSum += r[2] * r[0]; });
  var n5 = {}; n5[fmt(round2(fx / 4))] = "You divided by the number of groups (4). Divide by the total frequency: " + tot + ".";
  n5[fmt(round2(loSum / tot))] = "You used the lower ends of the groups. Use the MIDPOINTS.";
  return q("Grouped data", "Minutes of FIFA played per day — " + table + ". Estimate the mean (to 2 d.p.).", fmt(est), [fmt(round2(fx / 4)), fmt(round2(loSum / tot)), fmt(round2(rows.reduce(function (s, r) { return s + r[3]; }, 0) / 4))],
    "Σ(f × midpoint) = " + fx + ", total frequency = " + tot + ", so mean ≈ " + fx + " ÷ " + tot + " = " + fmt(est) + ".", "", { notes: n5, steps: ["Midpoints: " + rows.map(function (r) { return r[3]; }).join(", ") + ".", "f × midpoint: " + rows.map(function (r) { return r[2] * r[3]; }).join(" + ") + " = " + fx + ".", "Total frequency: " + tot + ".", fx + " ÷ " + tot + " = " + fmt(est) + "."], tip: "Estimated mean = Σ(f × midpoint) ÷ Σf. It's an estimate because we don't know the exact values." });
};

/* --- Maths: sample spaces for two events --- */
K.sampleSpace = function (L) {
  var t = pick(L === 1 ? ["coinDie", "twoDiceTotal"] : ["twoDiceTotal", "twoDiceDouble", "coinDie", "spinners"]);
  if (t === "coinDie") {
    var face = rnd(1, 6);
    return q("Probability: two events", "A coin is flipped and a dice is rolled. What is the probability of heads and a " + face + "?", "1/12", ["1/6", "1/2", "2/12", "1/8"],
      "There are 2 × 6 = 12 equally likely outcomes; only (H, " + face + ") works: 1/12.", "", { notes: { "1/6": "That's just the dice. You also need heads: 12 outcomes in total.", "1/8": "Coin: 2 outcomes, dice: 6. 2 × 6 = 12, not 8." }, steps: ["Sample space: 2 × 6 = 12 outcomes.", "Only one is H and " + face + ".", "P = 1/12."], tip: "Number of outcomes for two events = outcomes of the first × outcomes of the second." });
  }
  if (t === "twoDiceTotal") {
    var tot = rnd(3, 11), ways = 6 - Math.abs(7 - tot), ans = frac(ways, 36);
    var nt = {}; nt[frac(1, 11)] = "Totals 2–12 are NOT equally likely: 7 can be made 6 ways, 2 only one way."; nt[frac(ways, 12)] = "Two dice give 6 × 6 = 36 outcomes, not 12.";
    return q("Probability: two events", "Two dice are rolled and the scores added. What is P(total = " + tot + ")?", ans, [frac(1, 11), frac(ways, 12), frac(ways + 1, 36), frac(1, 6)],
      "In the 6 × 6 sample space, " + ways + " outcomes make " + tot + ": P = " + ways + "/36" + (ans !== ways + "/36" ? " = " + ans : "") + ".", "", { notes: nt, steps: ["Draw the 6 × 6 grid of totals: 36 outcomes.", "Count the cells showing " + tot + ": " + ways + ".", "P = " + ways + "/36" + (ans !== ways + "/36" ? " = " + ans : "") + "."], tip: "Two dice → 36 outcomes. 7 is the most likely total." });
  }
  if (t === "twoDiceDouble") return q("Probability: two events", "Two dice are rolled. What is the probability of a double?", "1/6", ["1/36", "1/12", "1/2", "2/6"],
    "Doubles: (1,1) … (6,6) = 6 outcomes out of 36 = 1/6.", "", { notes: { "1/36": "That's one particular double, like (6,6). There are 6 doubles." } , steps: ["36 outcomes.", "6 of them are doubles.", "6/36 = 1/6."], tip: "List or grid the outcomes, then count." });
  var a = rnd(3, 5), b = rnd(2, 4), ta = rnd(2, a + b);
  var count = 0; for (var i = 1; i <= a; i++) for (var j = 1; j <= b; j++) if (i + j === ta) count++;
  if (!count) { ta = 1 + b; count = 0; for (i = 1; i <= a; i++) for (j = 1; j <= b; j++) if (i + j === ta) count++; }
  var an = frac(count, a * b);
  return q("Probability: two events", "Spinner A is numbered 1–" + a + ", spinner B 1–" + b + ". Both are spun and the numbers added. P(total = " + ta + ")?", an, [frac(count, a + b), frac(1, a * b), frac(count + 1, a * b), frac(count, a * b + 1)].filter(function (x) { return x !== an; }),
    a + " × " + b + " = " + a * b + " outcomes; " + count + " give " + ta + ", so P = " + an + ".", "", { notes: { [frac(count, a + b)]: "Multiply the outcomes (" + a + " × " + b + " = " + a * b + "), don't add them." }, steps: ["Total outcomes: " + a + " × " + b + " = " + a * b + ".", "Pairs that make " + ta + ": " + count + ".", "P = " + count + "/" + a * b + (an !== count + "/" + a * b ? " = " + an : "") + "."], tip: "Sample space grid: rows for one event, columns for the other." });
};

function quad(b, c) { var bx = b === 0 ? "" : " " + (b < 0 ? "− " : "+ ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x"; return "x²" + bx + (c === 0 ? "" : " " + sgn(c)); }
/* --- Maths: expand, factorise, solve simple quadratics --- */
K.expandFactor = function (L) {
  var t = L === 1 ? pick(["expand1", "factor1"]) : L === 2 ? pick(["expand1", "factor1", "expand2"]) : pick(["expand2", "factorQ", "solveQ"]);
  if (t === "expand1") {
    var k = rnd(2, 7), a = rnd(1, 4), b = rnd(-9, 9) || 3, A = (a === 1 ? "" : a) + "x";
    var ans = (k * a) + "x " + sgn(k * b), notes = {}; notes[(k * a) + "x " + sgn(b)] = "Multiply BOTH terms in the bracket by " + k + ".";
    return q("Expanding & factorising", "Expand " + k + "(" + A + " " + sgn(b) + ")", ans, [(k * a) + "x " + sgn(b), (k + a) + "x " + sgn(k + b), (k * a) + "x " + sgn(-k * b)],
      k + " × " + A + " = " + (k * a) + "x and " + k + " × " + neg(b) + " = " + neg(k * b) + ".", "", { notes: notes, steps: ["Multiply " + k + " by " + A + ": " + (k * a) + "x.", "Multiply " + k + " by " + neg(b) + ": " + neg(k * b) + ".", ans + "."], tip: "The number outside multiplies EVERYTHING inside." });
  }
  if (t === "factor1") {
    var h = rnd(2, 6), p = rnd(1, 5), r = rnd(1, 9); while (gcd(p, r) !== 1) r = rnd(1, 9);
    var e = (h * p) + "x + " + (h * r), ansF = h + "(" + (p === 1 ? "" : p) + "x + " + r + ")";
    return q("Expanding & factorising", "Factorise fully: " + e, ansF, [(h * p) + "(x + " + r + ")", "x(" + (h * p) + " + " + (h * r) + ")", (h > 2 && h % 2 === 0 ? "2(" + (h * p / 2) + "x + " + (h * r / 2) + ")" : (h + 1) + "(" + p + "x + " + r + ")")],
      "The highest common factor of " + (h * p) + " and " + (h * r) + " is " + h + ": " + ansF + ".", "", { steps: ["Find the HCF of the numbers: " + h + ".", "Divide each term by " + h + ".", ansF + ". Check by expanding."], tip: "'Fully' means take out the HIGHEST common factor." });
  }
  if (t === "expand2") {
    var m = rnd(-7, 8) || 2, n = rnd(-7, 8) || -3, s = m + n, pr = m * n;
    var ans2 = quad(s, pr);
    var w1 = "x² " + sgn(pr), w2 = quad(s, m + n === 0 ? pr + 1 : s), w3 = "2x " + sgn(s);
    return q("Expanding & factorising", "Expand and simplify (x " + sgn(m) + ")(x " + sgn(n) + ")", ans2, [w1, w2, w3, quad(pr, s), quad(-s, pr)],
      "x × x = x², the middle terms give " + neg(s) + "x, and " + neg(m) + " × " + neg(n) + " = " + neg(pr) + ".", "", { notes: { [w1]: "You missed the middle terms. Every term in the first bracket multiplies every term in the second (FOIL or a grid)." }, steps: ["x × x = x².", "x × " + neg(n) + " + " + neg(m) + " × x = " + neg(s) + "x.", neg(m) + " × " + neg(n) + " = " + neg(pr) + ".", ans2 + "."], tip: "Grid or FOIL: First, Outer, Inner, Last." });
  }
  var r1 = rnd(-6, 6) || 1, r2 = rnd(-6, 6) || -2; while (r2 === r1) r2 = rnd(-6, 6) || 3;
  var B = -(r1 + r2), C = r1 * r2, expr = quad(B, C);
  if (t === "factorQ") {
    var fa = "(x " + sgn(-r1) + ")(x " + sgn(-r2) + ")";
    return q("Expanding & factorising", "Factorise " + expr, fa, ["(x " + sgn(r1) + ")(x " + sgn(r2) + ")", "(x " + sgn(-r1) + ")(x " + sgn(r2) + ")", "x(x " + sgn(B) + ") " + sgn(C)],
      "Find two numbers that multiply to " + neg(C) + " and add to " + neg(B) + ": " + neg(-r1) + " and " + neg(-r2) + ".", "", { notes: { ["(x " + sgn(r1) + ")(x " + sgn(r2) + ")"]: "Signs flipped. Expand your answer to check it gives " + expr + "." }, steps: ["Product = " + neg(C) + ", sum = " + neg(B) + ".", "Numbers: " + neg(-r1) + " and " + neg(-r2) + ".", fa + "."], tip: "x² + bx + c: find two numbers that MULTIPLY to c and ADD to b." });
  }
  var sol = "x = " + neg(Math.min(r1, r2)) + " or x = " + neg(Math.max(r1, r2));
  return q("Solving quadratics", "Solve " + expr + " = 0", sol, ["x = " + neg(-Math.max(r1, r2)) + " or x = " + neg(-Math.min(r1, r2)), "x = " + neg(Math.min(r1, r2)) + " only", "x = " + neg(C) + " or x = " + neg(B)],
    "It factorises to (x " + sgn(-r1) + ")(x " + sgn(-r2) + ") = 0, so one bracket must be 0: " + sol + ".", "", { notes: { ["x = " + neg(-Math.max(r1, r2)) + " or x = " + neg(-Math.min(r1, r2))]: "Signs flipped: if (x " + sgn(-r1) + ") = 0 then x = " + neg(r1) + "." }, steps: ["Factorise: (x " + sgn(-r1) + ")(x " + sgn(-r2) + ") = 0.", "Set each bracket to 0.", sol + "."], tip: "Factorise, then each bracket = 0. Flip the sign from the bracket." });
};

/* --- Maths: order of operations and calculator skills --- */
K.calcOrder = function (L) {
  var a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 9), d = rnd(1, 5), t = pick(L === 1 ? ["bidmas"] : ["bidmas", "frac", "power"]);
  if (t === "bidmas") {
    var ans = a + b * c, left = (a + b) * c;
    return q("Calculator & BIDMAS", "Work out " + a + " + " + b + " × " + c, ans, [left, a * b + c, ans + 1], "Multiply first: " + b + " × " + c + " = " + b * c + ", then + " + a + " = " + ans + ".", "",
      { notes: { [left]: "You added first. BIDMAS: multiplication before addition." }, steps: ["BIDMAS: × before +.", b + " × " + c + " = " + b * c + ".", a + " + " + b * c + " = " + ans + "."], tip: "Brackets, Indices, Division/Multiplication, Addition/Subtraction." });
  }
  if (t === "power") {
    var a2 = rnd(2, 5), ans2 = d + a2 * a2 * b;
    return q("Calculator & BIDMAS", "Work out " + d + " + " + b + " × " + a2 + "²", ans2, [Math.pow(d + b * a2, 2), (d + b) * a2 * a2, d + Math.pow(b * a2, 2)], "Indices first: " + a2 + "² = " + a2 * a2 + ". Then × " + b + " = " + a2 * a2 * b + ", then + " + d + " = " + ans2 + ".", "",
      { notes: { [d + Math.pow(b * a2, 2)]: "Only " + a2 + " is squared, not " + b + " × " + a2 + "." }, steps: [a2 + "² = " + a2 * a2 + ".", "× " + b + " = " + a2 * a2 * b + ".", "+ " + d + " = " + ans2 + "."], tip: "Powers before × and ÷." });
  }
  var top = a * c + b * c, ans3 = round2(top / c), wrongC = round2(a * c + b * c / c);
  return q("Calculator & BIDMAS", "Work out (" + a * c + " + " + b * c + ") ÷ " + c + ". On a calculator, what must you remember?", ans3 + " — use brackets round the top", [wrongC + " — type it straight in", round2(top * c) + " — use brackets", ans3 + 1 + " — use brackets round the top"],
    "The whole top is divided by " + c + ": (" + top + ") ÷ " + c + " = " + ans3 + ". Without brackets the calculator only divides " + b * c + ".", "",
    { notes: { [wrongC + " — type it straight in"]: "Without brackets, the calculator only divides the second number by " + c + "." }, steps: ["Add the top first: " + top + ".", top + " ÷ " + c + " = " + ans3 + "."], tip: "A fraction bar acts like brackets: put the top and bottom in brackets on a calculator." });
};

/* --- Science: 7F Acids and alkalis --- */
var ACIDS = [
  ["What colour does universal indicator turn in a strong acid?", "red", ["purple", "green", "blue"], "Strong acids (pH 0–2) turn universal indicator red.", {}],
  ["What pH is a neutral solution?", "7", ["0", "14", "1"], "Pure water is neutral: pH 7.", {}],
  ["Which pH is a strong alkali?", "13", ["7", "1", "5"], "pH 8–14 is alkaline; the higher, the stronger. pH 13 is strongly alkaline.", {}],
  ["What colour does universal indicator turn in a strong alkali?", "purple", ["red", "orange", "green"], "Strong alkalis turn universal indicator dark blue or purple.", {}],
  ["Acid + alkali → ?", "salt + water", ["salt + hydrogen", "carbon dioxide + water", "oxygen + water"], "This is neutralisation: an acid and an alkali make a salt and water.", {}],
  ["What is the reaction between an acid and an alkali called?", "neutralisation", ["combustion", "corrosion", "oxidation"], "The pH moves towards 7: neutralisation.", {}],
  ["Which hazard symbol would be on concentrated sulfuric acid?", "corrosive", ["flammable", "explosive", "toxic gas"], "Strong acids destroy skin and materials: corrosive.", {}],
  ["Which is an alkali?", "sodium hydroxide", ["hydrochloric acid", "vinegar", "lemon juice"], "Hydroxides of metals like sodium are alkalis.", {}],
  ["Why do people take antacid tablets for indigestion?", "to neutralise excess stomach acid", ["to make more acid", "to kill bacteria", "to add vitamins"], "Antacids are bases that neutralise hydrochloric acid in the stomach.", {}],
  ["What's the difference between concentrated and dilute acid?", "dilute has more water per amount of acid", ["dilute acid is stronger", "concentrated has more water", "they have the same pH"], "Diluting adds water, so there are fewer acid particles in the same volume.", {}],
  ["Red cabbage juice can be used as…", "an indicator", ["a neutral salt", "an alkali", "a catalyst"], "It changes colour depending on pH, so it's an indicator.", {}],
  ["A farmer adds lime (an alkali) to soil because the soil is…", "too acidic", ["too alkaline", "too dry", "too sandy"], "Lime neutralises acidic soil so crops grow better.", {}],
  ["Which word equation is right for hydrochloric acid + sodium hydroxide?", "sodium chloride + water", ["sodium + chlorine + water", "hydrogen + sodium chloride", "sodium hydroxide + water"], "Acid + alkali → salt + water. Hydrochloric acid makes chloride salts.", {}]
];
K.acids = function () { return kb("Acids & alkalis", ACIDS, "pH 0–6 acid · 7 neutral · 8–14 alkali. Acid + alkali → salt + water."); };

/* --- Science: 8I Fluids (density, pressure, floating, drag) --- */
var FLUIDS = [
  ["In which state are particles far apart and moving fast in all directions?", "gas", ["solid", "liquid", "all of them"], "Gas particles are spread out and move randomly at high speed.", {}],
  ["Why can a gas be squashed (compressed) but a liquid can't easily?", "gas particles have big spaces between them", ["gas particles are smaller", "liquid particles don't move", "gases have no mass"], "There's room to push gas particles closer together.", {}],
  ["What causes gas pressure in a balloon?", "particles hitting the walls", ["particles getting bigger", "the balloon pulling inwards", "gravity on the particles"], "Every collision with the wall is a tiny push; billions of them make pressure.", {}],
  ["What happens to gas pressure if you heat a sealed container?", "it increases", ["it decreases", "it stays the same", "it becomes zero"], "Particles move faster and hit the walls harder and more often.", {}],
  ["Why do your ears pop when diving deep in a pool?", "water pressure increases with depth", ["water pressure decreases with depth", "the water gets colder", "air pressure increases"], "More water above you = more weight pushing = more pressure.", {}],
  ["An object floats when…", "upthrust equals its weight", ["upthrust is zero", "its weight is bigger than upthrust", "it is made of metal"], "Balanced forces: upthrust from the water balances the weight.", {}],
  ["Ice floats on water because ice is…", "less dense than water", ["more dense than water", "lighter than air", "colder"], "Anything less dense than water floats.", {}],
  ["Which unit is used for density?", "g/cm³", ["N", "kg", "m/s"], "Density = mass ÷ volume, so g/cm³ or kg/m³.", {}],
  ["What is drag?", "a force that resists motion through a fluid", ["a force that pulls things down", "a turning force", "a magnetic force"], "Air resistance and water resistance are both drag.", {}],
  ["How does a cyclist reduce drag?", "crouching into a streamlined shape", ["sitting upright", "wearing loose clothes", "pedalling slower"], "A smaller front area pushes against less air.", {}],
  ["Why do hydraulic brakes use a liquid?", "liquids can't be compressed, so pressure is passed on", ["liquids are lighter", "liquids are cheaper", "liquids are hot"], "Pressing the pedal pushes the liquid, which pushes the brakes.", {}],
  ["Atmospheric pressure is lower at the top of a mountain because…", "there's less air above pushing down", ["it's colder", "it's windier", "there's more air above"], "Less air above you means less weight of air.", {}]
];
K.fluids = function (L) {
  if (L > 1 && Math.random() < 0.45) {
    var v = pick([2, 4, 5, 8, 10, 20, 25]), d = pick([0.5, 0.8, 1, 2.5, 7.9, 11.3, 19.3]), m = round2(v * d), find = pick(["d", "m"]);
    if (find === "d") return q("Density", "A block has a mass of " + fmt(m) + " g and a volume of " + v + " cm³. What is its density? Will it float in water (1 g/cm³)?", fmt(d) + " g/cm³ — " + (d < 1 ? "floats" : "sinks"), [fmt(round2(m * v)) + " g/cm³ — sinks", fmt(round2(v / m)) + " g/cm³ — " + (v / m < 1 ? "floats" : "sinks"), fmt(d) + " g/cm³ — " + (d < 1 ? "sinks" : "floats")],
      "Density = mass ÷ volume = " + fmt(m) + " ÷ " + v + " = " + fmt(d) + " g/cm³. " + (d < 1 ? "Less" : "Not less") + " than 1, so it " + (d < 1 ? "floats" : "sinks") + ".", "",
      { notes: { [fmt(round2(v / m)) + " g/cm³ — " + (v / m < 1 ? "floats" : "sinks")]: "Upside down: density = MASS ÷ volume." }, steps: ["Density = mass ÷ volume.", fmt(m) + " ÷ " + v + " = " + fmt(d) + ".", "Compare with water (1 g/cm³)."], tip: "ρ = m ÷ V. Less dense than water → floats." });
    return q("Density", "A metal has density " + fmt(d) + " g/cm³. What is the mass of " + v + " cm³ of it?", fmt(m) + " g", [fmt(round2(d / v)) + " g", fmt(round2(v / d)) + " g", fmt(d + v) + " g"],
      "Mass = density × volume = " + fmt(d) + " × " + v + " = " + fmt(m) + " g.", "", { steps: ["Rearrange: mass = density × volume.", fmt(d) + " × " + v + " = " + fmt(m) + "."], tip: "Formula triangle: m on top, ρ and V underneath." });
  }
  return kb("Fluids", FLUIDS, "Pressure in fluids comes from particles colliding. Deeper = more pressure. Less dense than water = floats.");
};

/* --- Science: 8G Metals and their uses --- */
var METALS = [
  ["Metal + acid → ?", "salt + hydrogen", ["salt + water", "metal oxide + water", "salt + oxygen"], "Reactive metals fizz in acid, giving off hydrogen gas.", { "salt + water": "That's acid + ALKALI (neutralisation)." }],
  ["What is the test for hydrogen gas?", "a lit splint gives a squeaky pop", ["it relights a glowing splint", "it turns limewater milky", "it bleaches damp litmus"], "Hydrogen burns with a squeaky pop.", { "it relights a glowing splint": "That's the test for oxygen." }],
  ["Iron rusts when it reacts with…", "oxygen and water", ["only oxygen", "only water", "nitrogen"], "Rusting needs both oxygen and water.", {}],
  ["Which is a way to stop iron rusting?", "painting it", ["putting it in salt water", "heating it", "making it wet"], "Paint keeps out air and water.", {}],
  ["What is an alloy?", "a mixture of a metal with other elements", ["a pure metal", "a type of acid", "a compound of two non-metals"], "Steel (iron + carbon) and brass (copper + zinc) are alloys.", {}],
  ["Why are alloys usually harder than pure metals?", "different-sized atoms stop the layers sliding", ["they contain more atoms", "they are colder", "they have no electrons"], "Different-sized atoms disrupt the neat layers, so they can't slide easily.", {}],
  ["Which metal reacts most vigorously with water?", "potassium", ["copper", "iron", "gold"], "Group 1 metals like potassium react violently with water.", {}],
  ["Metal + water → ?", "metal hydroxide + hydrogen", ["metal oxide + oxygen", "salt + water", "metal + steam"], "Reactive metals like sodium make a hydroxide (an alkali) and hydrogen.", {}],
  ["Which metal is so unreactive it's found pure in the ground?", "gold", ["sodium", "magnesium", "calcium"], "Unreactive metals like gold don't combine with other elements easily.", {}],
  ["Copper is used for electrical wires because it…", "conducts electricity well and is ductile", ["is magnetic", "is very reactive", "is cheap and brittle"], "Ductile means it can be drawn into wires.", {}],
  ["Metal + oxygen → ?", "metal oxide", ["metal hydroxide", "salt + water", "hydrogen"], "Burning or corroding metals in air forms oxides.", {}],
  ["Which property is typical of metals?", "good conductors of heat", ["brittle", "dull", "low melting point"], "Metals are shiny, conduct heat and electricity, and are malleable.", {}],
  ["Magnesium + hydrochloric acid → ?", "magnesium chloride + hydrogen", ["magnesium oxide + water", "magnesium hydroxide + chlorine", "magnesium chloride + water"], "Metal + acid → salt + hydrogen. Hydrochloric acid gives chlorides.", {}]
];
K.metals = function () { return kb("Metals", METALS, "Metal + acid → salt + hydrogen. Metal + oxygen → metal oxide. Rust needs oxygen AND water."); };

/* --- English: Gothic fiction --- */
var GOTHIC = [
  ["Which setting is most typical of Gothic fiction?", "a crumbling castle at midnight", ["a sunny beach", "a busy supermarket", "a modern classroom"], "Gothic settings are isolated, old, dark and decaying.", {}],
  ["What is pathetic fallacy?", "weather that reflects a mood", ["a sad character", "a mistake in a story", "a list of adjectives"], "e.g. a storm raging as a character becomes furious.", {}],
  ["Which word best describes the atmosphere in Gothic writing?", "foreboding", ["cheerful", "relaxed", "comic"], "Foreboding = a sense that something bad is coming.", {}],
  ["Who wrote ‘Frankenstein’?", "Mary Shelley", ["Bram Stoker", "Charles Dickens", "Edgar Allan Poe"], "Mary Shelley published Frankenstein in 1818.", {}],
  ["Who wrote ‘Dracula’?", "Bram Stoker", ["Mary Shelley", "Robert Louis Stevenson", "Emily Brontë"], "Bram Stoker, 1897.", {}],
  ["‘The Strange Case of Dr Jekyll and Mr Hyde’ explores…", "the duality of good and evil in one person", ["life at sea", "a school friendship", "a royal wedding"], "Stevenson shows a respectable man with a hidden, violent side.", {}],
  ["What is a ‘damsel in distress’?", "a vulnerable woman in danger, a common Gothic character", ["a villain's assistant", "a ghost", "a narrator"], "A stock Gothic character, often trapped or pursued.", {}],
  ["Why do Gothic writers use first-person narrators?", "to make fear feel personal and the narrator possibly unreliable", ["to make the story shorter", "to avoid describing settings", "to make it funny"], "We only see what the narrator sees, which builds tension.", {}],
  ["What is the effect of short sentences at a tense moment?", "they build tension and pace", ["they slow the story down", "they make it calm", "they add humour"], "Short sentences feel like quick breaths or heartbeats.", {}],
  ["Which is an example of the ‘supernatural’?", "a ghost walking through a wall", ["a train arriving late", "a thunderstorm", "a locked door"], "Supernatural = beyond the laws of nature.", {}],
  ["‘The candle flickered and died.’ This creates…", "suspense", ["humour", "romance", "relief"], "Losing the light leaves the character vulnerable in the dark.", {}],
  ["Gothic fiction became popular in which period?", "the late 18th and 19th centuries", ["the 1990s", "Roman times", "the 2010s"], "Walpole's ‘The Castle of Otranto’ (1764) started the genre.", {}]
];
K.gothic = function () { return kb("Gothic fiction", GOTHIC, "Gothic: isolated setting, darkness, the supernatural, pathetic fallacy, suspense, a sense of foreboding."); };

/* --- English: The Tempest --- */
var TEMPEST = [
  ["Who wrote ‘The Tempest’?", "William Shakespeare", ["Christopher Marlowe", "Charles Dickens", "Ben Jonson"], "Shakespeare, around 1610–11: one of his last plays.", {}],
  ["Who is Prospero?", "the rightful Duke of Milan, now a magician on the island", ["the King of Naples", "a sailor", "Caliban's father"], "His brother Antonio stole his dukedom and set him adrift with Miranda.", {}],
  ["Who is Prospero's daughter?", "Miranda", ["Ariel", "Juliet", "Sycorax"], "Miranda grew up on the island and has seen almost no other people.", {}],
  ["Who is Ariel?", "a spirit who serves Prospero", ["the King's son", "a monster", "Prospero's brother"], "Prospero freed Ariel from a tree; Ariel serves him to win freedom.", {}],
  ["Caliban says ‘This island's mine, by Sycorax my mother.’ What is he arguing?", "the island belonged to him before Prospero arrived", ["he wants to leave", "he loves Miranda", "he obeys Prospero"], "Caliban sees Prospero as a coloniser who took his land.", {}],
  ["What is the tempest at the start of the play?", "a storm raised by Prospero's magic", ["a battle", "a wedding", "a shipwreck caused by pirates"], "Ariel creates it on Prospero's orders to bring his enemies to the island.", {}],
  ["Who stole Prospero's dukedom?", "his brother Antonio", ["Caliban", "Ferdinand", "Gonzalo"], "Antonio, helped by Alonso, King of Naples.", {}],
  ["Which context is often linked to the play?", "European colonisation of new lands", ["the First World War", "the Industrial Revolution", "the Roman Empire"], "Written as Europeans explored and colonised the Americas.", {}],
  ["Who falls in love with Miranda?", "Ferdinand", ["Caliban", "Antonio", "Trinculo"], "Ferdinand, son of Alonso, King of Naples.", {}],
  ["How does Prospero treat Caliban?", "as a slave, controlling him with punishments", ["as a son", "as an equal", "as a king"], "He calls him ‘slave’ and torments him with cramps and pinches.", {}],
  ["What does Prospero do at the end of the play?", "gives up his magic and forgives his enemies", ["kills Antonio", "stays on the island forever", "becomes King of Naples"], "He breaks his staff and drowns his book, choosing forgiveness.", {}],
  ["In PEA(RL), what does the E stand for?", "evidence", ["ending", "effect", "example sentence"], "Point, Evidence, Analysis (Reader, Link).", {}]
];
K.tempest = function () { return kb("The Tempest", TEMPEST, "PEA(RL): Point, Evidence (a short quotation), Analysis of the words, effect on the Reader, Link to context."); };

/* --- French: le futur proche (aller + infinitive) --- */
var ALLER = { je: "vais", tu: "vas", "il/elle": "va", nous: "allons", vous: "allez", "ils/elles": "vont" };
var FP_VERBS = [["jouer au foot", "play football"], ["regarder un film", "watch a film"], ["manger une pizza", "eat a pizza"], ["faire mes devoirs", "do my homework"], ["sortir avec mes copains", "go out with my friends"], ["poster une photo", "post a photo"], ["acheter un maillot", "buy a shirt"], ["aller au cinéma", "go to the cinema"]];
var FP_EN = { je: "I am", tu: "You are", "il/elle": "He is", nous: "We are", vous: "You (all) are", "ils/elles": "They are" };
K.futurProche = function (L) {
  var p = pick(Object.keys(ALLER)), v = pick(FP_VERBS), act = p === "je" ? v[0] : v[0].replace("mes ", p === "nous" ? "nos " : p === "vous" ? "vos " : p === "tu" ? "tes " : "ses ");
  if (L === 1) return q("French: futur proche", "Choose the right part of aller: " + p + " ___ " + act + ".", ALLER[p], Object.keys(ALLER).filter(function (k) { return k !== p; }).map(function (k) { return ALLER[k]; }),
    p + " " + ALLER[p] + " + infinitive = going to " + v[1] + ".", "", { tip: "je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont." });
  var subj = p === "je" ? "Je" : p === "il/elle" ? "Il" : p === "ils/elles" ? "Ils" : p.charAt(0).toUpperCase() + p.slice(1);
  var right = subj + " " + ALLER[p] + " " + act + ".";
  var conj = act.split(" ")[0].replace(/er$/, "e");
  return q("French: futur proche", "Translate: " + FP_EN[p] + " going to " + v[1] + ".", right, [subj + " " + conj + " " + act.split(" ").slice(1).join(" ") + ".", subj + " " + (ALLER[p] === "vais" ? "va" : "vais") + " " + act + ".", subj + " " + ALLER[p] + " " + conj + " " + act.split(" ").slice(1).join(" ") + "."],
    "Futur proche = present tense of aller + infinitive: " + right, "", { notes: { [subj + " " + ALLER[p] + " " + conj + " " + act.split(" ").slice(1).join(" ") + "."]: "Keep the second verb in the infinitive (" + act.split(" ")[0] + ")." }, tip: "aller (conjugated) + infinitive. Je vais jouer = I'm going to play." });
};


/* ===================== Year 8 maths from the 8M/MAT4 class flow (13 Nov) ===================== */
var POLY_NAMES = { 3: "triangle", 4: "quadrilateral", 5: "pentagon", 6: "hexagon", 7: "heptagon", 8: "octagon", 9: "nonagon", 10: "decagon", 12: "dodecagon", 15: "15-sided polygon", 18: "18-sided polygon", 20: "20-sided polygon", 24: "24-sided polygon", 30: "30-sided polygon", 36: "36-sided polygon" };
function polyName(n) { return POLY_NAMES[n] || n + "-sided polygon"; }
function degN(o) { var n = {}; Object.keys(o).forEach(function (k) { n[k + "°"] = o[k]; }); return n; }

/* --- Topic 6 · Polygons: interior angles (LI2) --- */
K.polyInterior = function (L) {
  var t = pick(L === 1 ? ["sum", "regular"] : L === 2 ? ["sum", "regular", "missing"] : ["missing", "sidesFromSum", "regular"]);
  if (t === "sum") {
    var n = pick(L === 1 ? [5, 6, 7, 8] : [5, 6, 7, 8, 9, 10, 12]), S = (n - 2) * 180, nt = {};
    nt[n * 180] = "You did " + n + " × 180. From one corner you can only draw " + (n - 2) + " triangles, so it's (" + n + " − 2) × 180.";
    nt[(n - 1) * 180] = "Close: it's (n − 2) × 180, not (n − 1) × 180. A " + polyName(n) + " splits into " + (n - 2) + " triangles.";
    nt[(n - 3) * 180] = "Too few triangles: a " + polyName(n) + " splits into n − 2 = " + (n - 2) + " triangles.";
    nt[360] = "360° is the sum of the EXTERIOR angles of any polygon, not the interior ones.";
    return q("Polygons: interior angles", "What is the sum of the interior angles of a " + polyName(n) + " (" + n + " sides)?", S + "°", [n * 180 + "°", (n - 1) * 180 + "°", (n - 3) * 180 + "°", "360°"],
      "Sum of interior angles = (n − 2) × 180° = (" + n + " − 2) × 180° = " + S + "°.", "",
      { notes: degN(nt), steps: ["Count the sides: n = " + n + ".", "From one corner, the " + polyName(n) + " splits into n − 2 = " + (n - 2) + " triangles.", "Each triangle has 180°: " + (n - 2) + " × 180° = " + S + "°."], tip: "Sum of interior angles = (n − 2) × 180°." });
  }
  if (t === "regular") {
    var m = pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), sum = (m - 2) * 180, I = sum / m, e = 360 / m, nr = {};
    nr[e] = "That's the EXTERIOR angle (360 ÷ " + m + "). The interior angle is 180° − " + e + "° = " + I + "°.";
    nr[sum] = "That's the SUM of all " + m + " angles. Divide by " + m + " to get one angle.";
    nr[fmt(180 * m / (m + 2))] = "Check the formula: interior angle = (n − 2) × 180 ÷ n.";
    nr[I + 10] = "Recheck the division: " + sum + " ÷ " + m + " = " + I + ".";
    return q("Polygons: interior angles", "What is the size of each interior angle of a regular " + polyName(m) + "?", I + "°", [e + "°", sum + "°", fmt(180 * m / (m + 2)) + "°", (I + 10) + "°"],
      "Regular means all angles are equal: (" + m + " − 2) × 180° = " + sum + "°, then " + sum + "° ÷ " + m + " = " + I + "°.", "",
      { notes: degN(nr), steps: ["Sum of interior angles: (" + m + " − 2) × 180° = " + sum + "°.", "Regular, so all " + m + " angles are equal.", sum + "° ÷ " + m + " = " + I + "°.", "Check: exterior = 180° − " + I + "° = " + e + "°, and " + m + " × " + e + "° = 360° ✓."], tip: "Quick check: interior + exterior = 180°, and the exterior angle of a regular polygon is 360° ÷ n." });
  }
  if (t === "sidesFromSum") {
    var k = rnd(5, 14), S2 = (k - 2) * 180, nk = {};
    nk[k - 2] = "That's the number of triangles. Sides = triangles + 2.";
    nk[k + 2] = "Sides = (sum ÷ 180) + 2 = " + (k - 2) + " + 2 = " + k + ", not " + (k + 2) + ".";
    nk[Math.round(S2 / 360)] = "Divide by 180 (a triangle), not 360.";
    return q("Polygons: interior angles", "The interior angles of a polygon add up to " + S2 + "°. How many sides does it have?", String(k), [String(k - 2), String(k + 2), String(k - 1), String(Math.round(S2 / 360))],
      S2 + " ÷ 180 = " + (k - 2) + " triangles, and sides = triangles + 2 = " + k + ".", "",
      { notes: nk, steps: ["Use (n − 2) × 180 = " + S2 + ".", "Divide by 180: n − 2 = " + (k - 2) + ".", "Add 2: n = " + k + "."], tip: "Work the formula backwards: ÷ 180, then + 2." });
  }
  var p = pick(L === 2 ? [5, 6] : [5, 6, 7, 8]), tot = (p - 2) * 180, x = rnd(70, 170), rest = tot - x, base = Math.floor(rest / (p - 1)), ang = [];
  for (var i = 0; i < p - 1; i++) ang.push(base);
  ang[0] += rest - base * (p - 1);
  for (var j = 0; j < p - 1; j++) { var d = rnd(5, 25), a = j, b = (j + 1) % (p - 1); if (ang[b] - d > 45 && ang[a] + d < 260) { ang[a] += d; ang[b] -= d; } }
  var known = ang.reduce(function (s, v) { return s + v; }, 0), nm = {};
  if (360 - known > 0) nm[360 - known] = "360° is for a quadrilateral. A " + polyName(p) + "'s angles add up to " + tot + "°.";
  nm[p * 180 - known] = "The angles add up to (n − 2) × 180 = " + tot + "°, not " + p + " × 180.";
  nm[x + 20] = "Recheck the adding: the other angles total " + known + "°.";
  nm[Math.abs(180 - x)] = "That's 180° minus the answer. Subtract the known angles from the total, " + tot + "°.";
  return q("Polygons: interior angles", "An irregular " + polyName(p) + " has interior angles of " + ang.map(function (v) { return v + "°"; }).join(", ") + " and x. Find x.", x + "°",
    [(360 - known > 0 ? 360 - known : x + 30) + "°", (p * 180 - known) + "°", (x + 20) + "°", Math.abs(180 - x) + "°"],
    "Sum = (" + p + " − 2) × 180° = " + tot + "°. Known angles add up to " + known + "°, so x = " + tot + "° − " + known + "° = " + x + "°.", "",
    { notes: degN(nm), steps: ["Sum of interior angles: (" + p + " − 2) × 180° = " + tot + "°.", "Add the known angles: " + ang.join(" + ") + " = " + known + "°.", "x = " + tot + "° − " + known + "° = " + x + "°."], tip: "Irregular polygons still follow (n − 2) × 180°; the angles just aren't equal." });
};

/* --- Topic 6 · Polygons: exterior angles (LI3) --- */
K.polyExterior = function (L) {
  var t = pick(L === 1 ? ["regExt", "sumExt", "regExt"] : L === 2 ? ["regExt", "sidesFromExt", "intFromExt"] : ["sidesFromExt", "sidesFromInt", "intFromExt"]);
  if (t === "regExt") {
    var n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20]), e = 360 / n, nt = {};
    nt[180 - e] = "That's the INTERIOR angle. Exterior = 360° ÷ " + n + " = " + e + "°.";
    nt[fmt(180 / n)] = "Divide 360°, not 180°: the exterior angles go all the way round (360°).";
    nt[e * 2] = "Recheck: 360 ÷ " + n + " = " + e + ".";
    return q("Polygons: exterior angles", "What is each exterior angle of a regular " + polyName(n) + "?", e + "°", [(180 - e) + "°", fmt(180 / n) + "°", e * 2 + "°", "360°"],
      "The exterior angles of any polygon add up to 360°. Regular means they're equal: 360° ÷ " + n + " = " + e + "°.", "",
      { notes: degN(nt), steps: ["Exterior angles always add up to 360°.", "A regular " + polyName(n) + " has " + n + " equal exterior angles.", "360° ÷ " + n + " = " + e + "°."], tip: "Exterior angle of a regular polygon = 360° ÷ n." });
  }
  if (t === "sumExt") {
    var m = pick([5, 6, 7, 8, 9, 10, 12]), ns = {}; ns[(m - 2) * 180] = "That's the sum of the INTERIOR angles. Exterior angles always total 360°."; ns[180] = "180° is a triangle's interior angles or a straight line, not the exterior total.";
    return q("Polygons: exterior angles", "What do the exterior angles of any " + polyName(m) + " add up to?", "360°", [(m - 2) * 180 + "°", "180°", m * 360 + "°", m * 180 + "°"],
      "Walk round any polygon and you turn through one full turn: the exterior angles always add up to 360°.", "",
      { notes: degN(ns), steps: ["Imagine walking round the edge of the shape.", "At each corner you turn through the exterior angle.", "By the time you're back you've made one full turn: 360°, whatever the number of sides."], tip: "Exterior angles of ANY polygon (regular or not) add up to 360°." });
  }
  if (t === "intFromExt") {
    var e2 = pick([20, 24, 30, 36, 40, 45, 60, 72]), I = 180 - e2, ni = {};
    ni[360 - e2] = "Interior and exterior sit on a straight line, so they add to 180°, not 360°."; ni[90 - e2 > 0 ? 90 - e2 : e2 + 90] = "Interior + exterior = 180° (a straight line).";
    return q("Polygons: exterior angles", "Each exterior angle of a regular polygon is " + e2 + "°. What is each interior angle?", I + "°", [(360 - e2) + "°", (90 - e2 > 0 ? 90 - e2 : e2 + 90) + "°", e2 + "°", (I - 10) + "°"],
      "Interior and exterior angles lie on a straight line: interior = 180° − " + e2 + "° = " + I + "°.", "",
      { notes: degN(ni), steps: ["Interior + exterior = 180° (angles on a straight line).", "180° − " + e2 + "° = " + I + "°.", "Bonus: the polygon has 360 ÷ " + e2 + " = " + (360 / e2) + " sides."], tip: "Interior + exterior = 180°." });
  }
  if (t === "sidesFromExt") {
    var e3 = pick([12, 15, 18, 20, 24, 30, 36, 40, 45, 72]), k = 360 / e3, nx = {};
    nx[180 / e3] = "Divide 360, not 180: exterior angles add up to 360°."; nx[k + 2] = "No + 2 needed here: sides = 360 ÷ exterior angle.";
    return q("Polygons: exterior angles", "A regular polygon has exterior angles of " + e3 + "°. How many sides does it have?", String(k), [String(180 / e3), String(k + 2), String(k - 1), String(k * 2)],
      "Exterior angles add up to 360°, so the number of sides = 360 ÷ " + e3 + " = " + k + ".", "",
      { notes: nx, steps: ["Exterior angles total 360°.", "Each one is " + e3 + "°, so count how many fit: 360 ÷ " + e3 + ".", "= " + k + " sides."], tip: "n = 360 ÷ exterior angle." });
  }
  var I2 = pick([140, 144, 150, 156, 160, 162, 165, 168, 170]), ex = 180 - I2, sides = 360 / ex, nz = {};
  nz[ex] = "That's the exterior angle (180 − " + I2 + "). Now do 360 ÷ " + ex + " to get the sides."; nz[fmt(360 / I2)] = "Use the EXTERIOR angle, not the interior: 360 ÷ (180 − " + I2 + ").";
  nz[sides + 2] = "No + 2 here: n = 360 ÷ exterior angle.";
  return q("Polygons: exterior angles", "Each interior angle of a regular polygon is " + I2 + "°. How many sides does it have?", String(sides), [String(ex), fmt(360 / I2), String(sides + 2), String(sides - 2)],
    "Exterior angle = 180° − " + I2 + "° = " + ex + "°, so sides = 360 ÷ " + ex + " = " + sides + ".", "",
    { notes: nz, steps: ["Find the exterior angle: 180° − " + I2 + "° = " + ex + "°.", "Exterior angles add up to 360°.", "360 ÷ " + ex + " = " + sides + " sides."], tip: "From an interior angle: find the exterior first (180 − interior), then 360 ÷ exterior." });
};

/* --- Topic 6 · Polygons: properties, regular vs irregular, congruence (LI1, LI4) --- */
var POLY_PROPS = [
  ["What makes a polygon REGULAR?", "all its sides and all its angles are equal", ["it has an even number of sides", "all its sides are equal but its angles can differ", "it has at least one right angle"], "Regular = equal sides AND equal angles. A rhombus has equal sides but isn't regular.", { "all its sides are equal but its angles can differ": "Equal sides alone isn't enough: a rhombus has 4 equal sides but isn't regular. The angles must be equal too." }],
  ["Which of these is an IRREGULAR polygon?", "a rhombus that isn't a square", ["a square", "an equilateral triangle", "a regular hexagon"], "A rhombus has equal sides but unequal angles, so it's irregular.", {}],
  ["A polygon has 8 sides. What is it called?", "octagon", ["hexagon", "heptagon", "nonagon"], "Oct = 8 (like octopus). Hexagon 6, heptagon 7, nonagon 9.", { "heptagon": "Hepta = 7. Octa = 8, like an octopus's 8 legs." }],
  ["A polygon has 7 sides. What is it called?", "heptagon", ["hexagon", "octagon", "pentagon"], "Hepta = 7. Hexa = 6, octa = 8, penta = 5.", {}],
  ["A polygon has 9 sides. What is it called?", "nonagon", ["decagon", "octagon", "heptagon"], "Nona = 9, deca = 10.", {}],
  ["A polygon has 10 sides. What is it called?", "decagon", ["nonagon", "dodecagon", "octagon"], "Deca = 10, like a decade. Dodecagon = 12.", {}],
  ["What does it mean for two shapes to be CONGRUENT?", "they are exactly the same shape and size", ["they are the same shape but different sizes", "they have the same area", "they have the same number of sides"], "Congruent = identical: same shape AND same size (they may be turned or flipped).", { "they are the same shape but different sizes": "That's SIMILAR. Congruent shapes are the same size as well." }],
  ["Two triangles are the same shape, but one is an enlargement of the other. They are…", "similar, but not congruent", ["congruent", "neither similar nor congruent", "regular"], "Same shape, different size = similar. Congruent needs the same size too.", {}],
  ["Is a shape still congruent to the original after it has been rotated or reflected?", "yes: turning or flipping doesn't change shape or size", ["no: it must face the same way", "only if it's reflected", "only if it's rotated by 90°"], "Rotations, reflections and translations keep the shape and size, so the image is congruent.", {}],
  ["Which condition does NOT prove two triangles are congruent?", "AAA (all three angles equal)", ["SSS (three sides equal)", "SAS (two sides and the angle between)", "ASA (two angles and the side between)"], "AAA only proves the triangles are SIMILAR: they could be different sizes.", { "SSS (three sides equal)": "SSS does prove congruence: three equal sides fix the triangle exactly." }],
  ["Triangle ABC has sides 5 cm, 7 cm and 9 cm. Triangle PQR has sides 9 cm, 5 cm and 7 cm. Are they congruent?", "yes, by SSS", ["no, the sides are in a different order", "only if the angles are given", "no, they're only similar"], "All three sides match (in some order), so they're congruent by SSS.", {}],
  ["Is every square similar to every other square?", "yes, but they're only congruent if the sides are equal", ["no, never", "yes, and they're always congruent", "only if they have the same area… and different sides"], "All squares have the same shape (similar); congruent only when the same size.", {}],
  ["A regular polygon has interior angles that are all…", "equal", ["90°", "different", "less than 90°"], "Regular means every angle is the same size (and every side the same length).", {}],
  ["How many lines of symmetry does a regular hexagon have?", "6", ["3", "4", "12"], "A regular polygon with n sides has n lines of symmetry.", { "3": "There are 3 through opposite corners AND 3 through the middles of opposite sides: 6 in all." }],
  ["What is the order of rotational symmetry of a regular pentagon?", "5", ["1", "2", "10"], "A regular n-sided polygon has rotational symmetry of order n.", {}]
];
K.polyProps = function () {
  var s = pick(POLY_PROPS);
  return q("Polygons: properties & congruence", s[0], s[1], s[2], s[3], "", { notes: s[4] || {}, steps: ["Read the key word carefully: regular, irregular, congruent or similar.", s[3]], tip: "Regular = equal sides AND angles. Congruent = same shape AND size. Similar = same shape, any size." });
};

/* --- Topic 5 · Probability: language, the scale, P(not) and outcomes that add to 1 (LI1) --- */
K.probScale = function (L) {
  var t = pick(L === 1 ? ["words", "not"] : L === 2 ? ["not", "table", "words"] : ["table", "table", "expected"]);
  if (t === "words") {
    var w = pick([["rolling a 7 on a normal dice", "impossible"], ["the sun rising tomorrow", "certain"], ["flipping heads on a fair coin", "even chance"], ["rolling a 6 on a fair dice", "unlikely"], ["rolling a number less than 6 on a fair dice", "likely"], ["picking a red card from a normal pack", "even chance"], ["picking an ace from a normal pack", "unlikely"], ["rolling a number from 1 to 6 on a dice", "certain"]]);
    var all = ["impossible", "unlikely", "even chance", "likely", "certain"];
    return q("Probability: the scale", "Which word best describes the probability of " + w[0] + "?", w[1], all.filter(function (x) { return x !== w[1]; }),
      "On the scale 0 (impossible) to 1 (certain), " + w[0] + " is " + w[1] + ".", "",
      { steps: ["Think: how many outcomes work, out of how many?", "0 = impossible, 1/2 = even chance, 1 = certain; between are unlikely and likely.", "So it's " + w[1] + "."], tip: "Probabilities go from 0 to 1. Never bigger than 1, never negative." });
  }
  if (t === "not") {
    var a = rnd(1, 19) * 5, p = a / 100, ans = fmt(1 - p), nn = {}; nn[fmt(p)] = "That's the probability it DOES happen. P(not) = 1 − " + fmt(p) + ".";
    nn[fmt(1 + p)] = "Probabilities can't be more than 1. Subtract from 1."; nn[fmt(Math.abs(0.5 - p))] = "Use 1 − P, not 0.5 − P.";
    var ev = pick(["Hollyend FC win their next match", "it rains on Saturday", "Kristan scores from a free kick", "the bus is late"]);
    return q("Probability: the scale", "P(" + ev + ") = " + fmt(p) + ". What is the probability that it does NOT happen?", ans, [fmt(p), fmt(1 + p), fmt(Math.abs(0.5 - p)), fmt(1 - p + 0.1)],
      "Something either happens or it doesn't, so P(not) = 1 − " + fmt(p) + " = " + ans + ".", "",
      { notes: nn, steps: ["P(happens) + P(doesn't happen) = 1.", "P(not) = 1 − " + fmt(p) + ".", "= " + ans + "."], tip: "P(not A) = 1 − P(A)." });
  }
  if (t === "table") {
    var labels = shuffle(["red", "blue", "green", "yellow"]), ps = [rnd(1, 4) * 5, rnd(1, 5) * 5, rnd(2, 6) * 5], miss = 100 - ps.reduce(function (s, v) { return s + v; }, 0);
    if (miss <= 0) return K.probScale(L);
    var spinner = labels.slice(0, 3).map(function (c, i) { return c + ": " + fmt(ps[i] / 100); }).join(", ") + ", " + labels[3] + ": ?";
    var ans2 = fmt(miss / 100), nb = {}; nb[fmt(1 - ps[0] / 100)] = "Take away ALL the known probabilities from 1, not just one of them."; nb[fmt((ps[0] + ps[1] + ps[2]) / 100)] = "That's the total of the others. The missing one is 1 minus that.";
    return q("Probability: the scale", "A spinner lands on these colours with probabilities " + spinner + ". What is P(" + labels[3] + ")?", ans2, [fmt(1 - ps[0] / 100), fmt((ps[0] + ps[1] + ps[2]) / 100), fmt(miss / 100 + 0.1), "0.25"],
      "All the probabilities add up to 1: " + fmt(ps[0] / 100) + " + " + fmt(ps[1] / 100) + " + " + fmt(ps[2] / 100) + " = " + fmt((100 - miss) / 100) + ", so P(" + labels[3] + ") = 1 − " + fmt((100 - miss) / 100) + " = " + ans2 + ".", "",
      { notes: nb, steps: ["The probabilities of all outcomes add up to 1.", "Known total: " + fmt((100 - miss) / 100) + ".", "Missing = 1 − " + fmt((100 - miss) / 100) + " = " + ans2 + "."], tip: "All the outcomes' probabilities add to exactly 1." });
  }
  var pr = pick([[1, 4], [1, 5], [3, 10], [2, 5], [1, 6], [3, 4]]), N = pr[1] * rnd(4, 12), exp = N * pr[0] / pr[1], ne = {}; ne[N - exp] = "That's how many times it would NOT happen. Expected = P × trials."; ne[fmt(N / pr[0])] = "Multiply the trials by the probability: " + N + " × " + pr[0] + "/" + pr[1] + ".";
  return q("Probability: the scale", "The probability that a penalty is saved is " + pr[0] + "/" + pr[1] + ". In " + N + " penalties, how many would you expect to be saved?", String(exp), [String(N - exp), fmt(N / pr[0]), String(exp + pr[0]), String(pr[1])],
    "Expected number = probability × number of trials = " + pr[0] + "/" + pr[1] + " × " + N + " = " + exp + ".", "",
    { notes: ne, steps: ["Expected frequency = P × number of trials.", N + " ÷ " + pr[1] + " = " + (N / pr[1]) + ".", (N / pr[1]) + " × " + pr[0] + " = " + exp + "."], tip: "Expected outcomes = probability × number of trials." });
};

/* --- Topic 5 · Probability: tree diagrams for two events (LI2) --- */
K.treeDiag = function (L) {
  var ctx = pick([["Kristan scores his first penalty", "he scores his second penalty"], ["Hollyend FC win on Saturday", "they win on Tuesday"], ["it rains on Saturday", "it rains on Sunday"], ["the first bus is late", "the second bus is late"]]);
  if (L === 3 && Math.random() < 0.5) {
    var r = rnd(3, 7), b = rnd(2, 6), n = r + b, repl = Math.random() < 0.5, num = repl ? r * r : r * (r - 1), den = repl ? n * n : n * (n - 1), ans = frac(num, den), nf = {};
    nf[frac(r * r, n * n)] = "The first counter isn't put back, so the second pick is out of " + (n - 1) + " with " + (r - 1) + " red left."; nf[frac(r, n)] = "That's just one pick. Multiply along the branches for two picks."; nf[frac(2 * r, n)] = "Multiply along the branches; don't add.";
    if (!repl) delete nf[ans];
    return q("Probability: tree diagrams", "A bag has " + r + " red and " + b + " blue counters. One is taken, " + (repl ? "put back" : "NOT put back") + ", then a second is taken. What is P(both red)? (simplest form)", ans,
      [frac(r * r, n * n), frac(r * (r - 1), n * n), frac(r, n), frac(2 * r, n * 2 + 1), frac(r * (r - 1), n * (n - 1))].filter(function (x) { return x !== ans; }),
      "P(red then red) = " + r + "/" + n + " × " + (repl ? r + "/" + n : (r - 1) + "/" + (n - 1)) + " = " + num + "/" + den + (ans !== num + "/" + den ? " = " + ans : "") + ".", "",
      { notes: repl ? { [frac(r * (r - 1), n * (n - 1))]: "It's put back, so the second pick is still " + r + "/" + n + "." } : nf,
        steps: ["First pick: P(red) = " + r + "/" + n + ".", repl ? "It's put back, so the second pick is still " + r + "/" + n + "." : "Not put back: now " + (r - 1) + " red out of " + (n - 1) + ", so " + (r - 1) + "/" + (n - 1) + ".", "Multiply along the branches: " + num + "/" + den + (ans !== num + "/" + den ? " = " + ans : "") + "."], tip: "Tree diagrams: multiply ALONG branches, add DOWN between the routes you want." });
  }
  var a = rnd(3, 9), c = rnd(2, 9), p1 = a / 10, p2 = c / 10, f = function (x) { return String(Math.round(x * 100) / 100); };
  var t = pick(L === 1 ? ["both", "neither"] : L === 2 ? ["both", "neither", "one"] : ["one", "atleast", "neither"]);
  var both = p1 * p2, neither = (1 - p1) * (1 - p2), one = p1 * (1 - p2) + (1 - p1) * p2, atl = 1 - neither, val, ask, steps;
  if (t === "both") { val = both; ask = "both happen"; steps = ["Follow the 'yes' branch twice.", "Multiply along it: " + f(p1) + " × " + f(p2) + " = " + f(both) + "."]; }
  if (t === "neither") { val = neither; ask = "neither happens"; steps = ["P(not first) = 1 − " + f(p1) + " = " + f(1 - p1) + "; P(not second) = 1 − " + f(p2) + " = " + f(1 - p2) + ".", "Multiply along the 'no, no' branch: " + f(1 - p1) + " × " + f(1 - p2) + " = " + f(neither) + "."]; }
  if (t === "one") { val = one; ask = "exactly one of them happens"; steps = ["Two routes work: yes-no and no-yes.", "Yes-no: " + f(p1) + " × " + f(1 - p2) + " = " + f(p1 * (1 - p2)) + ". No-yes: " + f(1 - p1) + " × " + f(p2) + " = " + f((1 - p1) * p2) + ".", "Add the routes: " + f(one) + "."]; }
  if (t === "atleast") { val = atl; ask = "at least one of them happens"; steps = ["The only route that fails is no-no: " + f(1 - p1) + " × " + f(1 - p2) + " = " + f(neither) + ".", "P(at least one) = 1 − " + f(neither) + " = " + f(atl) + "."]; }
  var nt = {}; nt[f(p1 + p2)] = "Don't add the two probabilities: for 'and' you multiply along the branches."; nt[f(both)] = t === "both" ? undefined : "That's P(both happen). Follow the branches that match the question.";
  nt[f(neither)] = t === "neither" ? undefined : "That's P(neither). Check which branches the question wants."; nt[f(p1 * (1 - p2))] = "That's only one route (yes then no). There's another: no then yes.";
  Object.keys(nt).forEach(function (k) { if (!nt[k]) delete nt[k]; });
  return q("Probability: tree diagrams", "P(" + ctx[0] + ") = " + f(p1) + " and, independently, P(" + ctx[1] + ") = " + f(p2) + ". Use a tree diagram to find the probability that " + ask + ".", f(val),
    [f(p1 + p2 > 1 ? p1 + p2 - 1 : p1 + p2), f(both), f(neither), f(one), f(atl), f(p1 * (1 - p2))].filter(function (x) { return x !== f(val); }),
    "Draw two sets of branches. " + steps.join(" "), "", { notes: nt, steps: steps, tip: "AND = multiply along a branch. OR = add the routes. At least one = 1 − P(none)." });
};

/* --- Topic 5 · Probability: two-way tables (LI3) --- */
K.twoWay = function (L) {
  var rows = pick([["Boys", "Girls"], ["Year 7", "Year 8"]]), cols = pick([["Football", "Basketball", "Swimming"], ["FIFA", "Fortnite", "Rocket League"], ["Walk", "Car", "Bus"]]);
  var g = [[rnd(4, 18), rnd(3, 15), rnd(2, 12)], [rnd(3, 15), rnd(4, 18), rnd(2, 12)]], rt = g.map(function (r) { return r[0] + r[1] + r[2]; }), ct = [0, 1, 2].map(function (j) { return g[0][j] + g[1][j]; }), T = rt[0] + rt[1];
  var hide = L >= 2 && Math.random() < 0.5, hr = rnd(0, 1), hc = rnd(0, 2);
  var cell = function (i, j) { return hide && i === hr && j === hc ? "?" : g[i][j]; };
  var html = '<table class="ft"><tr><th></th>' + cols.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "<th>Total</th></tr>" +
    [0, 1].map(function (i) { return "<tr><th>" + rows[i] + "</th>" + [0, 1, 2].map(function (j) { return "<td>" + cell(i, j) + "</td>"; }).join("") + "<td>" + rt[i] + "</td></tr>"; }).join("") +
    "<tr><th>Total</th>" + ct.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "<td>" + T + "</td></tr></table>";
  if (hide) {
    var v = g[hr][hc], nh = {}; nh[rt[hr] - v] = "That's the rest of the row. Subtract the other two cells from the row total, " + rt[hr] + "."; nh[ct[hc]] = "That's the column total. Take away the other " + rows[1 - hr] + " value.";
    return q("Probability: two-way tables", "The table shows " + rows.join(" and ") + " and their favourite choice. Find the missing number.", String(v), [String(rt[hr] - v), String(ct[hc]), String(v + 2), String(Math.abs(v - 3) || v + 4)],
      "Row total " + rt[hr] + " − the other two " + rows[hr] + " cells (" + [0, 1, 2].filter(function (j) { return j !== hc; }).map(function (j) { return g[hr][j]; }).join(" + ") + ") = " + v + ".", html,
      { notes: nh, steps: ["Look along the " + rows[hr] + " row: total " + rt[hr] + ".", "Add the known cells: " + [0, 1, 2].filter(function (j) { return j !== hc; }).map(function (j) { return g[hr][j]; }).join(" + ") + " = " + (rt[hr] - v) + ".", rt[hr] + " − " + (rt[hr] - v) + " = " + v + ". Check down the column: " + g[1 - hr][hc] + " + " + v + " = " + ct[hc] + " ✓."], tip: "Every row and column must add up to its total: use them to fill gaps." });
  }
  var i = rnd(0, 1), j = rnd(0, 2), cond = L === 3 && Math.random() < 0.6, num = g[i][j], den = cond ? rt[i] : T, ans = frac(num, den), nc = {};
  nc[frac(num, cond ? T : rt[i])] = cond ? "It's GIVEN they're " + rows[i] + ", so divide by the " + rows[i] + " total (" + rt[i] + "), not everyone." : "Pick from EVERYONE (" + T + "), not just the " + rows[i] + ".";
  nc[frac(num, ct[j])] = "Divide by " + (cond ? "the " + rows[i] + " total (" + rt[i] + ")" : "the grand total (" + T + ")") + ", not the " + cols[j] + " column total.";
  return q("Probability: two-way tables", cond ? "A student is picked at random from the " + rows[i] + ". What is the probability their choice is " + cols[j] + "? (simplest form)" : "One student is picked at random from the whole table. What is P(" + rows[i] + " AND " + cols[j] + ")? (simplest form)", ans,
    [frac(num, cond ? T : rt[i]), frac(num, ct[j]), frac(ct[j], T), frac(rt[i], T), frac(num + 1, den), frac(Math.max(1, num - 1), den), frac(num, den + 2)].filter(function (x) { return x !== ans; }),
    "P = " + num + "/" + den + (ans !== num + "/" + den ? " = " + ans : "") + ": " + num + " " + rows[i] + " chose " + cols[j] + ", out of " + (cond ? rt[i] + " " + rows[i] : T + " students") + ".", html,
    { notes: nc, steps: ["Find the cell where " + rows[i] + " meets " + cols[j] + ": " + num + ".", cond ? "Only the " + rows[i] + " count, so the bottom is their total: " + rt[i] + "." : "Anyone could be picked, so the bottom is the grand total: " + T + ".", "P = " + num + "/" + den + (ans !== num + "/" + den ? " = " + ans : "") + "."], tip: "Top = the cell you want. Bottom = whoever you're choosing from." });
};

/* --- Topic 5 · Probability: experimental probability & relative frequency (LI4) --- */
K.relFreq = function (L) {
  var t = pick(L === 1 ? ["rf", "rf", "fair"] : L === 2 ? ["rf", "expect", "fair"] : ["expect", "fair", "best"]);
  if (t === "rf") {
    var n = pick([20, 25, 40, 50, 80, 100, 200]), k = rnd(1, Math.floor(n * 0.7)), ans = frac(k, n), nr = {}; nr[frac(n - k, n)] = "That's how often it DIDN'T happen."; nr[k + "/" + (n - k)] = "Divide by ALL the trials (" + n + "), not just the others.";
    var ctx = pick(["a drawing pin landed point up", "Kristan's free kick hit the target", "the spinner landed on red", "the toast landed butter-side down"]);
    return q("Probability: experimental", "In " + n + " trials, " + ctx + " " + k + " times. What is the relative frequency? (simplest form)", ans, [frac(n - k, n), k + "/" + (n - k), frac(k, n + 10), frac(k + 1, n)],
      "Relative frequency = times it happened ÷ total trials = " + k + "/" + n + (ans !== k + "/" + n ? " = " + ans : "") + ".", "",
      { notes: nr, steps: ["Count the successes: " + k + ".", "Count all the trials: " + n + ".", "Relative frequency = " + k + "/" + n + (ans !== k + "/" + n ? " = " + ans : "") + "."], tip: "Relative frequency = successes ÷ trials. More trials = a better estimate." });
  }
  if (t === "expect") {
    var tr = pick([20, 40, 50]), s = rnd(2, Math.floor(tr / 2)), fut = tr * rnd(3, 10), e = fut * s / tr, nx = {}; nx[fut - e] = "That's how many times it would NOT happen."; nx[s] = "That was in the first " + tr + " trials. Scale it up to " + fut + ".";
    return q("Probability: experimental", "A biased dice landed on 6 in " + s + " out of " + tr + " rolls. Estimate how many 6s you'd get in " + fut + " rolls.", fmt(e), [fmt(fut - e), String(s), fmt(fut / 6), fmt(e + s)],
      "Estimated P(6) = " + s + "/" + tr + ". Expected 6s = " + s + "/" + tr + " × " + fut + " = " + fmt(e) + ".", "",
      { notes: nx, steps: ["Relative frequency of a 6: " + s + "/" + tr + ".", "Use it as the probability.", s + "/" + tr + " × " + fut + " = " + fmt(e) + "."], tip: "Expected = relative frequency × new number of trials. Don't use 1/6: this dice is biased!" });
  }
  if (t === "fair") {
    var N = pick([60, 120, 300, 600]), six = Math.round(N / 6 * pick([1, 1.9, 2.4])), biased = six > N / 6 * 1.5;
    return q("Probability: experimental", "A dice is rolled " + N + " times and lands on 6 " + six + " times. Does it look biased?", biased ? "Yes: you'd expect about " + N / 6 + " sixes, and " + six + " is far more" : "No: you'd expect about " + N / 6 + " sixes, and " + six + " is close",
      [biased ? "No: " + six + " sixes is about right" : "Yes: it should be exactly " + N / 6, "You can't tell anything from " + N + " rolls", biased ? "Yes, because 6 should never come up that often in any dice" : "Yes, because it's not exactly " + N / 6],
      "Expected for a fair dice: " + N + " × 1/6 = " + N / 6 + ". " + (biased ? six + " is much higher, so it looks biased." : six + " is close to that; small differences are normal."), "",
      { steps: ["Expected 6s if fair: " + N + " ÷ 6 = " + N / 6 + ".", "Compare: observed " + six + ".", biased ? "Far more than expected → probably biased." : "Close to expected → no evidence of bias. Results never match exactly."], tip: "Fair doesn't mean exact: compare with the expected number and look for a BIG difference." });
  }
  var a = rnd(5, 15), A = 20, b = rnd(30, 70), B = 100, ra = a / A, rb = b / B;
  if (Math.abs(ra - rb) < 0.02) { b = b > 50 ? b - 7 : b + 7; rb = b / B; }
  return q("Probability: experimental", "Amir flipped a drawing pin " + A + " times: " + a + " landed point up. Beth flipped it " + B + " times: " + b + " landed point up. Whose estimate of P(point up) is more reliable, and what is it?", "Beth's: " + fmt(rb), ["Amir's: " + fmt(ra), "Amir's: " + fmt(rb), "Both are equally reliable: " + fmt((ra + rb) / 2), "Beth's: " + fmt(ra)],
    "More trials give a more reliable estimate. Beth did " + B + ", so P ≈ " + b + "/" + B + " = " + fmt(rb) + ". (Combining both, " + (a + b) + "/" + (A + B) + ", is even better.)", "",
    { notes: { ["Amir's: " + fmt(ra)]: "Amir only did " + A + " trials. More trials = more reliable." }, steps: ["Compare the number of trials: " + A + " vs " + B + ".", "More trials → more reliable relative frequency.", "Beth: " + b + " ÷ " + B + " = " + fmt(rb) + "."], tip: "The more trials, the more you can trust the relative frequency." });
};

/* --- Topic 1 · LI6: equations with algebraic fractions that lead to x² --- */
K.algFracQuad = function (L) {
  var a = rnd(3, 12), t = pick(L === 1 ? ["div"] : L === 2 ? ["div", "plus"] : ["plus", "cross", "cross"]), prompt, steps, nt = {};
  if (t === "div") { var k = pick([2, 3, 4, 5]), m = a * a / k; if (m !== Math.round(m)) { k = 1; } m = a * a / k; prompt = (k === 1 ? "x²" : "x² / " + k) + " = " + m; steps = [k === 1 ? "Already x² = " + m + "." : "Multiply both sides by " + k + ": x² = " + (a * a) + ".", "Square root both sides: x = ±√" + (a * a) + ".", "x = " + a + " or x = −" + a + "."]; }
  if (t === "plus") { var c = rnd(1, 20), k2 = pick([2, 3, 4]), r = (a * a + c); if (r % k2) { c += k2 - (r % k2); r = a * a + c; } prompt = "(x² + " + c + ") / " + k2 + " = " + (r / k2); steps = ["Multiply both sides by " + k2 + ": x² + " + c + " = " + r + ".", "Subtract " + c + ": x² = " + (a * a) + ".", "Square root: x = ±" + a + "."]; nt["x = ±" + Math.round(Math.sqrt(Math.max(1, r / k2 - c)) * 100) / 100] = "Multiply by " + k2 + " BEFORE you subtract " + c + "."; }
  if (t === "cross") { var p = pick([1, 2, 3, 4, 6]); while ((a * a) % p) p = pick([1, 2, 3, 4]); var q2 = a * a / p; prompt = p + " / x = x / " + q2; steps = ["Cross-multiply: x × x = " + p + " × " + q2 + ".", "x² = " + (a * a) + ".", "Square root: x = ±" + a + "."]; nt["x = " + (p + q2)] = "Cross-multiply (x × x = " + p + " × " + q2 + "), don't add."; }
  nt["x = " + a] = "Nearly! x² has TWO square roots: " + a + " and −" + a + ". Write x = ±" + a + "."; nt["x = ±" + a * a] = "You stopped at x² = " + a * a + ". Square root to get x."; nt["x = ±" + a * 2] = "Square root, don't halve: √" + a * a + " = " + a + ".";
  return q("Equations: algebraic fractions", "Solve " + prompt, "x = ±" + a, ["x = " + a, "x = ±" + a * a, "x = ±" + a * 2, "x = ±" + (a + 1)].concat(Object.keys(nt).filter(function (z) { return z !== "x = ±" + a; })),
    "Clear the fraction, get x² on its own, then square root: x = ±" + a + ".", "", { notes: nt, steps: steps, tip: "x² = n has two answers: +√n and −√n." });
};

/* ===================== Revision topics for the new question sets ===================== */
REVISION.millie = REVISION.millie.concat([
  { id: "sq-cube", title: "Square & cube numbers", subject: "Maths", covered: "Multiplication & division", gens: ["squareCube"] },
  { id: "x10", title: "× and ÷ by 10, 100 and 1000", subject: "Maths", covered: "Multiplication & division", gens: ["mulDiv10", "powersTen"] },
  { id: "written-mult", title: "Written multiplication", subject: "Maths", covered: "Multiplication & division", gens: ["multiply"] },
  { id: "short-div", title: "Short division & remainders", subject: "Maths", covered: "Multiplication & division", gens: ["shortDiv"] },
  { id: "fdp", title: "Fractions, decimals & percentages", subject: "Maths", covered: "Decimals & percentages", gens: ["fdp", "decimals"] },
  { id: "fractions", title: "Equivalent fractions & mixed numbers", subject: "Maths", covered: "Fractions", gens: ["fractions"] },
  { id: "time", title: "Converting units of time", subject: "Maths", covered: "Measurement · Week 9 homework", gens: ["timeConv", "timeTable"] },
  { id: "time-24h", title: "12- and 24-hour times & durations", subject: "Maths", covered: "Week 9 homework · 9 Nov (day-out timetable)", gens: ["timeTable"] },
  { id: "measures", title: "Converting length, mass & capacity", subject: "Maths", covered: "Measurement", gens: ["unitConv"] },
  { id: "perim-area", title: "Perimeter & area", subject: "Maths", covered: "Measurement", gens: ["perimArea"] },
  { id: "angles", title: "Angles", subject: "Maths", covered: "Shape", gens: ["angles"] },
  { id: "negatives", title: "Negative numbers", subject: "Maths", covered: "Number & place value", gens: ["negatives"] },
  { id: "figurative", title: "Similes, metaphors & personification", subject: "English", covered: "Kensuke's Kingdom", gens: ["figurative"] },
  { id: "grammar5", title: "Grammar: clauses, pronouns, prefixes & modal verbs", subject: "English", covered: "Year 5 grammar · Week 9 homework", gens: ["grammar5", "grammar"] },
  { id: "earth-moon", title: "Earth, Sun & Moon", subject: "Science", covered: "Earth & Space", gens: ["earthMoon", "space"] },
  { id: "changes", title: "Reversible & irreversible changes", subject: "Science", covered: "Properties & changes of materials", gens: ["changes", "mixtures"] },
  { id: "forces", title: "Forces", subject: "Science", covered: "Forces", gens: ["forces"] },
  { id: "life-cycles", title: "Life cycles & growing up", subject: "Science", covered: "Living things", gens: ["lifeCycles"] }
]);
REVISION.kristan = REVISION.kristan.concat([
  { id: "eq-both", title: "Equations: brackets, fractions & x on both sides", subject: "Maths", covered: "Topic 1 · Linear equations", gens: ["eqBoth", "solveEq"] },
  { id: "calc", title: "Calculator skills & BIDMAS", subject: "Maths", covered: "Topic 2 · Calculators", gens: ["calcOrder"] },
  { id: "percent", title: "Percentage change, multipliers & reverse %", subject: "Maths", covered: "Topic 3 · Percentages · Dr Frost", gens: ["pctMult", "pctChangeNC"] },
  { id: "grouped", title: "Grouped data: mean, modal & median class, range", subject: "Maths", covered: "Topic 4 · Statistics · Dr Frost revision 16 Nov", gens: ["grouped", "groupedClass", "groupedClass", "freqMean", "grouped"] },
  { id: "sample-space", title: "Sample spaces & two events", subject: "Maths", covered: "Topic 5 · Probability · Dr Frost revision 16 Nov", gens: ["sampleSpace", "probability", "sampleProduct", "sampleProduct"] },
  { id: "expand-factor", title: "Expanding, factorising & quadratics", subject: "Maths", covered: "Topic 6 · Algebraic manipulation", gens: ["expandFactor", "simplify"] },
  { id: "acids", title: "7F Acids & alkalis", subject: "Science", covered: "7F Acids and alkalis", gens: ["acids"] },
  { id: "fluids", title: "8I Fluids: density, pressure & floating", subject: "Science", covered: "8I Fluids", gens: ["fluids"] },
  { id: "metals", title: "8G Metals & their uses", subject: "Science", covered: "8G Metals", gens: ["metals"] },
  { id: "gothic", title: "Gothic fiction", subject: "English", covered: "Gothic fiction unit", gens: ["gothic", "en:foreshadowing", "en:ominous", "en:desolate", "en:atmosphere", "en:melancholy"] },
  { id: "tempest", title: "The Tempest", subject: "English", covered: "Shakespeare: The Tempest", gens: ["tempest"] },
  { id: "fr-futur", title: "French: futur proche (aller + infinitive)", subject: "French", covered: "Free time & plans", gens: ["futurProche", "fr:vais", "fr:vas", "fr:va", "fr:allons", "fr:allez", "fr:vont"] },
  { id: "fr-weekend", title: "French: the weekend in the perfect tense, opinions & time phrases", subject: "French", covered: "Vocab quiz · Mon 16 Nov",
    gens: ["fr:danse", "fr:joue", "fr:mange", "fr:regarde-pp", "fr:alle", "fr:ville", "fr:fete", "fr:etait", "fr:genial", "fr:sympa", "fr:ennuyeux", "fr:nul", "fr:desastre", "fr:hier", "fr:hier-soir", "fr:dernier", "fr:derniere", "fr:habitude", "fr:normalement", "fr:jours", "fr:soirs", "fr:demain", "fr:ce-soir", "fr:prochain", "fr:prochaine"] },
  { id: "alg-frac", title: "Equations with algebraic fractions & x²", subject: "Maths", covered: "Topic 1 · LI6 (maths class flow, 13 Nov)", gens: ["algFracQuad"] },
  { id: "prob-basics", title: "Probability scale, P(not) & expected outcomes", subject: "Maths", covered: "Topic 5 · LI1 (maths class flow, 13 Nov)", gens: ["probScale", "probScale", "probability"] },
  { id: "tree-diagrams", title: "Tree diagrams: AND, OR, with & without replacement", subject: "Maths", covered: "Topic 5 · LI2 (maths class flow, 13 Nov)", gens: ["treeDiag"] },
  { id: "two-way", title: "Two-way tables & probability", subject: "Maths", covered: "Topic 5 · LI3 (maths class flow, 13 Nov)", gens: ["twoWay"] },
  { id: "exp-prob", title: "Experimental probability & relative frequency", subject: "Maths", covered: "Topic 5 · LI4 (maths class flow, 13 Nov)", gens: ["relFreq"] },
  { id: "poly-angles", title: "Polygons: interior & exterior angles", subject: "Maths", covered: "Topic 6 · Polygons · Dr Frost Y8 Polygons, 24 Nov", gens: ["polyInterior", "polyExterior", "polyInterior"] },
  { id: "poly-props", title: "Polygons: regular, irregular, symmetry & congruence", subject: "Maths", covered: "Topic 6 · Polygons, LI1 & LI4 (maths class flow, 13 Nov)", gens: ["polyProps"] }
]);

/* ===================== Week of 23 Nov 2026 ===================== */
/* Bank question with worked steps: a "how to think about it" line, then the explanation for this item. */
function bqs(topic, bank, tip, how) { var s = pick(bank); return q(topic, s[0], s[1], s[2], s[3], "", { notes: s[4] || {}, tip: tip, steps: [how, s[3]] }); }
/* --- Millie · Maths: mixed numbers with tenths and hundredths as decimals (Week 11 homework) --- */
M.mixedDec = function (L) {
  var w = rnd(1, 9), kind = pick(L === 1 ? ["t", "t", "h"] : L === 2 ? ["t", "h", "h", "h0"] : ["h", "h0", "h0", "back"]);
  if (kind === "t") {
    var n = rnd(1, 9), ans = w + "." + n, nt = {};
    nt[w + ".0" + n] = n + "/10 is " + n + " TENTHS, so the " + n + " goes straight after the point: " + ans + ".";
    nt["0." + w + n] = "The whole number " + w + " stays in front of the point.";
    return q("Mixed numbers & decimals", "Write " + w + " " + n + "/10 as a decimal.", ans, [w + ".0" + n, "0." + w + n, n + "." + w, String(w + n)].concat(Object.keys(nt)),
      w + " " + n + "/10 = " + w + " ones and " + n + " tenths = " + ans + ".", "",
      { notes: nt, steps: ["The whole number " + w + " goes before the decimal point.", n + "/10 means " + n + " tenths, and tenths go in the first place after the point.", "So " + w + " " + n + "/10 = " + ans + "."], tip: "Tenths: 1 place after the point. Hundredths: 2 places." });
  }
  if (kind === "h") {
    var h = rnd(11, 99); while (h % 10 === 0) h = rnd(11, 99);
    var a2 = w + "." + h, n2 = {}, wrongAdd = fmt(w + h / 10);
    n2[wrongAdd] = h + "/100 is " + h + " HUNDREDTHS (0." + h + "), not " + h + " tenths.";
    n2[w + ".0" + h] = "Hundredths fill TWO places after the point: " + a2 + ".";
    return q("Mixed numbers & decimals", "Write " + w + " " + h + "/100 as a decimal.", a2, [wrongAdd, w + ".0" + h, w + h + "." + "0", "0." + w + h].concat(Object.keys(n2)),
      w + " " + h + "/100 = " + w + " + 0." + h + " = " + a2 + ".", "",
      { notes: n2, steps: ["The whole number " + w + " goes before the point.", h + "/100 = " + Math.floor(h / 10) + " tenths and " + (h % 10) + " hundredths = 0." + h + ".", "Put them together: " + a2 + "."], tip: "Out of 100 → two digits after the point." });
  }
  if (kind === "h0") {
    var u = rnd(1, 9), a3 = w + ".0" + u, n3 = {};
    n3[w + "." + u] = "Careful! " + u + "/100 is " + u + " HUNDREDTHS, so it needs a 0 in the tenths place: " + a3 + ". (" + w + "." + u + " would be " + u + "/10.)";
    n3[w + ".00" + u] = "That's " + u + " thousandths. Hundredths need just two places: " + a3 + ".";
    return q("Mixed numbers & decimals", "Write " + w + " " + u + "/100 as a decimal.", a3, [w + "." + u, w + ".00" + u, (w * 10 + u) + "." + "0", u + "." + w].concat(Object.keys(n3)),
      u + "/100 is " + u + " hundredths and 0 tenths, so " + w + " " + u + "/100 = " + a3 + ".", "",
      { notes: n3, steps: [u + "/100 has no tenths, so write a 0 in the tenths place.", "The " + u + " goes in the hundredths place (2nd after the point).", w + " " + u + "/100 = " + a3 + "."], tip: "Check: 1 9/100 = 1.09, not 1.9. A single-digit hundredth needs a 0 placeholder." });
  }
  var t = rnd(0, 9), hh = rnd(1, 9), dec = w + "." + t + hh, num = t * 10 + hh, a4 = w + " " + num + "/100", n4 = {};
  n4[w + " " + num + "/10"] = "Two digits after the point means hundredths, so the bottom number is 100.";
  n4[(w * 100 + num) + "/10"] = "Keep the whole number " + w + " separate; the decimal part is " + num + "/100.";
  return q("Mixed numbers & decimals", "Write " + dec + " as a mixed number.", a4, [w + " " + num + "/10", (w + 1) + " " + num + "/100", (w * 100 + num) + "/10", w + " " + hh + "/100"].filter(function (x) { return x !== a4; }),
    dec + " = " + w + " ones and " + num + " hundredths = " + a4 + ".", "",
    { notes: n4, steps: ["The whole number is " + w + ".", "There are two digits after the point: " + t + "" + hh + " hundredths.", dec + " = " + a4 + "."], tip: "Count the decimal places: 1 → tenths, 2 → hundredths." });
};

/* --- Millie · Maths: introduction to percentages (CENTURY Maths – Fractions) --- */
M.percentIntro = function (L) {
  var kind = pick(L === 1 ? ["grid", "over100", "rest"] : ["grid", "over100", "rest", "of", "of"]);
  if (kind === "grid") {
    var n = rnd(3, 97), nt = {}; nt[(100 - n) + "%"] = "That's the part NOT shaded. Count the shaded squares."; nt[(n / 10) + "%"] = "Per cent means out of 100, and the grid has 100 squares, so " + n + " squares = " + n + "%.";
    return q("Percentages", "A 10 × 10 grid has " + n + " squares shaded. What percentage is shaded?", n + "%", [(100 - n) + "%", (n / 10) + "%", (n + 10) + "%"],
      "The grid has 100 squares. " + n + " out of 100 = " + n + "%.", "", { notes: nt, steps: ["Per cent means 'out of 100'.", "The grid has 10 × 10 = 100 squares.", n + " out of 100 shaded = " + n + "%."], tip: "Per cent = out of 100. 100% is the whole thing." });
  }
  if (kind === "over100") {
    var m = rnd(1, 99), n2 = {}; n2["0." + m + "%"] = "Write the top number with a % sign: " + m + "/100 = " + m + "%.";
    return q("Percentages", "Write " + m + "/100 as a percentage.", m + "%", ["0." + m + "%", (100 - m) + "%", (m * 10) + "%"],
      m + "/100 means " + m + " out of 100, which is " + m + "%.", "", { notes: n2, steps: ["A fraction out of 100 is already a percentage.", m + "/100 = " + m + "%."], tip: "Out of 100? Just write the top number and add %." });
  }
  if (kind === "rest") {
    var p = pick([10, 15, 20, 25, 30, 35, 40, 45, 55, 60, 65, 70, 75, 80, 85, 90]), ctx = pick(["of the class walk to school", "of the cake has been eaten", "of the planet is covered in water", "of the tickets are sold"]);
    return q("Percentages", p + "% " + ctx + ". What percentage is left over?", (100 - p) + "%", [p + "%", (100 - p + 10) + "%", (50 - p / 2) + "%"].filter(function (x) { return x !== (100 - p) + "%"; }),
      "The whole is 100%. 100% − " + p + "% = " + (100 - p) + "%.", "", { notes: { [p + "%"]: "That's the part that IS taken. The rest is 100% − " + p + "%." }, steps: ["The whole thing is 100%.", "Take away " + p + "%: 100 − " + p + " = " + (100 - p) + ".", "So " + (100 - p) + "% is left."], tip: "The parts always add up to 100%." });
  }
  var pc = pick([50, 25, 10, 75, 20]), base = pc === 75 || pc === 25 ? pick([40, 80, 100, 200, 120]) : pick([30, 50, 60, 80, 120, 200, 300]), val = base * pc / 100, n5 = {};
  n5[String(base - val)] = "That's what's LEFT after taking " + pc + "%. The question asks for " + pc + "% of " + base + ".";
  n5[String(base / pc)] = "Don't divide by " + pc + ". " + pc + "% means " + pc + " out of 100.";
  var how = { 50: "half: ÷ 2", 25: "a quarter: ÷ 4", 10: "a tenth: ÷ 10", 75: "three quarters: ÷ 4, then × 3", 20: "a fifth: ÷ 5" }[pc];
  return q("Percentages", "What is " + pc + "% of " + base + "?", val, [base - val, base / pc, val * 2, val + 10].filter(function (x) { return x !== val; }),
    pc + "% is " + how + ". " + pc + "% of " + base + " = " + val + ".", "", { notes: n5, steps: [pc + "% = " + how + ".", "Work it out: " + pc + "% of " + base + " = " + val + "."], tip: "50% = half, 25% = quarter, 10% = ÷ 10, 75% = three quarters." });
};

/* --- Millie · English: modal verbs (Week 11 homework) --- */
var MODALGAP = [
  ["Which modal verb shows it is CERTAIN?\n“The sun ___ rise tomorrow morning.”", "will", ["might", "could", "may"], "‘Will’ shows something is certain to happen. ‘Might’, ‘could’ and ‘may’ only show it's possible.", { might: "‘Might’ means it's only possible. The sun is certain to rise!" }],
  ["Which modal verb shows something is only POSSIBLE?\n“Take an umbrella, it ___ rain later.”", "might", ["must", "will", "shall"], "‘Might’ shows it's possible but not certain, which is why you take an umbrella just in case.", { will: "‘Will’ would mean it's certain to rain." }],
  ["Which modal verb tells someone NOT to do something?\n“You ___ cross the road without looking.”", "shouldn't", ["should", "will", "can"], "‘Shouldn't’ (should not) tells you something isn't a sensible or right thing to do.", { should: "That would mean you OUGHT to cross without looking!" }],
  ["Which modal verb shows ABILITY?\n“Penguins ___ swim, but they can't fly.”", "can", ["mustn't", "shouldn't", "won't"], "‘Can’ shows someone or something is able to do it.", {}],
  ["Which modal verb shows someone is NOT ABLE to do something?\n“The baby is too young; she ___ walk yet.”", "can't", ["can", "will", "should"], "‘Can't’ (cannot) shows she isn't able to walk yet.", { can: "‘Can’ would mean she IS able to walk." }],
  ["Which modal verb gives ADVICE?\n“You look tired. You ___ go to bed early.”", "should", ["mightn't", "can't", "won't"], "‘Should’ gives advice: it's the sensible thing to do.", {}],
  ["Which sentence shows the speaker is LEAST certain?", "It might snow tonight.", ["It will snow tonight.", "It is going to snow tonight.", "It must be snowing."], "‘Might’ shows the lowest certainty here. ‘Will’ and ‘must’ sound sure.", {}],
  ["Which word is NOT a modal verb?", "jumped", ["could", "must", "shall"], "Modal verbs (can, could, may, might, must, shall, should, will, would) go before another verb. ‘Jumped’ is an ordinary past-tense verb.", {}],
  ["Which modal verb best REASSURES someone?\n“Don't worry, the dog ___ bite you; he's very friendly.”", "won't", ["might", "will", "must"], "‘Won't’ (will not) says it is certain NOT to happen, so it reassures.", { might: "‘Might’ would mean the dog could bite you: not very reassuring!" }],
  ["Which modal verb shows a RULE you have to follow?\n“All visitors ___ sign in at reception.”", "must", ["might", "could", "may"], "‘Must’ shows something is necessary: a rule.", {}],
  ["Which modal verb makes a POLITE request?\n“___ I borrow your pencil, please?”", "May", ["Must", "Will", "Should"], "‘May I…?’ is a polite way to ask permission.", {}],
  ["What does the modal verb show?\n“You must wear your seat belt.”", "it is necessary", ["it is only possible", "it happened in the past", "it is a question"], "‘Must’ shows that something is necessary: you have no choice.", {}]
];
M.modalGap = function () { return bqs("Modal verbs", MODALGAP, "Certain: will, must. Possible: might, may, could. Able: can. Advice: should. Not allowed: mustn't, shouldn't.", "First decide what the sentence needs: certainty, possibility, ability, advice, a rule or permission. Then pick the modal verb that shows it."); };

/* --- Millie · English: direct and indirect (reported) speech (Week 11 homework) --- */
var SPEECH = [
  ["Which sentence is direct speech?", "“I'm hungry,” said Tom.", ["Tom said that he was hungry.", "Tom was very hungry.", "Tom asked if there was any food."], "Direct speech shows the exact words someone said, inside inverted commas.", { "Tom said that he was hungry.": "That's indirect (reported) speech: it reports what Tom said without his exact words." }],
  ["Which sentence is indirect (reported) speech?", "Mia said that she loved Mars.", ["“I love Mars,” said Mia.", "“Do you love Mars?” asked Mia.", "“Mars is amazing!” shouted Mia."], "Reported speech tells us what someone said without their exact words, and has no inverted commas.", {}],
  ["Change it to reported speech:\n“I am tired,” said Sam.", "Sam said that he was tired.", ["Sam said that I am tired.", "“Sam was tired,” said Sam.", "Sam said, “he is tired.”"], "In reported speech, ‘I’ becomes ‘he’ or ‘she’ and ‘am’ moves back to ‘was’.", { "Sam said that I am tired.": "‘I’ would mean YOU are tired. Change it to ‘he’." }],
  ["Which sentence is punctuated correctly?", "“We landed on Mars!” shouted the astronaut.", ["“We landed on Mars! shouted the astronaut.”", "We landed “on Mars!” shouted the astronaut.", "“We landed on Mars!” “shouted the astronaut.”"], "Only the spoken words go inside the inverted commas, with the ! inside too.", {}],
  ["What goes in the gap?\n“Pass me the map___” said Dad.", "a comma", ["a full stop", "nothing", "a colon"], "When the sentence carries on with ‘said Dad’, the spoken words end with a comma inside the inverted commas.", { "a full stop": "A full stop would end the sentence, but it carries on: ‘said Dad’." }],
  ["In reported speech, which word often comes after ‘said’?", "that", ["but", "because", "then"], "We often write ‘said that…’: Mia said that she was cold.", {}],
  ["Change it to reported speech:\n“I will finish it tomorrow,” said Ella.", "Ella said that she would finish it the next day.", ["Ella said that I will finish it tomorrow.", "Ella said that she will finished it.", "Ella said, “she would finish it.”"], "‘I’ becomes ‘she’, ‘will’ becomes ‘would’, and ‘tomorrow’ becomes ‘the next day’.", {}],
  ["Which sentence is punctuated correctly?", "“Where is the rover?” asked Leo.", ["“Where is the rover,” asked Leo?", "“Where is the rover?” Asked Leo.", "Where is the rover? “asked Leo.”"], "The question mark goes inside the inverted commas, and ‘asked’ needs no capital letter.", {}],
  ["When a new person starts speaking in a story, you should…", "start a new line", ["use a semicolon", "carry on the same line", "write it in capitals"], "New speaker, new line. It makes conversations easy to follow.", {}],
  ["Which sentence does NOT need inverted commas?", "The captain told us that the ship was ready.", ["Hurry up! yelled the captain.", "The ship is ready, said the captain.", "Can we go now? asked Ali."], "Reported speech doesn't use the speaker's exact words, so it needs no inverted commas. The others are direct speech with the inverted commas missing.", {}],
  ["Turn it into direct speech:\nJo asked if she could come.", "“Can I come?” asked Jo.", ["“Can she come?” asked Jo.", "Jo asked “if she could come.”", "“Can I come.” asked Jo."], "Use Jo's own words: she'd say ‘Can I come?’, and it's a question, so it needs a question mark.", {}],
  ["Which words are the reporting clause?\n“Look at the stars,” whispered Gran.", "whispered Gran", ["Look at the stars", "Look", "the stars"], "The reporting clause tells us who spoke and how: ‘whispered Gran’.", { "Look at the stars": "Those are the spoken words." }]
];
M.speech = function () { return bqs("Direct & reported speech", SPEECH, "Direct speech: exact words in “inverted commas”. Reported speech: ‘said that…’, no inverted commas.", "Ask: are these the speaker's EXACT words (direct, inside inverted commas) or a report of what they said (reported, often with ‘that’)?"); };

/* --- Millie · Science: phases of the Moon (class, 13 Nov newsletter) --- */
var MOONPHASES = [
  ["Why does the Moon seem to change shape?", "We see different amounts of its sunlit half as it orbits Earth.", ["Earth's shadow covers part of it every night.", "The Moon really changes shape.", "Clouds cover part of it."], "The Sun always lights half of the Moon. As the Moon orbits Earth, we see more or less of that lit half.", { "Earth's shadow covers part of it every night.": "Earth's shadow only falls on the Moon during an eclipse, which is rare." }],
  ["How long does a full cycle of Moon phases take?", "about 29½ days", ["about 7 days", "about 24 hours", "about 365 days"], "From one new moon to the next takes about 29½ days, roughly a month.", {}],
  ["What is it called when we can't see the Moon at all?", "new moon", ["full moon", "half moon", "gibbous moon"], "At new moon, the lit half faces away from us.", {}],
  ["What is it called when we see the whole bright face of the Moon?", "full moon", ["new moon", "crescent moon", "first quarter"], "At full moon, we see all of the Moon's sunlit half.", {}],
  ["What does ‘waxing’ mean?", "the lit part is getting bigger", ["the lit part is getting smaller", "the Moon is getting closer", "the Moon is spinning faster"], "Waxing = growing. Between new moon and full moon, the Moon is waxing.", {}],
  ["What does ‘waning’ mean?", "the lit part is getting smaller", ["the lit part is getting bigger", "the Moon is moving away", "the Moon has stopped"], "Waning = shrinking. Between full moon and new moon, the Moon is waning.", {}],
  ["What does ‘gibbous’ mean?", "more than half lit, but not full", ["less than half lit", "exactly half lit", "completely dark"], "A gibbous moon is bulging: more than half, less than full.", {}],
  ["What is a crescent moon?", "a thin, curved sliver of light", ["a completely round, bright moon", "exactly half a circle", "a moon we can't see"], "A crescent is the thin curved shape just after a new moon, or just before one.", {}],
  ["Which phase comes straight after a new moon?", "waxing crescent", ["waning crescent", "full moon", "waning gibbous"], "After new moon, a thin sliver appears and grows: waxing crescent.", {}],
  ["Which phase comes straight after a full moon?", "waning gibbous", ["waxing gibbous", "new moon", "waxing crescent"], "After full moon, the lit part starts to shrink: waning gibbous.", {}],
  ["How much of the Moon is lit by the Sun at any one time?", "half of it", ["all of it", "none of it", "a quarter of it"], "The Sun always lights the half of the Moon facing it, just like day on Earth.", {}],
  ["About how long after a new moon is the full moon?", "about 2 weeks", ["about 1 day", "about 2 months", "about 6 months"], "Half of the 29½-day cycle is about 15 days: roughly 2 weeks.", {}]
];
M.moonPhases = function () { return bqs("Phases of the Moon", MOONPHASES, "New → waxing crescent → first quarter → waxing gibbous → full → waning gibbous → last quarter → waning crescent → new.", "Picture the Sun lighting half of the Moon as it travels round the Earth: how much of that lit half can we see?"); };

/* --- Kristan · Maths: sample space of products, including negatives (Dr Frost 249c–d) --- */
K.sampleProduct = function (L) {
  var sets = [[-3, -1, 2, 4], [-2, 1, 3, 5], [-4, -2, 1, 3], [-5, -1, 2, 3]], sp = pick(sets), die = [1, 2, 3, 4], prods = [];
  sp.forEach(function (a) { die.forEach(function (b) { prods.push(a * b); }); });
  var N = prods.length, kind = pick(L === 1 ? ["neg", "pos"] : ["neg", "atleast", "atleast", "exact"]), cond, count, label;
  if (kind === "neg" || kind === "pos") { var neg = kind === "neg"; count = prods.filter(function (x) { return neg ? x < 0 : x > 0; }).length; label = "the product is " + (neg ? "negative" : "positive"); }
  else if (kind === "atleast") { var k = pick(prods.filter(function (x) { return x < 0; })); count = prods.filter(function (x) { return x >= k; }).length; label = "the product is " + k + " or higher"; }
  else { var e = pick(prods.filter(function (x) { return x > 0; })); count = prods.filter(function (x) { return x === e; }).length; label = "the product is exactly " + e; }
  var ans = frac(count, N), nt = {};
  nt[String(count)] = "That's how many outcomes work, but a probability is a fraction: " + count + " out of " + N + ".";
  nt[frac(count, 8)] = "The spinner has 4 sections and the dice 4 faces: 4 × 4 = 16 outcomes, not 4 + 4 = 8.";
  nt[frac(N - count, N)] = "That's the probability it does NOT happen. Count the outcomes where " + label + ".";
  var rows = sp.map(function (a) { return a + ": " + die.map(function (b) { return a * b; }).join(", "); });
  return q("Probability: two events", "A spinner has sections " + sp.join(", ") + ". A four-sided dice has faces 1 to 4. Both are used and the two numbers MULTIPLIED. What is P(" + label + ")?",
    ans, [String(count), frac(count, 8), frac(N - count, N), frac(Math.max(1, count - 1), N), frac(count + 1, N)].filter(function (x) { return x !== ans; }),
    "Draw the 4 × 4 sample space of products: " + count + " of the " + N + " outcomes have " + label.replace("the product is ", "a product ") + ", so P = " + count + "/" + N + (ans !== count + "/" + N ? " = " + ans : "") + ".", "",
    { notes: nt, steps: ["Outcomes: 4 spinner sections × 4 faces = " + N + ".", "Products by spinner number → " + rows.join("; ") + ".", "Count where " + label + ": " + count + ".", "P = " + count + "/" + N + (ans !== count + "/" + N ? " = " + ans : "") + "."],
      tip: "Negative × positive = negative. And a probability is always a fraction (or decimal) of ALL the outcomes." });
};

/* --- Kristan · French: grammar for the end-of-term writing assessment (Wed 25 Nov) --- */
var FRGRAMMAR = [
  ["Change ‘aller’ to fit (a boy is writing):\n« Hier, je ___ au centre commercial. »", "suis allé", ["ai allé", "vais allé", "suis aller"], "Aller is an être verb in the perfect tense: je suis allé (a girl writes allée).", { "ai allé": "Aller takes ÊTRE, not avoir: je SUIS allé.", "suis aller": "After suis you need the past participle allé, not the infinitive." }],
  ["Change ‘manger’ to fit:\n« Hier, nous ___ une pizza. »", "avons mangé", ["sommes mangé", "avons manger", "mangeons"], "Perfect tense with avoir: nous avons + mangé (manger → mangé).", { mangeons: "That's the present tense. ‘Hier’ (yesterday) needs the perfect tense.", "sommes mangé": "Manger takes AVOIR: nous avons mangé." }],
  ["Make ‘gentil’ agree:\n« Ma copine est ___. »", "gentille", ["gentil", "gentile", "gentils"], "Copine is feminine, and gentil doubles the l before the e: gentille.", { gentile: "Gentil doubles the l in the feminine: gentiLLE." }],
  ["Make ‘bavard’ agree:\n« Mes sœurs sont ___. »", "bavardes", ["bavard", "bavards", "bavarde"], "Sœurs is feminine plural, so add -e AND -s: bavardes.", { bavards: "That's masculine plural. Sœurs are girls, so add -es." }],
  ["Use ‘se disputer’:\n« Je ___ avec mon frère. »", "me dispute", ["dispute", "se dispute", "me disputer"], "Reflexive verbs keep the pronoun: je me dispute.", { "se dispute": "Se goes with il/elle. With je it's me." }],
  ["Use ‘poster’:\n« Elles ___ des photos sur Instagram. »", "postent", ["poste", "postons", "postez"], "Ils / elles take the -ent ending: elles postent.", { postons: "That's the nous form." }],
  ["Use ‘être’:\n« Nous ___ au collège. »", "sommes", ["êtes", "sont", "suis"], "Être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.", {}],
  ["Which sentence is in the near future?", "Demain, je vais jouer au foot.", ["Hier, j'ai joué au foot.", "D'habitude, je joue au foot.", "Je suis allé au foot."], "Near future = aller + infinitive: je vais jouer.", {}],
  ["Which sentence is in the perfect tense?", "Samedi dernier, j'ai acheté un jean.", ["Je vais acheter un jean.", "J'achète un jean.", "Je voudrais acheter un jean."], "Perfect tense = avoir/être + past participle: j'ai acheté.", {}],
  ["Which time phrase goes with the perfect tense?", "hier", ["demain", "d'habitude", "la semaine prochaine"], "Hier (yesterday) is in the past, so it needs the perfect tense.", {}],
  ["Which time phrase goes with the near future?", "demain", ["hier", "le week-end dernier", "hier soir"], "Demain (tomorrow) is in the future: je vais + infinitive.", {}],
  ["A girl is writing:\n« Hier, je suis ___ en ville. »", "allée", ["allé", "allés", "aller"], "With être, the past participle agrees: a girl adds -e: allée.", {}],
  ["What does « C'était sympa ! » mean?", "It was nice!", ["It is nice!", "It will be nice!", "It wasn't nice!"], "C'était = it was. Use it to give your opinion in the past.", {}],
  ["Make it negative:\n« Je joue au tennis. »", "Je ne joue pas au tennis.", ["Je joue ne pas au tennis.", "Je ne pas joue au tennis.", "Ne je joue pas au tennis."], "Ne … pas goes around the verb: je ne joue pas.", {}],
  ["Which connective means ‘then’?", "ensuite", ["d'abord", "enfin", "mais"], "D'abord = first, ensuite = then, enfin = finally, mais = but.", {}],
  ["« Mon frère est ___ sérieux que moi. » (more)", "plus", ["que", "très", "moins"], "Plus … que = more … than.", { moins: "Moins means LESS." }]
];
K.frGrammar = function () { return bqs("French grammar", FRGRAMMAR, "Perfect: j'ai mangé / je suis allé(e). Near future: je vais + infinitive. Adjectives agree: -e feminine, -s plural.", "Check three things: WHEN is it (time phrase → tense), WHO is doing it (verb ending), and is the noun feminine or plural (agreement)?"); };

/* Revision topics for the week of 23 Nov. */
REVISION.millie = REVISION.millie.concat([
  { id: "spell-w11", title: "Week 11 spellings: words ending in -ment", subject: "Spelling", covered: "Week 11 homework · 23 Nov",
    gens: ["spell:equipment", "spell:environment", "spell:government", "spell:parliament", "spell:enjoyment", "spell:document", "spell:management", "spell:movement", "spell:replacement", "spell:statement"] },
  { id: "mixed-dec", title: "Mixed numbers & decimals: tenths & hundredths", subject: "Maths", covered: "Week 11 homework · 23 Nov", gens: ["mixedDec", "mixedDec", "decimals"] },
  { id: "percentages", title: "Introduction to percentages", subject: "Maths", covered: "CENTURY Maths – Fractions · 20 Nov", gens: ["percentIntro", "fdp"] },
  { id: "modal-speech", title: "Modal verbs & direct and reported speech", subject: "English", covered: "Week 11 homework · 23 Nov", gens: ["modalGap", "speech"] },
  { id: "moon-phases", title: "Phases of the Moon", subject: "Science", covered: "Week 12 homework · 30 Nov (and class, 13 Nov)", gens: ["moonPhases", "earthMoon"] }
]);
REVISION.kristan = REVISION.kristan.concat([
  { id: "fr-assess", title: "French writing assessment: a day out (perfect, present & near future)", subject: "French", covered: "End-of-term assessment · Wed 25 Nov",
    gens: ["frGrammar", "frGrammar", "fr:fa-sortie", "fr:fa-copain", "fr:fa-copine", "fr:fa-commercial", "fr:fa-magasin", "fr:fa-acheter", "fr:fa-dabord", "fr:fa-ensuite", "fr:fa-enfin",
      "fr:fa-suis-alle", "fr:fa-avons-mange", "fr:fa-ai-achete", "fr:fa-cetait", "fr:fa-vais-jouer", "fr:fa-dhabitude", "fr:fa-gentille", "fr:fa-bavardes", "fr:fa-dispute", "fr:fa-postent", "fr:fa-sommes", "fr:fa-pas", "fr:fa-plus"] },
  { id: "eng-children", title: "Children's books: words for reviewing them", subject: "English", covered: "English research task · due 25 Nov",
    gens: ["em:didactic", "eu:anthropomorphism", "em:moral", "eu:repetition", "em:illustration", "eu:whimsical", "em:enchanting", "eu:captivating", "em:inquisitive", "eu:endearing", "em:mischievous", "eu:moreover", "em:admittedly"] }
]);

/* ===================== Week of 30 Nov 2026 ===================== */
/* --- Millie · Maths: tenths, hundredths and thousandths; rounding decimals to the nearest whole (Week 12 homework, CENTURY focus) --- */
M.thousandths = function (L) {
  var kind = pick(L === 1 ? ["frac", "digit", "round"] : L === 2 ? ["frac", "frac", "digit", "order", "round"] : ["frac", "order", "order", "round", "back", "digit"]);
  if (kind === "frac") {
    var n = pick(L === 1 ? [rnd(101, 999)] : [rnd(1, 9), rnd(11, 99), rnd(101, 999), rnd(101, 999)]); while (n % 10 === 0) n++;
    var ans = (n / 1000).toFixed(3), nt = {}, w1 = (n / 100).toFixed(n < 10 ? 2 : 2), w2 = "0." + n;
    if (w1 !== ans) nt[w1] = n + "/1000 is " + n + " THOUSANDTHS: the last digit must land in the 3rd place after the point.";
    if (w2 !== ans) nt[w2] = "Out of 1000 needs THREE places after the point, so fill the gaps with zeros: " + ans + ".";
    return q("Thousandths", "Write " + n + "/1000 as a decimal.", ans, [w1, w2, (n / 10).toFixed(1), "0.000" + n].concat(Object.keys(nt)),
      n + "/1000 means " + n + " thousandths, so it needs three decimal places: " + ans + ".", "",
      { notes: nt, steps: ["Out of 1000 → three places after the point (tenths, hundredths, thousandths).", "Write " + n + " so its last digit is in the thousandths place, adding zeros in front if needed.", n + "/1000 = " + ans + "."], tip: "Tenths: 1 place. Hundredths: 2 places. Thousandths: 3 places." });
  }
  if (kind === "digit") {
    var w = rnd(0, 9), a = rnd(1, 9), b = rnd(1, 9), c = rnd(1, 9); while (b === a) b = rnd(1, 9); while (c === a || c === b) c = rnd(1, 9);
    var num = w + "." + a + b + c, pos = pick(["tenths", "hundredths", "thousandths"]), d = { tenths: a, hundredths: b, thousandths: c }[pos], ans2 = d + " " + pos;
    var opts = ["tenths", "hundredths", "thousandths", "ones"].filter(function (x) { return x !== pos; }).map(function (x) { return d + " " + x; });
    return q("Thousandths", "What is the value of the digit " + d + " in " + num + "?", ans2, opts,
      "In " + num + ": " + a + " is in the tenths place, " + b + " in the hundredths and " + c + " in the thousandths. So the " + d + " is worth " + ans2 + ".", "",
      { steps: ["Label the places after the point: 1st = tenths, 2nd = hundredths, 3rd = thousandths.", "The " + d + " is in the " + pos + " place.", "So it's worth " + ans2 + "."], tip: "After the point: tenths, hundredths, thousandths (t, h, th)." });
  }
  if (kind === "order") {
    var base = rnd(1, 9), set = [], tries = 0;
    while (set.length < 3 && tries++ < 50) { var v = pick([base + "." + rnd(1, 9), base + "." + rnd(10, 99), base + "." + rnd(100, 999)]); if (!/0$/.test(v) && set.indexOf(v) < 0) set.push(v); }
    var sorted = set.slice().sort(function (x, y) { return Number(y) - Number(x); }), big = sorted[0], longest = set.slice().sort(function (x, y) { return y.length - x.length; })[0], nt3 = {};
    if (longest !== big) nt3[longest] = "More digits doesn't mean bigger! Compare the tenths first, then hundredths, then thousandths.";
    return q("Thousandths", "Which is the largest: " + set.join(", ") + "?", big, set.filter(function (x) { return x !== big; }).concat([String(base)]),
      "Line them up by the decimal point (add zeros: " + set.map(function (x) { return Number(x).toFixed(3); }).join(", ") + ") and compare from the left. " + big + " is the largest.", "",
      { notes: nt3, steps: ["Write them all with three decimal places: " + set.map(function (x) { return Number(x).toFixed(3); }).join(", ") + ".", "The ones are the same, so compare the tenths, then hundredths, then thousandths.", "The largest is " + big + "."], tip: "Add zeros so every number has the same number of decimal places, then compare." });
  }
  if (kind === "round") {
    var whole = rnd(1, 30), dp = pick(L === 1 ? [1] : [1, 2, 3]), frac1 = rnd(1, Math.pow(10, dp) - 1); if (frac1 % 10 === 0) frac1++;
    var val = whole + frac1 / Math.pow(10, dp), str = val.toFixed(dp), tenth = Number(str.split(".")[1][0]), r = tenth >= 5 ? whole + 1 : whole, nt4 = {};
    nt4[String(tenth >= 5 ? whole : whole + 1)] = "Only look at the TENTHS digit (" + tenth + "): " + (tenth >= 5 ? "5 or more rounds UP." : "4 or less stays the same.");
    nt4[String(Math.round(val * 10) / 10)] = "That's rounded to one decimal place. The nearest WHOLE number has no decimals.";
    return q("Rounding decimals", "Round " + str + " to the nearest whole number.", r, [tenth >= 5 ? whole : whole + 1, Math.round(val * 10) / 10, r + 1].filter(function (x) { return x !== r; }),
      "Look at the tenths digit: " + tenth + ". " + (tenth >= 5 ? "It's 5 or more, so round up to " + r : "It's 4 or less, so round down to " + r) + ".", "",
      { notes: nt4, steps: ["Find the ones digit: " + whole + ". The two whole numbers either side are " + whole + " and " + (whole + 1) + ".", "Look only at the tenths digit: " + tenth + ".", tenth >= 5 ? "5 or more → round up to " + r + "." : "4 or less → stays at " + r + "."], tip: "Nearest whole number: only the tenths digit decides." });
  }
  var n5 = rnd(101, 999); while (n5 % 10 === 0) n5++;
  var dec = "0." + n5, ans5 = n5 + "/1000", nt5 = {}; nt5[n5 + "/100"] = "Three digits after the point means thousandths, so the bottom number is 1000."; nt5[n5 + "/10"] = "Count the decimal places: three → out of 1000.";
  return q("Thousandths", "Write " + dec + " as a fraction.", ans5, [n5 + "/100", n5 + "/10", "1/" + n5].concat(Object.keys(nt5)),
    dec + " has three decimal places, so it is " + n5 + " thousandths = " + ans5 + ".", "", { notes: nt5, steps: ["Count the digits after the point: 3.", "Three places → thousandths → out of 1000.", dec + " = " + ans5 + "."], tip: "1 place → /10, 2 places → /100, 3 places → /1000." });
};

/* --- Millie · English: cause and effect conjunctions and adverbials (Week 12 homework) --- */
var CAUSEEFFECT = [
  ["Which word or phrase shows a CAUSE?\n“The launch was delayed ___ the strong winds.”", "due to", ["consequently", "however", "although"], "‘Due to’ introduces the cause: the strong winds made the launch late.", { consequently: "‘Consequently’ introduces a RESULT, and needs a full clause after it.", however: "‘However’ shows a contrast, not a cause." }],
  ["Which word shows a RESULT?\n“The astronaut forgot her helmet. ___, she could not go outside.”", "Consequently", ["Because", "Although", "Meanwhile"], "‘Consequently’ means ‘as a result’: it tells us what happened because of the first sentence.", { Because: "‘Because’ gives a reason, and can't start a sentence that follows on like this." }],
  ["Choose the best conjunction:\n“There is no air on the Moon, ___ astronauts must wear spacesuits.”", "so", ["because", "although", "unless"], "‘So’ joins the cause (no air) to the result (spacesuits).", { because: "That would mean the spacesuits CAUSE there to be no air!" }],
  ["Choose the best conjunction:\n“The plants died ___ they had no water.”", "because", ["so", "therefore", "hence"], "‘Because’ introduces the reason the plants died.", { so: "‘So’ would mean the plants dying caused there to be no water." }],
  ["Which is the RESULT in this sentence?\n“As a result of the storm, the rover's solar panels were covered in dust.”", "the rover's solar panels were covered in dust", ["the storm", "as a result", "the rover"], "‘As a result of’ comes before the cause (the storm). The result is what happened: the panels got dusty.", { "the storm": "The storm is the CAUSE." }],
  ["Which word means the same as ‘therefore’?", "thus", ["but", "although", "until"], "‘Thus’, ‘hence’, ‘therefore’ and ‘consequently’ all mean ‘as a result’.", {}],
  ["Which sentence uses ‘hence’ correctly?", "The planet is far from the Sun; hence, it is freezing.", ["Hence the planet is far, it is freezing.", "The planet is freezing hence.", "It is freezing, hence because it is far."], "‘Hence’ introduces the result: being far from the Sun makes it freezing.", {}],
  ["Choose the best phrase:\n“___ the lack of gravity, the water floated out of the cup.”", "On account of", ["As a consequence", "Therefore", "So"], "‘On account of’ means ‘because of’ and goes before a noun (the lack of gravity).", { Therefore: "‘Therefore’ introduces a result, not a cause." }],
  ["Which word introduces a CAUSE?\n“___ it was too dark, we switched on the torch.”", "As", ["Thus", "Consequently", "Hence"], "Here ‘as’ means ‘because’: it gives the reason we switched on the torch.", {}],
  ["What punctuation usually follows ‘Consequently’ at the start of a sentence?", "a comma", ["a full stop", "a question mark", "nothing"], "Adverbials like ‘Consequently,’ ‘As a result,’ and ‘For that reason,’ are followed by a comma.", {}],
  ["Which sentence is about CAUSE and EFFECT?", "The ice melted because the Sun came out.", ["The ice was cold and shiny.", "I like ice in my drink.", "There is ice on the pond and on the path."], "It tells us why something happened (the Sun came out) and what happened (the ice melted).", {}],
  ["Choose the best ending:\n“The crew had run out of food. For that reason, …”", "they returned to Earth early.", ["they had lots to eat.", "because they were hungry.", "the food was tasty."], "‘For that reason’ introduces a sensible result of running out of food.", {}],
  ["Which conjunction does NOT show cause or effect?", "although", ["because", "so", "since"], "‘Although’ shows a contrast. ‘Because’, ‘so’ and ‘since’ link causes and effects.", {}]
];
M.causeEffect = function () { return bqs("Cause & effect", CAUSEEFFECT, "CAUSE words: because, as, since, due to, on account of. RESULT words: so, therefore, consequently, hence, thus, as a result.", "Find the two parts: what happened FIRST (the cause) and what it LED TO (the effect). Then pick the word that links them the right way round."); };

/* --- Millie · English: adverbs of possibility and frequency (Week 12 spellings, CENTURY stretch) --- */
var POSSIBILITY = [
  ["Which adverb shows the speaker is MOST sure?", "definitely", ["perhaps", "possibly", "maybe"], "‘Definitely’ means there's no doubt. ‘Perhaps’, ‘possibly’ and ‘maybe’ all show uncertainty.", {}],
  ["Which adverb shows the speaker is LEAST sure?", "possibly", ["certainly", "definitely", "surely"], "‘Possibly’ means it might happen but it's far from certain.", {}],
  ["Put in order from least to most likely:", "possibly, probably, definitely", ["definitely, probably, possibly", "probably, possibly, definitely", "possibly, definitely, probably"], "Possibly (might) → probably (likely) → definitely (certain).", {}],
  ["Which adverb shows how OFTEN?\n“I ___ visit my grandma.”", "frequently", ["probably", "certainly", "perhaps"], "‘Frequently’ tells us how often. ‘Probably’, ‘certainly’ and ‘perhaps’ tell us how sure we are.", {}],
  ["Which word means ‘hardly ever’?", "rarely", ["always", "often", "frequently"], "‘Rarely’ means not often at all.", {}],
  ["Which word means the same as ‘perhaps’?", "maybe", ["always", "certainly", "never"], "‘Perhaps’ and ‘maybe’ both show something might happen.", {}],
  ["Put in order from least often to most often:", "never, rarely, occasionally, often, always", ["always, often, occasionally, rarely, never", "rarely, never, often, occasionally, always", "never, occasionally, rarely, always, often"], "Never → rarely → occasionally → often → always.", {}],
  ["Which sentence shows the speaker is sure?", "The Sun will certainly rise tomorrow.", ["The Sun will perhaps rise tomorrow.", "The Sun might possibly rise tomorrow.", "Maybe the Sun will rise tomorrow."], "‘Certainly’ shows no doubt, which fits the Sun rising.", {}],
  ["What does an adverb of possibility tell us?", "how sure we are that something will happen", ["where something happens", "what something looks like", "who did something"], "Adverbs like perhaps, probably and certainly show how likely something is.", {}],
  ["Choose the best adverb:\n“It's cloudy and dark, so it will ___ rain.”", "probably", ["rarely", "never", "occasionally"], "Clouds make rain likely, so ‘probably’ fits best.", { rarely: "‘Rarely’ means not often, which doesn't fit a single rainy afternoon." }],
  ["Which adverb could replace ‘sometimes’?", "occasionally", ["always", "definitely", "never"], "‘Occasionally’ means now and then, the same as ‘sometimes’.", {}],
  ["Which modal verb and adverb pair shows something is CERTAIN?", "will definitely", ["might possibly", "could perhaps", "may probably"], "‘Will’ and ‘definitely’ both show certainty.", {}]
];
M.possibility = function () { return bqs("Adverbs of possibility", POSSIBILITY, "How sure? possibly → probably → certainly/definitely. How often? never → rarely → occasionally → often → always.", "Decide whether the sentence is about HOW SURE (possibility) or HOW OFTEN (frequency), then choose the adverb that matches."); };

/* --- Kristan · Science Topic 3 Forces: calculations (weight, resultant forces, Hooke's law) --- */
K.forceCalc = function (L) {
  var kind = pick(L === 1 ? ["weight", "resultant"] : L === 2 ? ["weight", "mass", "resultant", "hooke"] : ["mass", "resultant", "hooke", "hookeK", "moon"]);
  if (kind === "weight" || kind === "moon") {
    var m = pick([2, 3, 4, 5, 6, 8, 12, 15, 25, 40, 45, 50, 60]), g = kind === "moon" ? 1.6 : 10, W = round2(m * g), nt = {};
    nt[m + " N"] = "That's the MASS number. Weight = mass × gravitational field strength (" + g + " N/kg).";
    nt[round2(m / g) + " N"] = "Multiply, don't divide: W = m × g.";
    nt[W + " kg"] = "Weight is a force, so it's measured in newtons (N), not kg.";
    var where = kind === "moon" ? "on the Moon (g = 1.6 N/kg)" : "on Earth (g = 10 N/kg)";
    return q("Forces: weight", "An object has a mass of " + m + " kg. What is its weight " + where + "?", W + " N", Object.keys(nt).concat([round2(W * 2) + " N"]),
      "W = m × g = " + m + " × " + g + " = " + W + " N.", "", { notes: nt, steps: ["Weight = mass × gravitational field strength: W = m × g.", "W = " + m + " kg × " + g + " N/kg.", "W = " + W + " N."], tip: "Mass (kg) stays the same everywhere; weight (N) changes with gravity." });
  }
  if (kind === "mass") {
    var W2 = pick([20, 50, 80, 120, 250, 400, 600, 750]), m2 = W2 / 10, n2 = {};
    n2[W2 * 10 + " kg"] = "Divide by g to find mass: m = W ÷ g."; n2[W2 + " kg"] = "The weight and mass aren't the same number on Earth: m = W ÷ 10.";
    return q("Forces: weight", "An object weighs " + W2 + " N on Earth (g = 10 N/kg). What is its mass?", m2 + " kg", [W2 * 10 + " kg", W2 + " kg", m2 + " N"],
      "m = W ÷ g = " + W2 + " ÷ 10 = " + m2 + " kg.", "", { notes: n2, steps: ["Rearrange W = m × g to m = W ÷ g.", "m = " + W2 + " ÷ 10 = " + m2 + " kg."], tip: "W = m × g, so m = W ÷ g." });
  }
  if (kind === "resultant") {
    var a = rnd(4, 30) * 5, b = rnd(1, 30) * 5; while (b === a) b = rnd(1, 30) * 5;
    var big = Math.max(a, b), small = Math.min(a, b), R = big - small, dir = a > b ? "right" : "left", n3 = {};
    n3[(a + b) + " N to the " + dir] = "The forces act in OPPOSITE directions, so subtract them: " + big + " − " + small + ".";
    n3[R + " N to the " + (dir === "right" ? "left" : "right")] = "The resultant points the same way as the BIGGER force (" + big + " N).";
    return q("Forces: resultant force", "A trolley is pushed with " + a + " N to the right. Friction acts with " + b + " N to the left. What is the resultant force?", R + " N to the " + dir,
      [(a + b) + " N to the " + dir, R + " N to the " + (dir === "right" ? "left" : "right"), "0 N"].concat(R === 0 ? [] : []),
      "Opposite directions: subtract. " + big + " − " + small + " = " + R + " N, in the direction of the bigger force (" + dir + ").", "",
      { notes: n3, steps: ["Forces in opposite directions: subtract the smaller from the bigger.", big + " N − " + small + " N = " + R + " N.", "The resultant acts in the direction of the bigger force: to the " + dir + "."], tip: "Same direction: add. Opposite directions: subtract, and the bigger force wins." });
  }
  if (kind === "hooke") {
    var k = pick([10, 20, 25, 40, 50, 80, 100]), e = pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.3, 0.4]), F = round2(k * e), n4 = {};
    n4[round2(k / e) + " N"] = "Multiply, don't divide: F = k × e."; n4[round2(k * e * 100) + " N"] = "Use the extension in METRES (" + e + " m), not centimetres.";
    return q("Forces: Hooke's law", "A spring has a spring constant of " + k + " N/m. It is stretched by " + e + " m. What force is applied? (F = k × e)", F + " N", [round2(k / e) + " N", round2(k * e * 100) + " N", round2(k + e) + " N"],
      "F = k × e = " + k + " × " + e + " = " + F + " N.", "", { notes: n4, steps: ["Hooke's law: force = spring constant × extension (F = k × e).", "F = " + k + " N/m × " + e + " m.", "F = " + F + " N."], tip: "Hooke's law: F = k × e, with e in metres. It only works up to the limit of proportionality." });
  }
  var F2 = pick([2, 4, 5, 6, 8, 10, 12]), e2 = pick([0.02, 0.04, 0.05, 0.1, 0.2]), k2 = round2(F2 / e2), n5 = {};
  n5[round2(F2 * e2) + " N/m"] = "k = F ÷ e, not F × e."; n5[round2(e2 / F2) + " N/m"] = "Other way up: k = F ÷ e.";
  return q("Forces: Hooke's law", "A force of " + F2 + " N stretches a spring by " + e2 + " m. What is the spring constant?", k2 + " N/m", [round2(F2 * e2) + " N/m", round2(e2 / F2) + " N/m", round2(F2 / e2 / 10) + " N/m"],
    "k = F ÷ e = " + F2 + " ÷ " + e2 + " = " + k2 + " N/m.", "", { notes: n5, steps: ["Rearrange F = k × e to k = F ÷ e.", "k = " + F2 + " ÷ " + e2 + " = " + k2 + " N/m."], tip: "Spring constant k = F ÷ e (N/m). A stiffer spring has a bigger k." });
};

/* --- Kristan · Science Topic 3 Forces: ideas and vocabulary --- */
var KFORCES = [
  ["What is the unit of force?", "newton (N)", ["kilogram (kg)", "joule (J)", "metre (m)"], "Forces are measured in newtons, using a newton meter (force meter).", { "kilogram (kg)": "Kilograms measure MASS, not force." }],
  ["Which of these is a NON-contact force?", "gravity", ["friction", "air resistance", "tension"], "Gravity, magnetism and electrostatic forces act at a distance. Friction, air resistance and tension need contact.", {}],
  ["What is the difference between mass and weight?", "Mass is the amount of matter (kg); weight is the pull of gravity on it (N).", ["They are the same thing.", "Weight is in kg and mass is in N.", "Mass changes on the Moon but weight doesn't."], "Mass stays the same everywhere. Weight depends on the gravitational field strength.", { "Mass changes on the Moon but weight doesn't.": "It's the other way round: weight changes, mass doesn't." }],
  ["An astronaut flies from Earth to the Moon. What happens?", "Her weight decreases but her mass stays the same.", ["Her mass decreases but her weight stays the same.", "Both decrease.", "Both stay the same."], "The Moon's gravity is weaker (1.6 N/kg vs 10 N/kg), so weight drops; the amount of matter (mass) doesn't change.", {}],
  ["If the forces on an object are balanced, the object…", "stays still or keeps moving at a steady speed", ["always speeds up", "always slows down", "must be stationary"], "Balanced forces mean the resultant is zero: no change in motion.", { "must be stationary": "It could also be moving at a constant speed in a straight line." }],
  ["What does the length of an arrow show in a force diagram?", "how big the force is", ["how fast the object moves", "the object's mass", "how long the force lasts"], "Arrows show size (length) and direction of each force.", {}],
  ["What does Hooke's law say?", "The extension of a spring is proportional to the force, up to the limit of proportionality.", ["The extension is always the same whatever the force.", "Springs get shorter when you pull them.", "Force and extension are unrelated."], "Double the force → double the extension, until the spring passes its limit of proportionality.", {}],
  ["What happens to a spring stretched beyond its elastic limit?", "It does not return to its original length.", ["It snaps back perfectly.", "It gets shorter than before.", "Its spring constant doubles."], "Past the elastic limit, the spring is permanently deformed.", {}],
  ["Which change would REDUCE friction?", "adding oil or lubricant", ["using rougher surfaces", "pressing the surfaces together harder", "adding grip tape"], "Lubricants let surfaces slide past each other more easily.", {}],
  ["Why do football boots have studs?", "to increase friction (grip) with the pitch", ["to reduce friction", "to make the boots lighter", "to increase air resistance"], "Studs dig into the grass, increasing friction so you don't slip when you turn.", {}],
  ["A skydiver falls at a steady (terminal) speed. Which is true?", "Weight equals air resistance.", ["Weight is greater than air resistance.", "Air resistance is greater than weight.", "There are no forces on her."], "Steady speed means balanced forces: weight down = air resistance up.", {}],
  ["Which instrument measures force?", "a newton meter", ["a thermometer", "a measuring cylinder", "a top-pan balance"], "A newton meter (force meter) has a spring inside that stretches with the force.", { "a top-pan balance": "A balance measures mass." }],
  ["The resultant force on a moving car is zero. What happens to its speed?", "It stays the same.", ["It increases.", "It decreases.", "It becomes zero."], "No resultant force means no change in motion: constant speed.", {}],
  ["Which force always acts against the direction of motion?", "friction", ["gravity", "magnetism", "upthrust"], "Friction (and air resistance) oppose motion.", {}]
];
K.forces = function () { return bqs("Forces", KFORCES, "Contact vs non-contact. Mass (kg) vs weight (N). Balanced = no change in motion. Hooke: F = k × e.", "Pin down which idea the question is testing: types of force, mass vs weight, balanced vs unbalanced, or springs. Then apply that rule."); };

/* --- Kristan · Science: energy resources (CENTURY focus: fossil fuels 33%, wind, solar, wave, biomass) --- */
var KENERGY = [
  ["Which energy resource is NON-renewable?", "coal", ["wind", "solar", "biomass"], "Coal, oil and gas (fossil fuels) took millions of years to form and will run out.", { biomass: "Biomass is renewable: you can grow more plants." }],
  ["How were fossil fuels formed?", "from the remains of plants and animals buried and compressed over millions of years", ["from volcanic lava cooling quickly", "from sea water evaporating", "from rocks melting in the Sun"], "Dead organisms were buried, then heat and pressure over millions of years turned them into coal, oil and gas.", {}],
  ["Burning fossil fuels releases which gas that adds to climate change?", "carbon dioxide", ["oxygen", "nitrogen", "helium"], "Burning fuels releases CO₂, a greenhouse gas.", {}],
  ["What is ONE advantage of fossil-fuel power stations?", "They provide reliable power whenever needed.", ["They never run out.", "They release no pollution.", "They are free to run."], "They can be switched on any time, unlike wind or solar.", {}],
  ["What is a disadvantage of wind turbines?", "They don't generate electricity when there's no wind.", ["They release carbon dioxide.", "They use up fuel.", "They will run out."], "Wind is renewable and clean but unreliable.", {}],
  ["What does a solar cell do?", "transfers light energy into electrical energy", ["burns sunlight as fuel", "turns heat into wind", "stores coal"], "Solar (photovoltaic) cells transfer energy from light into an electric current.", {}],
  ["Why is biomass described as 'carbon neutral'?", "The plants take in as much CO₂ while growing as is released when burned.", ["It releases no gases at all.", "It is made of carbon-free material.", "It is burned underground."], "The CO₂ released was recently absorbed by the growing plants.", {}],
  ["Wave power uses energy from…", "the movement of the sea's surface", ["the heat of the sea floor", "the salt in sea water", "tides caused by the Sun only"], "Floating generators move up and down with the waves.", {}],
  ["Which resource would suit a sunny desert country like the UAE best?", "solar", ["wave", "hydroelectric", "geothermal from hot springs"], "Lots of strong sunshine all year makes solar a great choice.", {}],
  ["Which is a renewable energy resource?", "geothermal", ["natural gas", "oil", "coal"], "Geothermal uses heat from inside the Earth, which won't run out.", {}],
  ["What do almost all power stations use to turn a generator?", "a turbine", ["a battery", "a solar cell", "a thermometer"], "Steam, wind or water spins a turbine, which turns the generator.", {}],
  ["Why can't we just make more fossil fuels when they run out?", "They take millions of years to form.", ["They are made in factories.", "They are too heavy.", "They only form in space."], "That's what non-renewable means: they can't be replaced in a human lifetime.", {}]
];
K.energyRes = function () { return bqs("Energy resources", KENERGY, "Non-renewable: coal, oil, gas, nuclear. Renewable: wind, solar, wave, tidal, hydro, geothermal, biomass.", "Ask: will it run out (non-renewable) or be replaced naturally (renewable)? Then think reliability vs pollution."); };

/* --- Kristan · French Module 2: going out, perfect tense with être (class, Nov 2026) --- */
var FRETRE = [
  ["Which verb uses ÊTRE in the perfect tense?", "aller (to go)", ["manger (to eat)", "jouer (to play)", "regarder (to watch)"], "Verbs of movement like aller, venir, sortir, partir, arriver, rester and rentrer use être.", {}],
  ["Complete: “Samedi dernier, je ___ allé au cinéma.”", "suis", ["ai", "es", "est"], "Aller takes être: je SUIS allé.", { ai: "J'ai is for avoir verbs like j'ai mangé." }],
  ["A girl writes: “Je suis ___ en ville.” (sortir)", "sortie", ["sorti", "sortis", "sorties"], "With être the past participle agrees: a girl adds -e → sortie.", { sorti: "That's the boy's form. A girl adds an -e." }],
  ["Complete: “Mes copains sont ___ à la plage.” (aller, boys)", "allés", ["allé", "allée", "allées"], "Plural (boys or mixed group) adds -s: allés.", {}],
  ["What does “Tu viens aussi ?” mean?", "Are you coming too?", ["Did you come too?", "Are you going home?", "Do you want some too?"], "Venir = to come; tu viens = you come/are coming; aussi = too.", {}],
  ["What does “Où vas-tu samedi ?” mean?", "Where are you going on Saturday?", ["Where were you on Saturday?", "Who is going on Saturday?", "When are you going?"], "Où = where, vas-tu = are you going (aller).", {}],
  ["Complete: “Nous ___ restés à la maison.”", "sommes", ["avons", "sont", "êtes"], "Rester takes être: nous SOMMES restés.", {}],
  ["Which sentence is correct?", "Elle est arrivée à huit heures.", ["Elle a arrivé à huit heures.", "Elle est arrivé à huit heures.", "Elle a arrivée à huit heures."], "Arriver takes être, and with elle the participle adds -e: arrivée.", {}],
  ["Complete: “Hier soir, je ___ rentré tard.”", "suis", ["ai", "vais", "avais"], "Rentrer (to go home) takes être: je suis rentré.", {}],
  ["Translate: “I posted a photo on Instagram.”", "J'ai posté une photo sur Instagram.", ["Je suis posté une photo sur Instagram.", "Je poste une photo sur Instagram.", "Je vais poster une photo sur Instagram."], "Poster takes avoir: j'ai posté. ‘Je poste’ is present; ‘je vais poster’ is near future.", {}],
  ["Which time phrase tells you to use the perfect tense?", "samedi dernier", ["demain", "d'habitude", "le week-end prochain"], "Samedi dernier = last Saturday, so it's in the past.", { demain: "Demain = tomorrow: future." }],
  ["Translate: “We went out with our friends.”", "Nous sommes sortis avec nos copains.", ["Nous avons sorti avec nos copains.", "Nous sortons avec nos copains.", "Nous allons sortir avec nos copains."], "Sortir takes être, and nous (plural) adds -s: sortis.", {}],
  ["Complete: “Ils ___ partis à dix heures.”", "sont", ["ont", "est", "vont"], "Partir takes être: ils SONT partis.", {}],
  ["What does “Je suis resté chez moi” mean?", "I stayed at home.", ["I rested in bed.", "I went home.", "I am staying with friends."], "Rester = to stay (not to rest!); chez moi = at my house.", { "I rested in bed.": "False friend: rester means to stay." }]
];
K.frEtre = function () { return bqs("French: perfect tense with être", FRETRE, "Être verbs (movement): aller, venir, arriver, partir, sortir, entrer, rentrer, rester, monter, descendre, tomber, naître, mourir. Add -e for a girl, -s for plural.", "Check the time phrase (past?), then the verb: is it a movement verb that takes être? If so, make the participle agree with the subject."); };

/* Revision topics for the week of 30 Nov. */
REVISION.millie = REVISION.millie.concat([
  { id: "spell-w12", title: "Week 12 spellings: certainty and possibility", subject: "Spelling", covered: "Week 12 homework · 30 Nov",
    gens: ["spell:certainly", "spell:definitely", "spell:possibly", "spell:perhaps", "spell:probably", "spell:often", "spell:occasionally", "spell:rarely", "spell:always", "spell:frequently", "possibility"] },
  { id: "thousandths", title: "Decimals: thousandths, ordering & rounding to a whole", subject: "Maths", covered: "Week 12 homework · 30 Nov (and CENTURY focus on rounding)", gens: ["thousandths", "thousandths", "thousandths", "mixedDec", "decimals"] },
  { id: "cause-effect", title: "Cause and effect conjunctions", subject: "English", covered: "Week 12 homework · 30 Nov", gens: ["causeEffect"] }
]);
REVISION.kristan = REVISION.kristan.concat([
  { id: "forces", title: "Forces: weight, resultant forces, Hooke's law & friction", subject: "Science", covered: "Science Topic 3 Forces · class, Nov 2026", gens: ["forceCalc", "forceCalc", "forces", "forces"] },
  { id: "energy-res", title: "Energy resources: fossil fuels & renewables", subject: "Science", covered: "CENTURY focus · Nov 2026", gens: ["energyRes"] },
  { id: "fr-etre", title: "French: going out & the perfect tense with être", subject: "French", covered: "French Module 2 · class, Nov 2026", gens: ["frEtre", "frEtre", "fq:conj:venir"] }
]);

/* ===================== The curriculum map =====================
   status: "done" (taught already), "now" (in class this week), "next" (coming up soon), "later" (later this year).
   The school run updates `week`, `focus` and each unit's status from Toddle class posts and homework. */
var CURRICULUM = {
  millie: {
    year: "Year 5", updated: "2026-11-30", week: "Term 1 · Week 13 (from 30 Nov)",
    focus: "Thousandths and rounding decimals in maths, cause and effect conjunctions and newspaper reports in English, the phases of the Moon in science, and Solaris Seven planet models for the Space Expo (Wed 9 Dec).",
    units: [
      { subject: "Maths", title: "Place value to 1,000,000", term: 1, status: "done", topics: ["place-value", "rounding", "negatives", "roman"] },
      { subject: "Maths", title: "Addition & subtraction", term: 1, status: "done", topics: ["mental-add", "column"] },
      { subject: "Maths", title: "Multiples, factors & primes", term: 1, status: "done", topics: ["factors", "multiples", "primes"] },
      { subject: "Maths", title: "Multiplication & division", term: 1, status: "done", topics: ["sq-cube", "x10", "written-mult", "short-div", "tables"] },
      { subject: "Maths", title: "Decimals & percentages", term: 1, status: "now", why: "Week 12 homework: tenths, hundredths and thousandths; CENTURY focus on rounding decimals to the nearest whole.", topics: ["thousandths", "mixed-dec", "percentages", "fdp", "decimals"] },
      { subject: "Maths", title: "Measurement: time & length", term: 1, status: "done", why: "Week 10 homework: two sheets converting km, m, cm and mm.", topics: ["measures", "time-24h", "time"] },
      { subject: "Maths", title: "Fractions", term: 2, status: "next", why: "CENTURY Week 10 extras: equivalent fractions, improper fractions and mixed numbers.", topics: ["fractions"] },
      { subject: "Maths", title: "Shape: angles & polygons", term: 2, status: "later", topics: ["angles"] },
      { subject: "Maths", title: "Perimeter, area & volume", term: 3, status: "later", topics: ["perim-area"] },
      { subject: "English", title: "Newspaper reports: a planet landing (cause & effect)", term: 1, status: "now", why: "Week 12 homework: cause and effect sentences about life as an astronaut; class is planning newspaper reports. Spellings: certainty and possibility words.", topics: ["cause-effect", "spell-w12", "modal-speech"] },
      { subject: "English", title: "Curiosity: The Story of a Mars Rover (class book) & grammar", term: 1, status: "done", why: "Weeks 10–11: modal verbs, direct and reported speech, -ment spellings.", topics: ["spell-w11", "grammar5", "spell-w10", "figurative"] },
      { subject: "English", title: "Sentences: fronted adverbials, clauses & phrases", term: 1, status: "done", topics: ["grammar"] },
      { subject: "Science", title: "Properties & changes of materials", term: 1, status: "done", topics: ["materials", "states", "mixtures", "changes"] },
      { subject: "Science", title: "Earth & Space", term: 1, status: "now", why: "Week 12 science: label all eight phases of the Moon; Earth's rotation, tilt and seasons in class; planet models for the Expo.", topics: ["moon-phases", "earth-moon", "space"] },
      { subject: "Science", title: "Forces", term: 2, status: "later", topics: ["forces"] },
      { subject: "Science", title: "Living things & life cycles", term: 3, status: "later", topics: ["life-cycles"] }
    ]
  },
  kristan: {
    year: "Year 8", updated: "2026-11-30", week: "Term 1 · Week 14 (from 30 Nov)",
    focus: "Angles in polygons in maths (Dr Frost Y8 Polygons), Topic 3 Forces in science, the Year 2 children's book visit in English, and going out with the perfect tense with être in French.",
    units: [
      { subject: "Maths", title: "Topic 1 · Linear equations (incl. algebraic fractions with x²)", term: 1, status: "done", topics: ["eq-both", "alg-frac", "equations", "algebra"] },
      { subject: "Maths", title: "Topic 2 · Calculators", term: 1, status: "done", topics: ["calc"] },
      { subject: "Maths", title: "Topic 3 · Percentages", term: 1, status: "done", topics: ["percent"] },
      { subject: "Maths", title: "Topic 4 · Statistics & averages", term: 1, status: "done", why: "Dr Frost revision finished (76%); Dr Frost still suggests 236, the mean from a frequency table, to work on next.", topics: ["freq", "grouped", "averages"] },
      { subject: "Maths", title: "Topic 5 · Probability", term: 1, status: "now", why: "Dr Frost suggests 249 sample space diagrams next; in the revision he missed 249d (product −9 or higher) and 250a (P(not) as 0.7).", topics: ["prob-basics", "sample-space", "tree-diagrams", "two-way", "exp-prob", "probability"] },
      { subject: "Maths", title: "Topic 6 · Polygons", term: 1, status: "now", why: "Dr Frost Y8 Polygons (set 24 Nov): 89%, only slip was a missing angle in a hexagon (y = 122, he put 182).", topics: ["poly-angles", "poly-props", "angles"] },
      { subject: "Maths", title: "Algebraic manipulation", term: 2, status: "later", topics: ["expand-factor", "algebra"] },
      { subject: "Maths", title: "Earlier work: ratio, sequences, indices, angles", term: 0, status: "done", topics: ["ratio", "sequences", "indices", "angles", "rounding"] },
      { subject: "English", title: "Children's books: research and review", term: 1, status: "now", why: "Year 2 questionnaire and visit (30 Nov) after researching children's books for the inquiry grid.", topics: ["eng-children", "en-analysing-texts"] },
      { subject: "English", title: "Ballads and Nabati poetry (PEAL responses)", term: 1, status: "done", why: "Ballads unit and a model PEAL response in the English class flow; Nabati presentation earned a merit on 9 Nov.", topics: ["poetry", "eng-words"] },
      { subject: "English", title: "Gothic fiction", term: 1, status: "next", why: "The first unit in the Year 8 English overview, after the poetry assessment.", topics: ["gothic", "en-description"] },
      { subject: "English", title: "Shakespeare: The Tempest", term: 2, status: "later", topics: ["tempest", "en-analysing-texts", "en-character"] },
      { subject: "Science", title: "Animal reproduction (cells, organs, fertilisation, pregnancy)", term: 1, status: "done", topics: ["science"] },
      { subject: "Science", title: "Topic 3 · Forces", term: 1, status: "now", why: "Science class flow: identifying forces, force diagrams, resultant forces, weight vs mass, Hooke's law and friction.", topics: ["forces"] },
      { subject: "Science", title: "8G Metals & their uses", term: 1, status: "done", why: "Science Topic 2, finished before Forces.", topics: ["metals"] },
      { subject: "Science", title: "Energy resources (CENTURY focus)", term: 0, status: "next", why: "CENTURY 'Focus on': Energy Resources: Fossil Fuels, last score 33%; wind and solar power also flagged.", topics: ["energy-res"] },
      { subject: "Science", title: "8I Fluids", term: 1, status: "later", topics: ["fluids"] },
      { subject: "Science", title: "7F Acids & alkalis", term: 2, status: "later", topics: ["acids"] },
      { subject: "Science", title: "KS3 basics: energy, cells & particles", term: 0, status: "done", topics: ["science"] },
      { subject: "French", title: "More about me", term: 1, status: "done", topics: ["fr-describing-people", "fr-family"] },
      { subject: "French", title: "Where I live", term: 1, status: "done", topics: ["fr-home", "fr-town"] },
      { subject: "French", title: "Free time, social media & aller + infinitive", term: 1, status: "done", topics: ["fr-insta", "fr-futur", "fr-tech-social-media", "fr-free-time"] },
      { subject: "French", title: "What I did at the weekend: the perfect tense & time phrases", term: 1, status: "done", why: "Vocab quiz on Mon 16 Nov: j'ai dansé, je suis allé(e), c'était…, hier, demain.", topics: ["fr-weekend"] },
      { subject: "French", title: "Module 2 · Social life: going out & the perfect tense with être", term: 1, status: "now", why: "Class: social media, where are you going, tu viens aussi ?, last Saturday, perfect tense with être.", topics: ["fr-etre", "fr-weekend", "fr-tech-social-media"] },
      { subject: "French", title: "End-of-term writing assessment: a day out in three tenses", term: 1, status: "done", why: "Assessment Wed 25 Nov: a 60–75 word email using manger, hier, centre commercial and copain, plus a grammar task.", topics: ["fr-assess", "fr-weekend", "fr-futur"] },
      { subject: "French", title: "TV and films", term: 2, status: "next", topics: ["fr-verbs-present"] },
      { subject: "French", title: "Clothes", term: 2, status: "later", topics: ["fr-clothes"] }
    ]
  }
};
/* Each revision topic's place in the plan: the status of the first unit that lists it ("now" wins over everything). */
function topicStatus(child, id) {
  var c = CURRICULUM[child]; if (!c) return null;
  var rank = { now: 0, next: 1, done: 2, later: 3 }, best = null, unit = null;
  c.units.forEach(function (u) { if (u.topics.indexOf(id) >= 0 && (best === null || rank[u.status] < rank[best])) { best = u.status; unit = u; } });
  return best ? { status: best, unit: unit } : null;
}
if (typeof module !== "undefined") Object.assign(module.exports, { CURRICULUM: CURRICULUM, topicStatus: topicStatus });

/* Kristan's Sunday test: a fixed mix from SUNDAY_TEST topics, Core level, no repeats. */
function sundayTestOpen(now) { return new Date((now || Date.now()) + 4 * 3600e3).getUTCDay() === 0; }
function nextSunday(now) { var d = new Date((now || Date.now()) + 4 * 3600e3); d.setUTCDate(d.getUTCDate() + ((7 - d.getUTCDay()) % 7)); return d.toISOString().slice(0, 10); }
function buildSundayTest(child) {
  var T = typeof SUNDAY_TEST !== "undefined" && SUNDAY_TEST[child]; if (!T) return [];
  var out = [], seen = [];
  T.topics.forEach(function (t) { buildRevision(child, t.id, T.level || 2, t.n).forEach(function (q) { var k = q.type === "type" ? q.sentence : q.prompt; if (seen.indexOf(k) < 0 && out.length < T.count) { seen.push(k); out.push(q); } }); });
  for (var g = 0; out.length < T.count && g < 40; g++) { var t = T.topics[g % T.topics.length]; buildRevision(child, t.id, T.level || 2, 1, seen).forEach(function (q) { var k = q.type === "type" ? q.sentence : q.prompt; if (seen.indexOf(k) < 0) { seen.push(k); out.push(q); } }); }
  return shuffle(out).map(function (q) { q.level = T.level || 2; return q; });
}
