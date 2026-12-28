const root = document.documentElement;
document.querySelector("#theme-button").addEventListener("click", () => {
  root.dataset.bsTheme = root.dataset.bsTheme === "dark" ? "light" : "dark";
});

const myName = "ฐิติวุฒิ";
const mySkills = ["HTML", "RUST", "JavaScript", "C++"];
console.log(`ฉันชื่อ ${myName}`);

for (let i = 0; i < mySkills.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${mySkills[i]}`);
}

function getGrade(score) {
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  return "F";
}
console.log(getGrade(95), getGrade(65), getGrade(40)); // A C F

function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}
console.log(isValidEmail("me@mail.com"), isValidEmail("me.com")); // true false

function calculateAverage(scores) {
  if (scores.length === 0) return 0;
  let sum = 0;
  for (const score of scores) sum += score;
  return sum / scores.length;
}
console.log(calculateAverage([60, 70, 80])); // 70

let index = 0;
while (index < mySkills.length) {
  console.log(mySkills[index]);
  index++;
}