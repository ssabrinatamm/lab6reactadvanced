import '../styles/Main.css' 
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import { AppBar, Toolbar, Typography, Badge, Box } from "@mui/material";
import Main from '../components/Main';
import NameInput from '../components/NameInput';

const Home = () => {
  return (
    <div className="home">
        <Main title = "Highlights"> 
          <h3>Remember to live our our values</h3>
            <ol> 
              <li>Relentless Learning and Growth</li>
              <li>Creative Problem Solving</li>
              <li>Curiosity-Driven Exploration</li>
            </ol>
            <h3>Upcoming Events</h3>
            <ul> 
              <li><strong>Feb 7: </strong>Employee Hack-a-ston</li>
              <li><strong>Mar 7: </strong>Food Bank Volunteering</li>
              <li><strong>Apr 4: </strong>Company Retreat</li>
            </ul>  
        </Main>
        <Main title = "Latest Events">
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi laudantium eos atque sed debitis eum deleniti cumque saepe aut voluptatibus, dolores commodi corporis quibusdam
              numquam perferendis, molestias tenetur suscipit!.</p>
          <img src = "https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"/>
          <img src = "https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
        </Main>
        <Main>
          <NameInput />
        </Main>

    </div>
  );
};

export default Home;
