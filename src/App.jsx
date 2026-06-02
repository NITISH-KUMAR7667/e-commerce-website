import { Outlet } from 'react-router-dom';
import './App.css';
import Navitems from "./components/Navitems"; // Ensure correct path
import Footer from './components/Footer'; // Ensure correct path

function App() {
  return (
    <>
      <Navitems/>
      <div className="min-vh-100"> 
        <Outlet/>
        </div>
      <Footer/>
    </>
  );
}

export default App;
