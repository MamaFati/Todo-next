'use server';
import connectDB from "@/config/database";
import Task from "@/models/Task";
import { getSessionUser } from "@/utils/getSessionUser";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function addTask(formData){
    await connectDB();
    const sessionUser = await getSessionUser();
    if (!sessionUser || !sessionUser.userId) {
      throw new Error("User ID is requred");
    }
    const {userId} = sessionUser;  
   const taskData = {
      owner : userId,
      title : formData.get('title'),
     description : formData.get('description'),
     priority :formData.get('priority'),
      status :  formData.get('status'),
     completed : formData.get('completed') === 'on' ? true : false,
   }
    const newTask = new Task(taskData);
    await newTask.save();
    revalidatePath('/', "layout");
    // redirect(`/Task/${newTask._id.toString()}`);
    redirect('/dashboard');
}
export default addTask;