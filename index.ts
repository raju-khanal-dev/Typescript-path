//variable decalaration method in TS
//let const var

//? data Type
//number
let a = 100; //Type inference
console.log(a);
//string
let b: string; //Type annotation
b = "hello";
console.log(b);
//boolean
let isTrue: boolean; //Type annotation
isTrue = true;
if (isTrue) {
  console.log("HeLLo");
}
//null
let d: null; //Type annotation
d = null;
console.log(d);
//undefined
let e: undefined; // type annotation
e = undefined;
console.log(undefined);

//?NonPremitive data type
//array
let h: number[]; //Type annotation
h = [1, 2, 3, 43, 45];
h.push(100);
console.log(h);

//?extra in ts
//any ->disabled type checking for a value same as js .. Runtime Error Occured;
let aa: any;
aa = 1000;
aa = "String"; // Even number toUpperCase is accepted here so RuntimeError
console.log(aa.toUpperCase());

//unknown-> accept any value type checking before using it
let bb: unknown;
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
let bc: number = 1000;
bc = 10000;
console.log(bc);
//? array
let number: string[] = ["name", "address", "city", "DOB in Word"]; //Type annotation
console.log(number);
for (let a of number) {
  console.log(a);
}

//?Tuple
let SingleUserDetail: [string, string, number, boolean] = [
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
let userss: [number, string, string, number][] = [];
userss.push([1, "raju", "Bharatpur", 9761]);

let Update = userss.map((value) => {
  return value[2].toUpperCase();
});

console.log(Update[0]);
console.log(userss[0][0]);
