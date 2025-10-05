import { Outlet } from "react-router";
import Navbar from "./component/Navbar";

function App() {
  return (
    <div className="dark w-full text-secondry bg-primary min-h-screen">
      <div className="w-full">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
}

export default App;
