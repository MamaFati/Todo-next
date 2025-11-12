import connectDB from "../../config/database";

async function deleteTask(req,{ params}){
    try{
        await connectDB();
        const {id} = params;
        await Task.findIdAndDelete( id );
        return Response.json({message: "Task deleted!!!!" }, {status:200})

    }catch(err){
        console.log("Delete error:",err);
        return Response.json({error: "failed to delete"},{status:500})
    }

}
export default deleteTask;