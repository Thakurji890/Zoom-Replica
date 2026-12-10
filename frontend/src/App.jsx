import Landing from "./pages/LandingPage";
import Authentication from "./pages/Authentication";
import { BrowserRouter, Routes, Route } from "react-router";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Authentication />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
