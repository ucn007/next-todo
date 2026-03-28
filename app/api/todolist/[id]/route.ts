import client from "@/lib/appwrite_client";
import { Databases } from "appwrite";
import { NextResponse } from "next/server";

const database = new Databases(client);

// fetch by id
async function fetchTodoById(id: string) {
    try {
      const response = await database.getDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
        "to-do-list",
        id
      );
      return response;
    } catch (error) {
      console.error("Error fetching task", error);
      throw new Error("Failed to fetch task");
    }
  }

  
//   delete by id
async function deleteTodoById(id: string) {
    try {
      const response = await database.deleteDocument(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
        "to-do-list",
        id
      );
      return response;
    } catch (error) {
      console.error("Error deleting task", error);
      throw new Error("Failed to delete task");
    }
  }

//   update by id
async function updateTodoById(
  id: string,
  data: { TaskName: string; TaskDetails: string }
) {
  try {
    if (!id) {
      throw new Error("Missing document ID");
    }

    if (!data || !data.TaskName || !data.TaskDetails) {
      throw new Error("Invalid data provided");
    }

    const response = await database.updateDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
      "to-do-list",
      id,
      data
    );

    return response;

  } catch (error) {
    console.error("Error updating task", error);
    throw new Error("Failed to update task");
  }
}

export async function GET(req: Request,  { params }: { params: Promise<{ id: string }> } ) {
    try{
        const { id } = await params;
        const response = await fetchTodoById(id);
        return NextResponse.json(response, { status: 200 });
    }
    catch (error) {
        return NextResponse.json({ message: "Error fetching task", error }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> } ) {
    try{
        const { id } = await params;
        await deleteTodoById(id);
        return NextResponse.json({ message: "Task deleted successfully" }, { status: 200 });
    }
    catch (error) {
        return NextResponse.json({ message: "Error deleting task", error }, { status: 500 });
    }
     
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> } ) {
    try{
        const { id } = await params;
        const response = await req.json();
        await updateTodoById(id,response);
        return NextResponse.json({ message: "Task updated successfully" }, { status: 200 });
    }
    catch (error) {
        return NextResponse.json({ message: "Error in updating task", error }, { status: 500 });
    }
     
}

 
