:- HOW TS WORK

->TypeScript code development Time -> tsc typescript complier convert type script into Javascript at runTime or build time.. and then Js will be the render on the browser;
means internally js will run even the code is written in Ts at last js will be executed at runtime...Cause Node only understand the JavaScript code.

TYPE ANNOTATION && TYPE INFERENCE

=> Type annotation means programmer set the type of a variable that will be reassign in the future.. Explicitly Written by the programmer....
eg:-let variable_name:string;
variable_name now must be a string...

=>Type inference means ts compiler check and assign the type of a variable.
implicit..
eg:-const variable_name="Raju Khanal";
console.log(variable_name);

main feature of TS:

1.typeSafety
2.error handling

extradata Type IN ts :-
any,unknown
any means skip the type checking for the specific varaiable . same as js
unknown means skip the type checking but before it comes in use always check the type and then execute ...

example of any and unknown;

1. let variable_name:any;
   variable_name=12;
   variable_name=String;
   variable_name=Boolean;\
   variable_name=null;
   console.log(variable_name); // it doesnot show any error for now but at run time it could be an error...

2.let variable_name:unknown;
variable_name="String";
variable_name=100000;

if(typeof variable_name === "number"){
console.log(Math.pow(variable_name,,2));
}// it will only executed when the type of variable_name is only number;

:-END BASIC......
