// Week 10 - Customer Database

// Select database
use("1BF25CS078");

// Create customers collection
db.createCollection("Customers");

// Insert customer documents
db.Customers.insertMany([
    {
        Cust_id: 101,
        Acc_Bal: 1500,
        Acc_Type: "Z"
    },
    {
        Cust_id: 102,
        Acc_Bal: 800,
        Acc_Type: "Z"
    },
    {
        Cust_id: 103,
        Acc_Bal: 2000,
        Acc_Type: "Z"
    },
    {
        Cust_id: 101,
        Acc_Bal: 1000,
        Acc_Type: "Z"
    },
    {
        Cust_id: 104,
        Acc_Bal: 2500,
        Acc_Type: "S"
    },
    {
        Cust_id: 102,
        Acc_Bal: 600,
        Acc_Type: "Z"
    },
    {
        Cust_id: 105,
        Acc_Bal: 3000,
        Acc_Type: "S"
    }
]);

// 1. Display all customer documents
db.Customers.find();

// 2. Find total account balance for each customer
// for account type Z where total balance is greater than 1200
db.Customers.aggregate([
    {
        $match: {
            Acc_Type: "Z"
        }
    },
    {
        $group: {
            _id: "$Cust_id",
            total_balance: {
                $sum: "$Acc_Bal"
            }
        }
    },
    {
        $match: {
            total_balance: {
                $gt: 1200
            }
        }
    }
]);

// 3. Find minimum and maximum account balance
// for each customer
db.Customers.aggregate([
    {
        $group: {
            _id: "$Cust_id",
            minimum_balance: {
                $min: "$Acc_Bal"
            },
            maximum_balance: {
                $max: "$Acc_Bal"
            }
        }
    }
]);

// 4. Export the Customers collection as CSV
// Use MongoDB Compass export option

// 5. Import the Customers.csv file
// Use MongoDB Compass import option
