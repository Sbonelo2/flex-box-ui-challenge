import "./App.css";
import Reactangle from "./assets/component/Reactangle";
import Cycle from "./assets/component/Cycle";
import Square from "./assets/component/Square";

function App() {
  return (
    <>
      <div className="row">
        <Cycle />
        <Reactangle />
        <Cycle />
      </div>
      <div className="res">
        <Cycle />
        <Reactangle />
        <Cycle />
        
      </div>
      <div className="res">
        <Cycle />
        <Reactangle />
        <Cycle />
        
      </div>
      <div className="res">
        <Cycle />
        <Reactangle />
        <Cycle />
        <Square />
      </div>
      

      
    </>
  );
}

export default App;
