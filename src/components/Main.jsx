import "../styles/Main.css"; 
import {Link} from 'react-router-dom'
import Button from '@mui/material/Button';

const Main = ({title, children}) => {
    return (
      <div>
        <main>
          <h2>{title}</h2>
          {children}
        </main>
      </div>
    );
  };
  
  export default Main;