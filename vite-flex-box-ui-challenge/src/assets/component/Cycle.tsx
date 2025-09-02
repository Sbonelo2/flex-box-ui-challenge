import React from 'react'

export default function Cycle() {
  return (
    <div>
      <div
        className="cycle"
        style={{
          height: "40vh",
          width: "20vh",
          backgroundColor: "blue",
          borderRadius: "50%",
          //   alignContent:"start"
          display: "inline-block",
          // align-items:"end",
          alignItems: "end",
          justifyContent: "space-between",
        }}
      ></div>

      <div></div>
    </div>
  );
}
