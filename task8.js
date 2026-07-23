let students = [
    { name: "Liya", marks: 85 },
    { name: "Anu", marks: 72 },
    { name: "John", marks: 91 }
];

students.push({ name: "Sara", marks: 95 });

let highest = students[0];

for (let student of students) {
    if (student.marks > highest.marks) {
        highest = student;
    }
}

console.log(highest);