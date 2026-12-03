const hoursWorked = 35;
const hourlyRate = 25;

function calculateOvertimeHours(hoursWorked) {
    if (hoursWorked > 40) {
        return hoursWorked - 40;
    }
    return 0;
}

function calculateGrossPay(hoursWorked, hourlyRate)
    {
        let grossPay;

    if (hoursWorked > 40) {
        const overtimeHours = calculateOvertimeHours(hoursWorked);
        grossPay = (40 * hourlyRate) + (overtimeHours * hourlyRate * 1.5);
        console.log("Overtime Hours Worked: " + overtimeHours);
    } 
    else {grossPay = hoursWorked * hourlyRate;
        console.log("No Overtime Worked.");
    }
    
    return grossPay;
}

const employeeGrossPay = calculateGrossPay(hoursWorked, hourlyRate);

console.log("Hours Worked: " + hoursWorked);
console.log("Hourly Rate: " + hourlyRate);
console.log("Gross Pay: "+ employeeGrossPay);