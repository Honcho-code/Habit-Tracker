import { Box, Container, Typography } from '@mui/material';
import HabitForm from './Components/HabitForm';
import HaboitList from './Components/HaboitList';
import HabitState from './Components/HabitState';
function App() {

  return (
    <Container>
      <Box>
        <Typography variant="h2" component="h1" gutterBottom align='center'>Habit Tracker</Typography>
        {/* form */}
        <HabitForm/>
        {/* list */}
        <HaboitList/>
        {/* stats */}
        <HabitState/>
      </Box>
    </Container>
  );
}

export default App;
