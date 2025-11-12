import connectDB from "../../config/database";
import Task from "../../models/Task";

export default async function  handler(req, res) {
    await connectDB();

    const {method} = req
     switch (method) {
       case "GET":
         try {
           const tasks = await Task.find({});
           res.status(200).json({ success: true, data: tasks });
         } catch (error) {
           res.status(400).json({ success: false });
         }
         break;
       case "POST":
         try {
           const tasks = await Task.create(req.body);
           res.status(201).json({ success: true, data: tasks });
         } catch (error) {
           res.status(400).json({ success: false });
         }
         break;
       default:
         res.status(400).json({ success: false });
         break;
     }
    
}