
// week 11 - student database

// select database
use("1BF25CS078");

// remove existing collection if it exists
db.student2.drop();

// create student collection
db.createCollection("student2");

// insert student documents
db.student2.insertMany([
    {
        Rollno: 10,
        Name: "ABC",
        Age: 20,
        ContactNo: "9876543210",
        Email_Id: "abc@gmail.com"
    },
    {
        Rollno: 11,
        Name: "ABC",
        Age: 21,
        ContactNo: "9876543211",
        Email_Id: "abc11@gmail.com"
    },
    {
        Rollno: 12,
        Name: "Rahul",
        Age: 22,
        ContactNo: "9876543212",
        Email_Id: "rahul@gmail.com"
    },
    {
        Rollno: 13,
        Name: "Priya",
        Age: 19,
        ContactNo: "9876543213",
        Email_Id: "priya@gmail.com"
    },
    {
        Rollno: 14,
        Name: "Arjun",
        Age: 23,
        ContactNo: "9876543214",
        Email_Id: "arjun@gmail.com"
    }
]);

// 1. display all student records
db.student2.find();

// 2. update email id of student with roll number 10
db.student2.updateOne(
    { Rollno: 10 },
    {
        $set: {
            Email_Id: "newabc@gmail.com"
        }
    }
);

// 3. update name of student with roll number 11
db.student2.updateOne(
    { Rollno: 11 },
    {
        $set: {
            Name: "FEM"
        }
    }
);

// 4. display updated student records
db.student2.find();

// 5. count total student records
db.student2.countDocuments();

// 6. export student collection as CSV
// use MongoDB Compass export option

// 7. import Students.csv file
// use MongoDB Compass import option
