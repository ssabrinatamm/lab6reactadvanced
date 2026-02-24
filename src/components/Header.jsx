import React from 'react';
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, Badge, Box } from "@mui/material";
import "../styles/Header.css"
import {useName} from '../context/NameContext'

const Header = () => {
  const {username} = useName();

  return (
    <div>
      <header> 
        <AppBar position="fixed" sx={{ backgroundColor: "#9576c3" }}>
          <Toolbar>
            <Typography variant="h6" sx={{fontWeight: 'bold', flexGrow: 1}}>
              Welcome {username ? `${username}`: ''} to CodeCraft Intranet!
            </Typography>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/EmployeeManagement">Employee Management</Button>
          </Toolbar>
        </AppBar>
        <Toolbar />
      </header>
    </div>
  );
};

export default Header;
