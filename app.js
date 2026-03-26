// Simple Student Management System

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let students = [];

// Add student
function addStudent(name, marks) {
    students.push({ name, marks });
    console.log("Student added successfully!");
}

// Display students
function displayStudents() {
    if (students.length === 0) {
        console.log("No students found.");
        return;
    }

    console.log("\nStudent List:");
    students.forEach((s, index) => {
        console.log(`${index + 1}. Name: ${s.name}, Marks: ${s.marks}`);
    });
}

// Find topper
function findTopper() {
    if (students.length === 0) {
        console.log("No data available.");
        return;
    }

    let topper = students.reduce((max, s) => s.marks > max.marks ? s : max);
    console.log(`Topper: ${topper.name} with ${topper.marks} marks`);
}

// Menu
function menu() {
    console.log("\n===== Student Management =====");
    console.log("1. Add Student");
    console.log("2. Display Students");
    console.log("3. Find Topper");
    console.log("4. Exit");

    rl.question("Enter choice: ", (choice) => {
        switch (choice) {
            case "1":
                rl.question("Enter name: ", (name) => {
                    rl.question("Enter marks: ", (marks) => {
                        addStudent(name, parseInt(marks));
                        menu();
                    });
                });
                break;

            case "2":
                displayStudents();
                menu();
                break;

            case "3":
                findTopper();
                menu();
                break;

            case "4":
                console.log("Exiting...");
                rl.close();
                break;

            default:
                console.log("Invalid choice!");
                menu();
        }
    });
}

// Start program
menu();