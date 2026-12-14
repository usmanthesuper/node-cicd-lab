const test = require('node:test');
const assert = require('node:assert');
const { getStudentInfo, getGrade } = require('./app');

// Test Case 1: Verify student ID
test('Student ID should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.id, 102);
});

// Test Case 2: Verify student name
test('Student name should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.name, 'Sara Khan');
});

// Test Case 3: Verify student course
test('Student course should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.course, 'Software Engineering');
});

// Test Case 4: Verify student semester
test('Student semester should be correct', () => {
    const student = {
        id: 102,
        name: 'Sara Khan',
        course: 'Computer Science',
        semester: 6
    };
    const result = getStudentInfo(student);
    assert.strictEqual(result.semester, 6);
});

// Test Case 5: Grade A
test('Marks 90 should return grade A', () => {
    assert.strictEqual(getGrade(90), 'A');
});

// Test Case 6: Grade B
test('Marks 75 should return grade B', () => {
    assert.strictEqual(getGrade(75), 'B');
});

// Test Case 7: Grade C
test('Marks 65 should return grade C', () => {
    assert.strictEqual(getGrade(65), 'C');
});

// Test Case 8: Grade D
test('Marks 55 should return grade D', () => {
    assert.strictEqual(getGrade(55), 'D');
});

// Test Case 9: Grade F
test('Marks 30 should return grade F', () => {
    assert.strictEqual(getGrade(30), 'F');
});

// Test Case 10: Boundary between A and B
test('Marks 80 should return A and marks 79 should return B', () => {
    assert.strictEqual(getGrade(80), 'A');
    assert.strictEqual(getGrade(79), 'B');
});
