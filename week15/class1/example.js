const employees = [
    { name: "Alice", age: 30, department: "HR", salary: 50000, monthsEmployed: 12 },
    { name: "Bob", age: 25, department: "Engineering", salary: 60000, monthsEmployed: 9 },
    { name: "Charlie", age: 35, department: "Sales", salary: 70000, monthsEmployed: 5 }
];

function calculateAnnualBonus(employee) {
    const annualBonus = (employee.salary * employee.monthsEmployed) / 12;
    return annualBonus;
}

employees.forEach(employee => {
    const bonus = calculateAnnualBonus(employee);
    console.log(`Empleado: ${employee.name}, Bono Anual: RD$${bonus.toFixed(2)}`);
});