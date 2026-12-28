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

//object

let User: {
  readonly _id: number;
  name: string;
  email: string;
  readonly password: string;
} = {
  _id: 1,
  name: "raju khanal",
  email: "rjau@gmail.com",
  password: "rajujdndkadnd",
};
console.log(User);

//interface

interface User {
  readonly _id: number;
  name: string;
  email: string;
  password: string;
}
let user1: User = {
  _id: 1,
  name: "raju",
  email: "raju@gmail.com",
  password: "raju",
};
let user2: User = {
  _id: 2,
  name: "wit",
  email: "wit@gmail.com",
  password: "wit",
};
console.log(user1);
console.log(user2);

//enum-Enumeration is the typeScript feature that allows us to define the set of names
//-constants...
enum Status {
  pending = "pending",
  shipped = "shipped",
  preparing = "preparing",
  delivered = "delivered",
}
interface CUSTOMER {
  readonly _id: number;
  name: string;
  email?: string;
  readonly password?: string;
  address: string;
  order: string[];
  status: Status;
  displayOrder: () => string;
}
let userOrder: CUSTOMER = {
  _id: 1,
  name: "Raju",
  address: "BharatPur SaptaGandaki chowk",
  order: ["burger", "pizza"],
  status: Status.pending,
  displayOrder: () => {
    return `${userOrder.name} ${userOrder.order} ${userOrder.status}`;
  },
};
let orderCompleted: CUSTOMER = {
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
enum Role {
  admin,
  user = 100,
  owner,
}
console.log(Role.admin);
console.log(Role.user);
console.log(Role.owner);

//function
const sum = (a: number, b: number): number => {
  return a + b;
};
console.log(sum(100, 200));

const getFullname = (name: { first_name: string; last_name: string }): void => {
  console.log(name.first_name + name.last_name);
};
getFullname({
  first_name: "raju",
  last_name: "khanal",
});

//function using interface

interface Userss {
  first_name: string;
  last_name: string;
  age?: number;
}

const getUseer = (user: Userss): void => {
  console.log(user.first_name, user.last_name);
  if (user.age !== undefined) {
    console.log(user.age);
  }
};

getUseer({
  first_name: "raju",
  last_name: "khanal",
});

//* type alias->(object + any)

type arr = number[];

let arr: arr = [1, 2, 23, 3, 344];
console.log(arr);

type user = {
  _id: number;
  name: string;
  email: string;
  password: string;
};

let ser1: user = {
  _id: 1,
  name: "raju",
  email: "raju@gmail.com",
  password: "raju",
};
console.log(ser1);

type addTwoNumber = (aa: number, bb: number) => number;
let add: addTwoNumber = (a, b) => {
  return a + b;
};
console.log(add(100, 200));

type Details = [string, string][];
let detail: Details = [
  ["raju", "khanal"],
  ["wit", "geeks"],
];
console.log(detail);

//* union (|) & intersection (&)
type ID = number | string;
let id: ID = 1;
id = "Raju";
console.log(id);

type login = {
  email: string;
  password: string;
};
type registration = {
  name: string;
  phone?: number;
} & login;

let registratio: registration = {
  name: "raju",
  email: "raju@gmail.com",
  password: "raju",
  phone: 99999999,
};
console.log(registratio);

type loginn = {
  number: number;
  password: string;
};
type login2 = {
  email: string;
  password: string;
};
type loggedMethod = loginn | login2;
let log: loggedMethod = {
  number: 987363873,
  password: "raju",
};
console.log(log);

//* type literal
type response = "success" | "reject" | "error";
let res: response = "success";
res = "reject";
res = "error";
console.log(res);

//*generic type

type useR<T> = {
  name: string;
  password: string;
  address: T;
};

let US: useR<{ city: string }> = {
  name: "raju",
  password: "rajku",
  address: {
    city: "DONTKNOW",
  },
};
console.log(US);
//*class
class Parent {
  public name: string;
  #email: string;
  protected password: string;
  constructor(name: string, email: string, password: string) {
    this.name = name;
    this.#email = email;
    this.password = password;
  }

  changeEmail(email: string) {
    this.#email = email;
  }
  getEmail(): string {
    return this.#email;
  }
}
class child extends Parent {
  constructor(name: string, email: string, password: string) {
    super(name, email, password);
  }
  getPassword(): string {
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
