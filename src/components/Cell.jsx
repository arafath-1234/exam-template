import React from "react";

export default function Cell({ value ,onClick}) {
     const styles = {
        backgroundColor: "lightgray",
        border: "1px solid black",
        fontSize: "1.5rem",
        cursor: "pointer",
        width: "80px",
        height: "80px",
        
    }

  return (
    <div className="square" onClick ={ onClick} style={styles}>
        {value} 
    </div>
  );
}