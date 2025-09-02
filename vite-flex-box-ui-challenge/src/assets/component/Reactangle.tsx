import React from 'react'

export default function Reactangle() {
  return (
    <div>
      <div
        className="reactangle"
        style={{
          height: "20vh",
          width: "70vh",
          backgroundColor: "red",
          alignItems: "self-start",
          position: "absolute",
          justifyContent: "space-between",
        }}
      ></div>
      <div
        className="reactangle"
        style={{
          height: "20vh",
          width: "70vh",
          backgroundColor: "red",
          alignItems: "self-start",
          justifyContent: "space-between",
          // position: "static",
        }}
      ></div>
    </div>
  );
}
