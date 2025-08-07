import { useState } from "react";
const useToggle=(defaultVal)=>{
    const [value, setValue]= useState(defaultVal);
function toggleValue(val){
    if(typeof val !='boolean'){
        setValue(!value);
        console.log("if statement");
    }else{
        setValue(val);
        console.log("else statement");
    }
}
return [value,toggleValue];
}
export default useToggle;