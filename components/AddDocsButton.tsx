"use client"
import { Button } from "./ui/button";

const AddDocsButton = ({userId, email} : AddDocumentBtnProps) => {
  const addDocHandler = async () => {
    
  }
  return (
    <div>
      <Button className="bg-indigo-400 hover:bg-indigo-600 text-white" onClick={addDocHandler}>Start a blank document</Button>
    </div>
  );
};

export default AddDocsButton;
