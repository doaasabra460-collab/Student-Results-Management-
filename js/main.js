class Student {
  #name;
  #g1;
  #g2;
  #g3;
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.g1 = g1;
    this.g2 = g2;
    this.g3 = g3;
    this.attendance = attendance;
  }

  set name(value) {
    if (value == '') {
      throw new Error('Please enter student name');
    }
    this.#name = value;
  }
  get name() { return this.#name; }

  set g1(value) {
    if (value == '') { throw new Error('Grade 1 is required'); }
    if (value < 0) { throw new Error('Grade 1 must be more than 0'); }
    if (value > 100) { throw new Error('Grade 1 must be less than 100'); }
    this.#g1 = Number(value);
  }
  get g1() { return this.#g1; }

  set g2(value) {
    if (value == '') { throw new Error('Grade 2 is required'); }
    if (value < 0) { throw new Error('Grade 2 must be more than 0'); }
    if (value > 100) { throw new Error('Grade 2 must be less than 100'); }
    this.#g2 = Number(value);
  }
  get g2() { return this.#g2; }

  set g3(value) {
    if (value == '') { throw new Error('Grade 3 is required'); }
    if (value < 0) { throw new Error('Grade 3 must be more than 0'); }
    if (value > 100) { throw new Error('Grade 3 must be less than 100'); }
    this.#g3 = Number(value);
  }
  get g3() { return this.#g3; }

  set attendance(value) {
    if (value == '') { throw new Error('Attendance is required'); }
    if (value < 0) { throw new Error('Attendance must be more than 0'); }
    if (value > 100) { throw new Error('Attendance must be less than 100'); }
    this.#attendance = Number(value);
  }
  get attendance() { return this.#attendance; }

  getAverage() {
    return (this.#g1 + this.#g2 + this.#g3) / 3;
  }
}

let studentsList = [];
let nameInput = document.getElementById('studentName');
let g1Input = document.getElementById('grade1');
let g2Input = document.getElementById('grade2');
let g3Input = document.getElementById('grade3');
let attInput = document.getElementById('attendance');
let errorBox = document.getElementById('errorBox');
let studentsDiv = document.getElementById('studentsDiv');
let reportDiv = document.getElementById('reportDiv');

document.getElementById('addBtn').onclick = function() {
  try {
    errorBox.innerHTML = '';
    let s = new Student(nameInput.value, g1Input.value, g2Input.value, g3Input.value, attInput.value);
    studentsList.push(s);
    studentsDiv.innerHTML += '<p>' + s.name + ' - Average: ' + s.getAverage().toFixed(2) + '</p>';
    nameInput.value = '';
    g1Input.value = '';
    g2Input.value = '';
    g3Input.value = '';
    attInput.value = '';
  } catch (error) {
    errorBox.innerHTML = error.message;
  }
};

document.getElementById('mercyBtn').onclick = function() {
  let struggling = studentsList.filter(function(s) {
    let avg = s.getAverage();
    if (avg >= 40 && avg <= 49) {
      return true;
    }
    return false;
  });

  let newAverages = struggling.map(function(s) {
    return s.getAverage() + 5;
  });

  let total = newAverages.reduce(function(sum, avg) {
    return sum + avg;
  }, 0);

  let generalAverage = 0;
  if (struggling.length > 0) {
    generalAverage = total / struggling.length;
  }

  let names = struggling.map(function(s) { return s.name; }).join(', ');

  if (struggling.length == 0) {
    reportDiv.innerHTML = '<p>No struggling students. Count: 0</p>';
  } else {
    reportDiv.innerHTML = '<p>Struggling Students Count: ' + struggling.length + '</p>' + '<p>Names: ' + names + '</p>' + '<p>General Average After Mercy: ' + generalAverage.toFixed(2) + '</p>';
  }
};