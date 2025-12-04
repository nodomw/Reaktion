import "./App.css";
import Input from "./Input";
import Request from "./Request";
import Counter from "./Counter";

function App() {
  return (
    <>
      <div className="container">
        <Counter />
      </div>
      <div className="padded">
        <Input />
        <Request />
      </div>
    </>
  );
}

export default App;
