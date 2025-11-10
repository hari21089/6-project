function calculateGrade() {
 
  let dynamic = parseInt(prompt("Enter marks for Dynamics-1:"));
  let algebra = parseInt(prompt("Enter marks for Algebra-2:"));
  let equation = parseInt(prompt("Enter marks for Equation-3:"));
  let integral = parseInt(prompt("Enter marks for Integral-4:"));
  let calculous = parseInt(prompt("Enter marks for Calculous-5:"));
  let totalmarks = dynamic + algebra + equation + integral + calculous;
  let averagemark = totalmarks / 5;
  let grade;
  if (averagemark >= 90) {
    grade = "A+";
  } else if (averagemark >= 80) {
    grade = "A";
  } else if (averagemark >= 70) {
    grade = "B";
  } else if (averagemark>= 60) {
    grade = "C";
  } else if (averagemark >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }
 prompt("Total Marks of the Subeject: " + totalmarks + 
        "\nAverage Mark for overall Subject: " + averagemark + 
        "\nYour Grade: " + grade);
}