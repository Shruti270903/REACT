import React, { useEffect } from 'react'

// function Counters({counter, data}){
//     const getCounter=()=>{
//         console.log("call only");
//     }
//     getCounter();
//     return(
//         <div>
//             <h1>{counter}</h1>
//             <h1>{data}</h1>
//         </div>
//     )
// }


// const Counters = ({count, data}) => {
//     const handleCounter=()=>{
//     console.log("handle counter called");
//     }
//     const handleData=()=>{
//         console.log("handle data called",{data})
//     }
    
//     useEffect(()=>{
        
//         handleData();
//     },[])
//     useEffect(()=>{
//         handleCounter();
//     },[data]);
//     // handleCounter();
//   return (
//     <div>
//       <h1>Counter value: {count}</h1>
//       <h2>Data value: {data}</h2>
//     </div>
//   )
//}
const Counters = ({count, data}) => {

    useEffect(()=>{
        console.log("mounting phase only");
    },[]);


    useEffect(()=>{
        console.log("update phase only");
    },[count]);
    
      useEffect(()=>{
        console.log("unmount phase only");
    },[]);


  return (
    <div>
      <h1>Counter Value{count}</h1>
      <h1>Data Value{data}</h1>
    </div>
  )
}
export default Counters;
