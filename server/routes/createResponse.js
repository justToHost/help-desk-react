import { request, response } from "express";
import askAI from "../utils/handleAI.js";

export const createResponse = ()=>{

    return async(request, response)=>{
        const {question} = request.body

     console.log(question, 'from body quesiton')
     const aiMessage = await askAI(question);

      response.json({message : aiMessage, success : true});
    }
    
}