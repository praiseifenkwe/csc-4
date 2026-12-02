// JSON (this folder only had json.js, no HTML, so it's run with:  node json.js)
// JSON = text that looks like a JS object. Keys and strings MUST use "double quotes".

// 1. JS OBJECT → JSON TEXT: JSON.stringify()
const student = {
    name: "Ada",
    matric: 230000001,
    courses: ["CSC415", "CSC413"],
    address: { city: "Lagos", state: "Lagos" }
};

const jsonText = JSON.stringify(student);
console.log(jsonText);            // {"name":"Ada","matric":230000001,...}
console.log(typeof jsonText);     // string

// pretty version (2 spaces of indentation)
console.log(JSON.stringify(student, null, 2));

// 2. JSON TEXT → JS OBJECT: JSON.parse()
const text = '{"name":"Bola","age":21,"passed":true}';
const obj = JSON.parse(text);
console.log(obj.name, obj.age, obj.passed);   // Bola 21 true
console.log(typeof obj);                      // object

// 3. NESTED JSON: arrays of objects
const classJson = `{
    "course": "CSC415",
    "students": [
        {"name": "Ada",   "score": 72},
        {"name": "Bola",  "score": 45},
        {"name": "Chidi", "score": 60}
    ]
}`;
const data = JSON.parse(classJson);

console.log(data.course);                 // CSC415
console.log(data.students[0].name);       // Ada  (first student)
console.log(data.students.length);        // 3

// loop through and compute the average
let total = 0;
for (let s of data.students) {
    console.log(`${s.name}: ${s.score} → ${s.score >= 50 ? "Pass" : "Fail"}`);
    total += s.score;
}
console.log("Average:", (total / data.students.length).toFixed(2));

// 4. CHANGE IT AND CONVERT BACK
data.students.push({ name: "Ngozi", score: 88 });
console.log(JSON.stringify(data));

// 5. INVALID JSON → try/catch so the program doesn't crash
try {
    JSON.parse("{name: 'Ada'}");          // ❌ keys not in double quotes
} catch (e) {
    console.log("Invalid JSON:", e.message);
}

// 6. Why JSON matters: localStorage only stores TEXT
//    localStorage.setItem("student", JSON.stringify(student));   // save
//    JSON.parse(localStorage.getItem("student"));                // load
