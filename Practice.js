"use strict";
function powerCalculation(a, b) {
    return Math.pow(a, b);
}
let num;
num = 10;
if (typeof num === "number") {
    console.log(powerCalculation(num, 2));
}
//Some array ;
let user = [];
user.push("Raju");
user.push("Wit");
user.push("Geeks");
user.push("INDOMITABLE");
for (let u of user) {
    console.log(u.toUpperCase());
}
//some tuple;
let Multiple_User_Details = [];
Multiple_User_Details.push([1, "Raju Khanal", "hasPassport"]);
Multiple_User_Details.push([2, "Wit GeeKs"]);
Multiple_User_Details.push([3, "Indomitable", "hasPassport"]);
let hasPasssport = Multiple_User_Details.filter((user) => {
    return user.find((f) => f === "hasPassport");
});
let noPassport = Multiple_User_Details.filter((userss) => {
    return !userss.find((u) => u === "hasPassport");
});
console.log(hasPasssport);
console.log(noPassport);
const getFullname = (user) => {
    return `${user.fname} ${user.lname}`;
};
console.log(getFullname({
    fname: "raju",
    lname: "khanal",
}));
let userrrr1 = {
    _id: 1,
    name: "raju",
    email: "raju@gmail.com",
    password: "asndd",
    display: function dis() {
        return this.name;
    },
};
let res = userrrr1.display();
console.log(typeof res); //return is string on type defination structure
//some ts Stuff
//calculating the total
const getTheTotal = (...total) => {
    return total.reduce((prev, current) => {
        return prev + current;
    }, 0);
};
console.log(getTheTotal(1, 2, 3, 4, 5, 6, 33));
const TupleFunction = (tuple) => {
    console.log(tuple);
};
TupleFunction([
    ["raju", 1, "khanal"],
    ["wit", 100, "geeks"],
]);
const sum = function (a, b) {
    return a + b;
};
console.log(sum(100, 200));
function sub(a, b) {
    return {
        a,
        b,
    };
}
console.log(sub(100, "2000"));
const fullName = (fname, lname) => {
    return fname + lname;
};
console.log(fullName("raju", "khanal"));
const names = (n) => {
    return n;
};
console.log(names(["raju", "khanal", "wit", "geeks"]));
let creating = [
    ["raju", "wit"],
    ["khanal", "geeks"],
];
console.log(creating);
