import Input from './Input.jsx';
import {useRef} from 'react';
import Modal from './Modal.jsx';
export default function NewProject({onAdd ,onCancel}) {
    const modal = useRef();
    const Title= useRef();
    const Description= useRef();
    const DueDate= useRef();
    function handleSave(){
    const enteredTitle = Title.current.value;
    const enteredDescription = Description.current.value;
    const enteredDueDate = DueDate.current.value;

    if(enteredTitle.trim()===' '||enteredDescription.trim()===' '||enteredDueDate.trim()===''){
      modal.current.open();
      return;
    }
      onAdd(
        {Title: enteredTitle,
         Description: enteredDescription,
         DueDate: enteredDueDate
        }
      );

}
    return(
    <>
    <Modal ref = {modal} buttonCaption = "okay">
        <h2 className = "text-xl font-bold text-stone-500 my-4 " >Invalid Input</h2>
        <p className = "text-stone-400 mb-4">Oops ...looks like you forgot to enter a value.</p>
        <p className ="text-stone-400 mb-4">Please make sure you provide a valid value for every input field.</p>
    </Modal>
      <div className = "w-[35rem] mt-16">
        <menu className = "flex items-center justify-end gap-4 my-4">
            <li><button className = "text-stone-800 hover:text-stone-950" onClick = {onCancel}>Cancel</button></li>
            <li><button className= "px-6 py-2 bg-stone-800 text-stone-50 hover:bg-stone-950" onClick = {handleSave} >Save</button></li>
                 </menu>
    <div>
       <Input type = 'text' ref ={Title} label = "Title" />
       <Input ref ={Description} label = "Description" textarea />
       <Input type = 'date' ref ={DueDate}  label = "Due Date"/>
     </div>
     </div>  
       </> 
    );
    
}
