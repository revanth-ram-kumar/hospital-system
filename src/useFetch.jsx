import React,{useState,useEffect} from "react";
import axios from 'axios';
function useFetch(url){
    const [data,setdata]=useState([]);
    const [error,setError]=useState(null);
    const [load,setLoad]=useState(true);
    async function getData(){
        try{
            let res=await axios.get(url);
            console.log(res.data);
            setdata(res.data)
        }
        catch(error){
            setError(true)
        }
        finally{
            setLoad(false)
        }
    }
    useEffect(()=>{
        getData()
    },[url])
    return {data,load,error}

}
export default useFetch