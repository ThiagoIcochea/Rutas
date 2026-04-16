import{Routes,route} from "react-router-dom";
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Service from './pages/Service';
import Blog from './pages/Blog';

function App(){
   return(
      <Navbar/>
   );
}

export default App;