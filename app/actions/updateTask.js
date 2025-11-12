 import connectDB from "../../config/database";
import Task from "../../models/Task";
 async function update(req,{params}){
    try{
        await connectDB();
        const {id} = params
       const update = await Task.findByIdAndUpdate(id, body, {new:true});
       return Response.json(update, {status:200})

    }catch(error){
        console.log("Update error:", err);
        return Response.json({error: "Failed to update"},{status:500})
    }

 }
 export default update; 