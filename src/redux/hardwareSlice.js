import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'

// Hardware.json ko fetch krne ke liye thunk/function

export const fetchHardware = createAsyncThunk("hardware/fetch", async()=>{
    const res = await fetch("Data/Hardware.json");
    return await res.json();
});

// slice creation 
const hardwareSlice = createSlice({
    name : "hardware",
    initialState:{
        items:[],
        loading:false,
    },
    extraReducers:(builder) =>{
        builder
        .addCase(fetchHardware.pending, (state)=>{
            state.loading=true;
        })
        .addCase(fetchHardware.fulfilled, (state,action)=>{
            state.items= action.payload;
            state.loading=false;
        });
    },
});

export default hardwareSlice.reducer