/* ── Password Strength Analyser ──────────────────────────── */

(() => {
  "use strict";

  // DOM refs
  const input = document.getElementById("passwordInput");
  const toggleBtn = document.getElementById("toggleVisibility");
  const eyeIcon = document.getElementById("eyeIcon");
  const eyeOffIcon = document.getElementById("eyeOffIcon");
  const meterSection = document.getElementById("meterSection");
  const meterFill = document.getElementById("meterFill");
  const meterLabel = document.getElementById("meterLabel");
  const statsGrid = document.getElementById("statsGrid");
  const criteriaSection = document.getElementById("criteriaSection");
  const tipsSection = document.getElementById("tipsSection");
  const tipsList = document.getElementById("tipsList");

  const statValues = {
    length: document.getElementById("statLengthValue"),
    entropy: document.getElementById("statEntropyValue"),
    crackTime: document.getElementById("statCrackTimeValue"),
    score: document.getElementById("statScoreValue"),
  };

  const criteria = {
    length: document.getElementById("critLength"),
    upper: document.getElementById("critUpper"),
    lower: document.getElementById("critLower"),
    digit: document.getElementById("critDigit"),
    special: document.getElementById("critSpecial"),
    noRepeat: document.getElementById("critNoRepeat"),
  };

  // ── Strength levels ───────────────────────────────────────
  const LEVELS = [
    { label: "Very Weak", color: "#ef4444", pct: 10 },
    { label: "Weak",      color: "#f97316", pct: 30 },
    { label: "Fair",      color: "#f59e0b", pct: 50 },
    { label: "Good",      color: "#22c55e", pct: 75 },
    { label: "Strong",    color: "#06b6d4", pct: 90 },
    { label: "Excellent", color: "#a855f7", pct: 100 },
  ];

  // ── Common weak passwords (top 50) ────────────────────────
  const COMMON = new Set([
    "password", "123456", "12345678", "qwerty", "abc123",
    "monkey", "1234567", "letmein", "trustno1", "dragon",
    "baseball", "iloveyou", "master", "sunshine", "ashley",
    "michael", "shadow", "123123", "654321", "superman",
    "qazwsx", "football", "password1", "password123", "admin",
    "welcome", "hello", "charlie", "donald", "login",
    "princess", "starwars", "solo", "access", "flower",
    "hottie", "loveme", "zaq1zaq1", "passw0rd", "qwerty123",
    "1qaz2wsx", "mustang", "121212", "000000", "111111",
    "1234", "12345", "123456789", "1234567890", "abcdef",
  ]);

  // ── Analyse password ──────────────────────────────────────
  function analyse(pw) {
    const result = {
      length: pw.length,
      hasUpper: /[A-Z]/.test(pw),
      hasLower: /[a-z]/.test(pw),
      hasDigit: /[0-9]/.test(pw),
      hasSpecial: /[^A-Za-z0-9]/.test(pw),
      hasRepeat: /(.)\1{2,}/.test(pw),
      isCommon: COMMON.has(pw.toLowerCase()),
    };

    // Pool size for entropy
    let pool = 0;
    if (result.hasLower) pool += 26;
    if (result.hasUpper) pool += 26;
    if (result.hasDigit) pool += 10;
    if (result.hasSpecial) pool += 33;
    if (pool === 0) pool = 26; // fallback

    result.entropy = pw.length * Math.log2(pool);

    // Score (0–100)
    let score = 0;

    // Length contribution (up to 30)
    score += Math.min(pw.length * 2.5, 30);

    // Character diversity (up to 25)
    const diversity = [result.hasUpper, result.hasLower, result.hasDigit, result.hasSpecial].filter(Boolean).length;
    score += diversity * 6.25;

    // Entropy bonus (up to 25)
    score += Math.min(result.entropy / 4, 25);

    // Penalties
    if (result.isCommon) score -= 40;
    if (result.hasRepeat) score -= 10;
    if (pw.length < 6) score -= 15;

    // Bonus for 12+ chars
    if (pw.length >= 12) score += 8;
    if (pw.length >= 16) score += 7;

    result.score = Math.max(0, Math.min(100, Math.round(score)));

    // Crack time estimation (brute-force at 10B/sec)
    const guessesPerSec = 1e10;
    const combinations = Math.pow(pool, pw.length);
    const seconds = combinations / guessesPerSec / 2; // average
    result.crackTime = formatTime(seconds);

    // Level index
    if (result.score <= 15) result.levelIdx = 0;
    else if (result.score <= 35) result.levelIdx = 1;
    else if (result.score <= 55) result.levelIdx = 2;
    else if (result.score <= 75) result.levelIdx = 3;
    else if (result.score <= 90) result.levelIdx = 4;
    else result.levelIdx = 5;

    // Tips
    result.tips = buildTips(result, pw);

    return result;
  }

  // ── Format time ───────────────────────────────────────────
  function formatTime(sec) {
    if (!isFinite(sec) || sec > 1e18) return "centuries";
    if (sec < 0.001) return "instant";
    if (sec < 1) return "< 1 sec";
    if (sec < 60) return Math.round(sec) + " sec";
    if (sec < 3600) return Math.round(sec / 60) + " min";
    if (sec < 86400) return Math.round(sec / 3600) + " hrs";
    if (sec < 2.628e6) return Math.round(sec / 86400) + " days";
    if (sec < 3.154e7) return Math.round(sec / 2.628e6) + " months";
    if (sec < 3.154e9) return Math.round(sec / 3.154e7) + " years";
    if (sec < 3.154e12) return Math.round(sec / 3.154e9) + "K years";
    return "millions of years";
  }

  // ── Build tips ────────────────────────────────────────────
  function buildTips(r, pw) {
    const tips = [];
    if (r.isCommon) tips.push("This is a commonly used password — avoid it entirely.");
    if (pw.length < 8) tips.push("Use at least 8 characters; 12+ is recommended.");
    if (!r.hasUpper) tips.push("Add uppercase letters to increase complexity.");
    if (!r.hasLower) tips.push("Add lowercase letters for better coverage.");
    if (!r.hasDigit) tips.push("Include numbers to broaden the character pool.");
    if (!r.hasSpecial) tips.push("Use special characters like !@#$%^&* for strength.");
    if (r.hasRepeat) tips.push("Avoid repeating the same character three or more times.");
    if (pw.length >= 8 && r.score < 60) tips.push("Try a passphrase — a memorable sequence of random words.");
    if (tips.length === 0) tips.push("Great job! Your password looks solid.");
    return tips;
  }

  // ── Render ────────────────────────────────────────────────
  function render(r) {
    const level = LEVELS[r.levelIdx];

    // Show sections
    meterSection.classList.add("visible");
    statsGrid.classList.add("visible");
    criteriaSection.classList.add("visible");
    tipsSection.classList.add("visible");

    // Meter
    meterFill.style.width = level.pct + "%";
    meterFill.style.background = `linear-gradient(90deg, ${level.color}cc, ${level.color})`;
    meterLabel.textContent = level.label;
    meterLabel.style.color = level.color;

    // Stats
    statValues.length.textContent = r.length;
    statValues.entropy.textContent = r.entropy.toFixed(1);
    statValues.crackTime.textContent = r.crackTime;
    statValues.score.textContent = r.score;

    // Criteria
    setCriteria(criteria.length, r.length >= 8);
    setCriteria(criteria.upper, r.hasUpper);
    setCriteria(criteria.lower, r.hasLower);
    setCriteria(criteria.digit, r.hasDigit);
    setCriteria(criteria.special, r.hasSpecial);
    setCriteria(criteria.noRepeat, !r.hasRepeat);

    // Tips
    tipsList.innerHTML = "";
    r.tips.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      tipsList.appendChild(li);
    });
  }

  function setCriteria(el, met) {
    el.classList.toggle("met", met);
  }

  function resetUI() {
    meterSection.classList.remove("visible");
    statsGrid.classList.remove("visible");
    criteriaSection.classList.remove("visible");
    tipsSection.classList.remove("visible");
    meterFill.style.width = "0%";
    meterLabel.textContent = "—";
    meterLabel.style.color = "";
    statValues.length.textContent = "0";
    statValues.entropy.textContent = "0";
    statValues.crackTime.textContent = "—";
    statValues.score.textContent = "0";
    Object.values(criteria).forEach((el) => el.classList.remove("met"));
    tipsList.innerHTML = "";
  }

  // ── Events ────────────────────────────────────────────────
  input.addEventListener("input", () => {
    const pw = input.value;
    if (!pw) return resetUI();
    const result = analyse(pw);
    render(result);
  });

  toggleBtn.addEventListener("click", () => {
    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    eyeIcon.style.display = isPassword ? "none" : "block";
    eyeOffIcon.style.display = isPassword ? "block" : "none";
    input.focus();
  });

  // Focus input on load
  input.focus();
})();
