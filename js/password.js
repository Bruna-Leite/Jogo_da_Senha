function create (mode){
     let password = "";
     for (let n=0; (n<5); n++){  
          if (mode==="numbers"){
               let number=Math.trunc(Math.random()*10);
               password+=number;
          }
          if (mode==="alphanumbers") {
               let variable=Math.trunc(Math.random()*91);
               let verification=(((variable >= 65)&&(variable <= 90))||((variable >= 48)&&(variable <= 57)));
               while (verification==false){
                    variable=Math.trunc(Math.random()*91);
                    verification=(((variable >= 65)&&(variable <= 90))||((variable >= 48)&&(variable <= 57)));
               }
               let slot=String.fromCharCode(variable);
               password+=slot;
          }
     }
     return password;
}
export default create;