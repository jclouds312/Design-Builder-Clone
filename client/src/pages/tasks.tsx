import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Plus, 
  MoreHorizontal, 
  Calendar, 
  Flag, 
  CheckCircle2, 
  Circle, 
  Clock,
  Search,
  Filter,
  ArrowRight
} from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

// Mock Data for Task Board
const initialTasks = {
  todo: [
    { id: "t1", title: "Design System Audit", tag: "Design", priority: "High", dueDate: "Tomorrow", assignee: "AV" },
    { id: "t2", title: "User Research Interview", tag: "Research", priority: "Medium", dueDate: "Oct 24", assignee: "JD" },
    { id: "t3", title: "Mobile Responsiveness", tag: "Dev", priority: "High", dueDate: "Oct 25", assignee: "MK" },
  ],
  inProgress: [
    { id: "t4", title: "Dashboard Layout", tag: "Design", priority: "High", dueDate: "Today", assignee: "AV" },
    { id: "t5", title: "API Integration", tag: "Dev", priority: "Medium", dueDate: "Oct 26", assignee: "JD" },
  ],
  review: [
    { id: "t6", title: "Landing Page Copy", tag: "Content", priority: "Low", dueDate: "Oct 23", assignee: "MK" },
  ],
  done: [
    { id: "t7", title: "Project Setup", tag: "Admin", priority: "High", dueDate: "Oct 20", assignee: "AV" },
    { id: "t8", title: "Authentication Flow", tag: "Dev", priority: "High", dueDate: "Oct 21", assignee: "JD" },
  ]
};

const columns = [
  { id: "todo", title: "To Do", icon: Circle, color: "text-slate-500" },
  { id: "inProgress", title: "In Progress", icon: Clock, color: "text-blue-500" },
  { id: "review", title: "In Review", icon: Flag, color: "text-purple-500" },
  { id: "done", title: "Done", icon: CheckCircle2, color: "text-green-500" },
];

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const onDragEnd = (result: any) => {
    if (!result.destination) return;
    
    const { source, destination } = result;
    
    if (source.droppableId === destination.droppableId) {
      // Reorder in same column
      const columnId = source.droppableId as keyof typeof tasks;
      const items = Array.from(tasks[columnId]);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);
      
      setTasks({
        ...tasks,
        [columnId]: items,
      });
    } else {
      // Move between columns
      const sourceColumnId = source.droppableId as keyof typeof tasks;
      const destColumnId = destination.droppableId as keyof typeof tasks;
      
      const sourceItems = Array.from(tasks[sourceColumnId]);
      const destItems = Array.from(tasks[destColumnId]);
      
      const [movedItem] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, movedItem);
      
      setTasks({
        ...tasks,
        [sourceColumnId]: sourceItems,
        [destColumnId]: destItems,
      });
    }
  };

  return (
    <div className="p-6 h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-600">Task Master</h1>
          <p className="text-muted-foreground">Manage your project tasks with style</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search tasks..." className="pl-9 w-[200px] glass-card bg-background/50" />
          </div>
          <Button variant="outline" className="glass-card hover-elevate gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Button className="gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 transition-opacity border-0">
            <Plus className="h-4 w-4" /> New Task
          </Button>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full min-h-[500px]">
          {columns.map((column) => (
            <div key={column.id} className="flex flex-col h-full space-y-4">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <column.icon className={`h-4 w-4 ${column.color}`} />
                  <h3 className="font-semibold text-sm">{column.title}</h3>
                  <Badge variant="secondary" className="ml-2 text-xs h-5 px-1.5 min-w-5 justify-center">
                    {tasks[column.id as keyof typeof tasks].length}
                  </Badge>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-4 w-4 text-muted-foreground" />
                </Button>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`flex-1 rounded-xl p-2 transition-colors ${
                      snapshot.isDraggingOver ? "bg-accent/50" : "bg-transparent"
                    }`}
                  >
                    <div className="space-y-3">
                      {tasks[column.id as keyof typeof tasks].map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`glass-card border-l-4 group hover:shadow-lg transition-all duration-300 ${
                                snapshot.isDragging ? "rotate-2 scale-105 z-50 shadow-2xl" : ""
                              } ${
                                task.priority === "High" ? "border-l-red-500" :
                                task.priority === "Medium" ? "border-l-orange-500" :
                                "border-l-blue-500"
                              }`}
                            >
                              <CardContent className="p-4 space-y-3">
                                <div className="flex justify-between items-start gap-2">
                                  <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 font-normal border-primary/20 text-primary bg-primary/5">
                                    {task.tag}
                                  </Badge>
                                  <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MoreHorizontal className="h-3 w-3" />
                                  </Button>
                                </div>
                                
                                <h4 className="font-medium text-sm leading-tight">{task.title}</h4>
                                
                                <div className="flex items-center justify-between pt-2">
                                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    <span>{task.dueDate}</span>
                                  </div>
                                  <Avatar className="h-6 w-6 border-2 border-background">
                                    <AvatarFallback className="text-[10px] bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                                      {task.assignee}
                                    </AvatarFallback>
                                  </Avatar>
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
