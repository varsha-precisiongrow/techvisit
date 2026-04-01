import {createSlice, createAsyncThunk} from '@reduxjs/toolkit'

// Hardware.json ko fetch krne ke liye thunk/function

export const fetchSoftware = createAsyncThunk("software/fetch", async()=>{
    const res = await fetch("Data/Software.json");
    return await res.json();
});

// slice creation 
const softwareSlice = createSlice({
    name : "software",
    initialState:{
        items:[],
        loading:false,
    },
    extraReducers:(builder) =>{
        builder
        .addCase(fetchSoftware.pending, (state)=>{
            state.loading=true;
        })
        .addCase(fetchSoftware.fulfilled, (state,action)=>{
            state.items= action.payload;
            state.loading=false;
        });
    },
});

export default softwareSlice.reducer