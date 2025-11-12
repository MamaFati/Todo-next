import { NextResponse } from "next/server";
import connectDB from "../../../../config/database";
import Task from "../../../../models/Task";

function isValidId(id){
    return typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);
}

export async function PUT(req,{params}){
    try{
        await connectDB()

        const {id} = params;
        if(!isValidId(id)){
            return NextResponse.json({error:'invalide id'},{status:400})
        }

        // request body
        const body = await req.json();
        if(!body || object.keys(body).length ===0){
            return NextResponse.json({error:"Nothing to update!"},{status:400});

        }

        // validate on update
        const updated = Task.findByIdAndUpdate(id,body, {
            new: true,
            runValidators: true,
        }).lean();
        if(!updated){
                return NextResponse.json({ error: "Task not found" }, { status: 404 });
        }
        // convert _id to string
        updated._id = updated._id.toString();
         return NextResponse.json(updated, { status: 200 });

    }catch (err) {
    console.error("Update error:", err);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

// delete function
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const { id } = params;
    if (!isValidId(id)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Task deleted" }, { status: 200 });
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
