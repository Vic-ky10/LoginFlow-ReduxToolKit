import {createSlice , createAsyncThunk} from "@reduxjs/toolkit"

const fakeLoginApi = ({email, password}) => {
    return new Promise ((resolve, reject) => {
        setTimeout (() =>{
            // dummy check
            if(email == "test@gmail.com" && password == "password123"){
                resolve( {
                    id: 1,
                    name :"vicky",
                    email,
                })
            }else{
                reject( new Error ("Invalid email or password"))
            }
        },1000)
    }) ;
};

   export const loginUser = createAsyncThunk (
    "auth/loginuser",
    async ({ email,password})
   )