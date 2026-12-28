// A1 แปลงอุณหภูมิ
function toFahrenheit(c) {
  return `${c}°C = ${c * 9 / 5 + 32}°F`;
}
console.log(toFahrenheit(25)); // 25°C = 77°F

// A2 บอกชนิดข้อมูล
function typeName(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}
console.log(typeName(null), typeName([]), typeName(5)); // null array number

// A3 ปีอธิกสุรทิน
function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}
console.log(isLeapYear(2028), isLeapYear(2100)); // true false

// A4 == แปลงชนิดก่อนเทียบ ส่วน === ไม่แปลง
console.log(1 == "1", 1 === "1"); // true false

// A5 ตัดเกรด
function gradeFor(score) {
  if (typeof score !== "number" || !(score >= 0 && score <= 100)) return "คะแนนไม่ถูกต้อง";
  if (score >= 80) return "A";
  if (score >= 70) return "B";
  if (score >= 60) return "C";
  if (score >= 50) return "D";
  return "F";
}
console.log(gradeFor(75), gradeFor(120)); // B คะแนนไม่ถูกต้อง