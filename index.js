"use strict";
//variable decalaration method in TS
//let const var
//? data Type
//number
let a = 100; //Type inference
console.log(a);
//string
let b; //Type annotation
b = "hello";
console.log(b);
//boolean
let isTrue; //Type annotation
isTrue = true;
if (isTrue) {
    console.log("HeLLo");
}
//null
let d; //Type annotation
d = null;
console.log(d);
//undefined
let e; // type annotation
e = undefined;
console.log(undefined);
//?NonPremitive data type
//array
let h; //Type annotation
h = [1, 2, 3, 43, 45];
h.push(100);
console.log(h);
//?extra in ts
//any ->disabled type checking for a value same as js .. Runtime Error Occured;
let aa;
aa = 1000;
aa = "String"; // Even number toUpperCase is accepted here so RuntimeError
console.log(aa.toUpperCase());
//unknown-> accept any value type checking before using it
let bb;
bb = 12;
bb = "STRInsdnasdhqajkdhqa";
if (typeof bb === "string") {
    console.log(bb.toUpperCase());
}
//?type inference-> Ts hanlde it by it self no need to explictly define the type of a data;
let ab = 100;
ab = 200;
console.log(ab);
//?type annotation->explictly define the datatype of a variable;
let bc = 1000;
bc = 10000;
console.log(bc);
//? array
let number = ["name", "address", "city", "DOB in Word"]; //Type annotation
console.log(number);
for (let a of number) {
    console.log(a);
}
//?Tuple
let SingleUserDetail = [
    "raju khanal",
    "BharatPur",
    19,
    true,
];
console.log(SingleUserDetail[0]);
console.log(SingleUserDetail[1]);
console.log(SingleUserDetail[2]);
console.log(SingleUserDetail[3]);
//? array of a tuple
let userss = [];
userss.push([1, "raju", "Bharatpur", 9761]);
let Update = userss.map((value) => {
    return value[2].toUpperCase();
});
console.log(Update[0]);
console.log(userss[0][0]);
//object
let User = {
    _id: 1,
    name: "raju khanal",
    email: "rjau@gmail.com",
    password: "rajujdndkadnd",
};
console.log(User);
let user1 = {
    _id: 1,
    name: "raju",
    email: "raju@gmail.com",
    password: "raju",
};
let user2 = {
    _id: 2,
    name: "wit",
    email: "wit@gmail.com",
    password: "wit",
};
console.log(user1);
console.log(user2);
//enum-Enumeration is the typeScript feature that allows us to define the set of names
//-constants...
var Status;
(function (Status) {
    Status["pending"] = "pending";
    Status["shipped"] = "shipped";
    Status["preparing"] = "preparing";
    Status["delivered"] = "delivered";
})(Status || (Status = {}));
let userOrder = {
    _id: 1,
    name: "Raju",
    address: "BharatPur SaptaGandaki chowk",
    order: ["burger", "pizza"],
    status: Status.pending,
    displayOrder: () => {
        return `${userOrder.name} ${userOrder.order} ${userOrder.status}`;
    },
};
let orderCompleted = {
    _id: 1,
    name: "raju",
    address: "BhratPur SaptaGandaki chowk",
    order: ["burger", "pizza"],
    status: Status.delivered,
    displayOrder: () => {
        return `${orderCompleted.name} ${orderCompleted.order} ${orderCompleted.status}`;
    },
};
console.log(userOrder.displayOrder());
console.log(orderCompleted.displayOrder());
//numbered enum
var Role;
(function (Role) {
    Role[Role["admin"] = 0] = "admin";
    Role[Role["user"] = 100] = "user";
    Role[Role["owner"] = 101] = "owner";
})(Role || (Role = {}));
console.log(Role.admin);
console.log(Role.user);
console.log(Role.owner);
//function
const sum = (a, b) => {
    return a + b;
};
console.log(sum(100, 200));
const getFullname = (name) => {
    console.log(name.first_name + name.last_name);
};
getFullname({
    first_name: "raju",
    last_name: "khanal",
});
const getUseer = (user) => {
    console.log(user.first_name, user.last_name);
    if (user.age !== undefined) {
        console.log(user.age);
    }
};
getUseer({
    first_name: "raju",
    last_name: "khanal",
});
let arr = [1, 2, 23, 3, 344];
console.log(arr);
let ser1 = {
    _id: 1,
    name: "raju",
    email: "raju@gmail.com",
    password: "raju",
};
console.log(ser1);
let add = (a, b) => {
    return a + b;
};
console.log(add(100, 200));
let detail = [
    ["raju", "khanal"],
    ["wit", "geeks"],
];
console.log(detail);
let id = 1;
id = "Raju";
console.log(id);
let registratio = {
    name: "raju",
    email: "raju@gmail.com",
    password: "raju",
    phone: 99999999,
};
console.log(registratio);
let log = {
    number: 987363873,
    password: "raju",
};
console.log(log);
let res = "success";
res = "reject";
res = "error";
console.log(res);
let US = {
    name: "raju",
    password: "rajku",
    address: {
        city: "DONTKNOW",
    },
};
console.log(US);
//*class
class Parent {
    name;
    #email;
    password;
    constructor(name, email, password) {
        this.name = name;
        this.#email = email;
        this.password = password;
    }
    changeEmail(email) {
        this.#email = email;
    }
    getEmail() {
        return this.#email;
    }
}
class child extends Parent {
    constructor(name, email, password) {
        super(name, email, password);
    }
    getPassword() {
        return this.password;
    }
}
console.log("-----");
const obj1 = new child("raau", "rjau@gmail.com", "iasd");
console.log(obj1);
console.log(obj1.getEmail());
obj1.changeEmail("wit@gmail.com");
console.log(obj1.getEmail());
console.log(obj1.getPassword());
