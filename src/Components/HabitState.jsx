import { Box, Typography } from "@mui/material";
import React from "react";
import { useHabitStore } from "../store/store";

const HabitState = () => {
  const { habits } = useHabitStore();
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
    <div>
      {habits.length >= 1 &&(
      <Box sx={{ mt: 4 }}>
      <Typography variant="h6">Habit Statistics</Typography>
      <Box sx={{ mt: 1, flexDirection: "column", display: "flex", gap: 1 }}>
        <Typography variant="body3">Total Habits: {habits.length}</Typography>
        <Typography variant="body3">Completed Today: {habits.filter(habit => habit.completedDates.includes(new Date().toISOString().split("T")[0])).length}</Typography>
        <Typography variant="body3">Longest Streak: {Math.max(...habits.map(habit => calculateStreak(habit)))} days</Typography>
      </Box>
    </Box>
    )}
    </div>
  );
};

export default HabitState;
