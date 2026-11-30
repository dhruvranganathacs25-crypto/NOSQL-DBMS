// week 12 - employee database

// select database
use("1BF25CS078");

// remove existing collection if it exists
db.employees.drop();

// create employee collection
db.createCollection("employees");

// insert employee documents
db.employees.insertMany([
    {
        EmpId: 10,
        Name: "ABC",
        Age: 25,
        Dept: "IT",
        Salary: 60000,
        Email_Id: "abc@gmail.com"
    },
    {
        EmpId: 11,
        Name: "ABC",
        Age: 30,
        Dept: "HR",
        Salary: 45000,
        Email_Id: "abc11@gmail.com"
    },
    {
        EmpId: 12,
        Name: "Rahul",
        Age: 28,
        Dept: "IT",
        Salary: 70000,
        Email_Id: "rahul@gmail.com"
    },
    {
        EmpId: 13,
        Name: "Priya",
        Age: 35,
        Dept: "HR",
        Salary: 55000,
        Email_Id: "priya@gmail.com"
    },
    {
        EmpId: 14,
        Name: "Arjun",
        Age: 40,
        Dept: "Finance",
        Salary: 28000,
        Email_Id: "arjun@gmail.com"
    },
    {
        EmpId: 15,
        Name: "Sneha",
        Age: 32,
        Dept: "IT",
        Salary: 80000,
        Email_Id: "sneha@gmail.com"
    }
]);

// 1. display all employee records
db.employees.find();

// 2. display employee name and department only
db.employees.find(
    {},
    {
        _id: 0,
        Name: 1,
        Dept: 1
    }
);

// 3. find IT employees whose salary is greater than 50000
db.employees.find({
    Dept: "IT",
    Salary: { $gt: 50000 }
});

// 4. find employees aged between 25 and 35
// belonging to IT or HR departments
// sort by salary in descending order
db.employees.find({
    Age: { $gte: 25, $lte: 35 },
    Dept: { $in: ["IT", "HR"] }
}).sort({ Salary: -1 });

// 5. display top 3 highest paid employees
db.employees.find().sort({
    Salary: -1
}).limit(3);

// 6. update email id of employee with EmpId 10
db.employees.updateOne(
    { EmpId: 10 },
    {
        $set: {
            Email_Id: "newabc@gmail.com"
        }
    }
);

// 7. increase salary of all IT employees by 5000
db.employees.updateMany(
    { Dept: "IT" },
    {
        $inc: {
            Salary: 5000
        }
    }
);

// 8. update employee name from ABC to FEM
// for employee with EmpId 11
db.employees.updateOne(
    { EmpId: 11 },
    {
        $set: {
            Name: "FEM"
        }
    }
);

// 9. delete employees whose salary is less than 30000
db.employees.deleteMany({
    Salary: { $lt: 30000 }
});

// 10. display employee records after updates and deletion
db.employees.find();

// 11. count employees and calculate average and maximum salary
// department-wise
db.employees.aggregate([
    {
        $group: {
            _id: "$Dept",
            employee_count: { $sum: 1 },
            average_salary: { $avg: "$Salary" },
            maximum_salary: { $max: "$Salary" }
        }
    }
]);

// 12. display departments having average salary greater than 50000
db.employees.aggregate([
    {
        $group: {
            _id: "$Dept",
            average_salary: { $avg: "$Salary" }
        }
    },
    {
        $match: {
            average_salary: { $gt: 50000 }
        }
    }
]);

// 13. count total employee records
db.employees.countDocuments();
