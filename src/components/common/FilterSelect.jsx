import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const FilterSelect = ({ label, options = [], value, onChange, fullWidth = false, size = 'small' }) => {
  return (
    <FormControl fullWidth={fullWidth} size={size} sx={{ minWidth: 120 }}>
      {label && <InputLabel>{label}</InputLabel>}
      <Select
        value={value}
        label={label}
        onChange={onChange}
        sx={{ borderRadius: 2 }}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default FilterSelect;
