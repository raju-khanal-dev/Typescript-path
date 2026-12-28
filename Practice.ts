function powerCalculation(a: number, b: number) {
  return Math.pow(a, b);
}

let num: unknown;
num = 10;
if (typeof num === "number") {
  console.log(powerCalculation(num, 2));
}

//Some array ;

let user: string[] = [];
user.push("Raju");
user.push("Wit");
user.push("Geeks");
user.push("INDOMITABLE");
for (let u of user) {
  console.log(u.toUpperCase());
}

//some tuple;

let Multiple_User_Details: [number, string, string?][] = [];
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

interface Iuser {
  fname: string;
  lname: string;
}
const getFullname = (user: Iuser): string => {
  return `${user.fname} ${user.lname}`;
};
console.log(
  getFullname({
    fname: "raju",
    lname: "khanal",
  }),
);

interface Iusers {
  _id: number;
  name: string;
  email: string;
  password: string;
  display: () => string;
}
let userrrr1: Iusers = {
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
const getTheTotal = (...total: number[]): number => {
  return total.reduce((prev, current) => {
    return prev + current;
  }, 0);
};
console.log(getTheTotal(1, 2, 3, 4, 5, 6, 33));

const TupleFunction = (tuple: [string, number, string][]): void => {
  console.log(tuple);
};
TupleFunction([
  ["raju", 1, "khanal"],
  ["wit", 100, "geeks"],
]);

//some Of stuff on generic type of ts

type SuMt<T> = (a: T, b: T) => T;

const sum: SuMt<number> = function (a, b) {
  return a + b;
};
console.log(sum(100, 200));

function sub<T, U>(a: T, b: U) {
  return {
    a,
    b,
  };
}
console.log(sub<number, string>(100, "2000"));

type Name<T> = (f_name: T, l_name: T) => T;
const fullName: Name<string> = (fname, lname) => {
  return fname + lname;
};
console.log(fullName("raju", "khanal"));

type name<T> = (para: T[]) => T[];

const names: name<string> = (n) => {
  return n;
};
console.log(names(["raju", "khanal", "wit", "geeks"]));

type tuplpe = [string, string][];
let creating: tuplpe = [
  ["raju", "wit"],
  ["khanal", "geeks"],
];

console.log(creating);
