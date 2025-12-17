import React from "react";
import { useHabitStore } from "../store/store";
import { Box, Button, Grid, LinearProgress, Paper, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

const HabitList = () => {
  const { habits, removeHabit, toggleHabit } = useHabitStore();
  const today = new Date().toISOString().split("T")[0];

  const calculateStreak = (habit)=>{
    let streak = 0;
    const todayDate = new Date();

    while(true){
      const dateString = todayDate.toISOString().split("T")[0];
      if(habit.completedDates.includes(dateString)){
        streak++;
        todayDate.setDate(todayDate.getDate()-1)
      }else{
        break;
      }
    }
    return streak
  }

  return (
    <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
      {habits.map((habit) => (
        <Paper key={habit.id} elevation={2} sx={{ p: 2}}>
          <Grid container alignItems="center" justifyContent="space-between" gap={2}>
            <Grid xs={12} sm={6}>
              <Typography variant="h6">{habit.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {habit.frequency}
              </Typography>
            </Grid>
            <Grid xs={12} sm={6}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                    gap: 1,
                }}
              >
                <Button variant="outlined" color={
                    habit.completedDates.includes(today) ? "success" : "primary"
                } startIcon={<CheckCircleIcon />} onClick={() => toggleHabit(habit.id, today)}>
                  {habit.completedDates.includes(today)
                    ? "Completed"
                    : "Mark Complete"}
                </Button>
                <Button variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={()=>removeHabit(habit.id)}>
                  Remove
                </Button>
              </Box>
            </Grid>
          </Grid>
          <Box sx={{ mt: 2 }}>
            <Typography>Current Streak : {calculateStreak(habit)}</Typography>
            <LinearProgress variant="determinate" value={(calculateStreak(habit)/30) * 100} sx={{mt: 1}} />
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default HabitList;
