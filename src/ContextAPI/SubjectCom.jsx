import { useContext } from 'react';
import {SubjectContext} from "./ContextData";

const SubjectCom = () => {
  const subject=useContext(SubjectContext)
  return (
    <div style={{backgroundColor:'magenta', padding:'10px'}}>
      <h1>Subject is : {subject}</h1>
      
    </div>
  )
}

export default SubjectCom
