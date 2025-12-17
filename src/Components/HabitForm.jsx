import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField } from "@mui/material";
import React, { useState } from "react";
import { useHabitStore } from "../store/store";

const HabitForm = () => {
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState("Daily");

  const { habits, addHabit } = useHabitStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "") return;
    addHabit(name, frequency);
    setName("");
    setFrequency("Daily");
  };
  console.log(habits);
  return (
    <form onSubmit={handleSubmit}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 4 }}>
        <TextField
          label="Habit"
          value={name}
          placeholder="Enter habit name"
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Age</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={frequency}
          label="Frequency"
          onChange={(e) => setFrequency(e.target.value)}
        >
          <MenuItem value="Daily">Daily</MenuItem>
          <MenuItem value="Weekly">Weekly</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained" color="primary" type="submit">
        Add Habit
      </Button>
      </Box>
    </form>
  );
};

export default HabitForm;
