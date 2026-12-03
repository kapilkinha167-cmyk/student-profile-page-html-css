// (a) Declare variables
let studentName = "Chhavi";

let subject1 = 85;
let subject2 = 78;
let subject3 = 90;

// (b) Calculate total and percentage
let totalMarks = subject1 + subject2 + subject3;

let percentage = totalMarks / 3;

console.log("Student Name:", studentName);
console.log("Subject 1 Marks:", subject1);
console.log("Subject 2 Marks:", subject2);
console.log("Subject 3 Marks:", subject3);

console.log("Total Marks:", totalMarks);
console.log("Percentage:", percentage + "%");

// (c) Calculate grade using if / else if / else
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Grade: Fail");
}

// (d) Scholarship eligibility
if (percentage > 80 &&
    subject1 > 60 &&
    subject2 > 60 &&
    subject3 > 60) {

    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// (e) Print even numbers from 1 to 20
// and calculate their sum

let sum = 0;

console.log("Even Numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }

}

console.log("Sum of Even Numbers:", sum);