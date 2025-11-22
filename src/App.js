import { BrowserRouter, Routes, Route } from "react-router-dom";
import Counter from "./pages/Counter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/count" element={<Counter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
