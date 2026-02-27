import "./App.css";
import Badge from "./componint/Badge";
import Exam from "./componint/Exam";

function App() {
  return (
    <div>
      <h1>Info</h1>
      <Badge name="Ali" label="Frontend" value="Html"></Badge>
      <Badge name="Ahmad" label="Frontend" value="css"></Badge>
      <Badge name="sara" label="Backend" value="node.js"></Badge>
      <Exam name="Ali" label="Frontend" date="1402-2-4" score="78"></Exam>
      <Exam name="Ahmad" label="Frontend" date="1402-5-4" score="68"></Exam>
      <Exam name="sara" label="Backend" date="1402-7-4" score="98"></Exam>
    </div>
  );
}

export default App;
