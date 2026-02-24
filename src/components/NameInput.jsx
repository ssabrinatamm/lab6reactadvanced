import { TextField, Button, Box } from '@mui/material';
import { useName } from '../context/NameContext';

const NameInput = () => {
  const { inputRef, addName } = useName();

  const handleClick = () => {
    addName();
    inputRef.current.value = ''; 
  };

  return (
    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 3 }}>
      <TextField
        label="Enter your name here"
        variant="outlined"
        size="small"
        inputRef = {inputRef} 
        sx = {{
            '& .MuiOutlinedInput-root': {
                backgroundColor: 'white',
              },
              '& .MuiInputLabel-root': {
                color: 'grey',}, }}/>
      <Button variant="contained" sx={{ backgroundColor: '#b864d6' }} onClick={handleClick}>
        Update Header
      </Button>
    </Box>
  );
};

export default NameInput;