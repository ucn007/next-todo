import client from "@/lib/appwrite_client";
import { Databases, ID, Query } from "appwrite";
import { NextResponse } from "next/server";
const database = new Databases(client);


// create new todo
async function createTodo(data: { TaskName: string; TaskDetails: string }) {
  try {
    const response = await database.createDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
      "to-do-list",
      ID.unique(),
      data
    );
    return response;
  } catch (error) {
    console.error("Error creating todo", error);
    throw new Error("Failed to create todo");
  }
}


// fetch all todos
async function fetchTodo() {
    try {
      const response = await database.listDocuments(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID as string,
        "to-do-list",
       [Query.orderDesc("$createdAt")]
      );
      return response;
    } catch (error) {
      console.error("Error fetching task", error);
      throw new Error("Failed to fetch task");
    }
  }

  export async function POST(req: Request){
    try {   

    const {TaskName, TaskDetails} = await req.json();
    const data = { TaskName,
 TaskDetails
    }
    const response = await createTodo(data);
    return NextResponse.json(
        {
          message: "Task created successfully",
          data: response,
        },
        { status: 201 }
      );
    
    } 
    catch (error) {
      return NextResponse.json(
        { message: "Error creating task", error },
        { status: 500 }
      );
  }
}

    export async function GET() {
        try {
            const tasklist = await fetchTodo();
            return NextResponse.json(tasklist, { status: 200 });
        }
        catch (error) {
            return NextResponse.json(
                { message: "Error fetching task", error },
                { status: 500 }
              );
        }
    }