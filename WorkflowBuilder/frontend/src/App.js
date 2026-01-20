import { Toolbar } from './workflow/Toolbar';
import { SubmitButton } from './workflow/SubmitButton';
import {Canvas} from "./workflow/Canvas";

function App() {
  return (
    <div>
      <Toolbar />
      <Canvas />
      <SubmitButton />
    </div>
  );
}

export default App;
