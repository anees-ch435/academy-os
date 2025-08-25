'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Mock data for initial display
const mockClasses = [
  { id: "1", name: "Beginner Soccer", coach: "John Doe", status: "Active", price: 50, maxStudents: 15, students: 10, description: "Learn the basics of soccer." },
  { id: "2", name: "Advanced Swimming", coach: "Jane Smith", status: "Active", price: 70, maxStudents: 10, students: 10, description: "Perfect your swimming strokes." },
  { id: "3", name: "Tots Tennis", coach: "Emily White", status: "Draft", price: 40, maxStudents: 8, students: 0, description: "A fun introduction to tennis for toddlers." },
  { id: "4", name: "Intermediate Gymnastics", coach: "Michael Brown", status: "Archived", price: 60, maxStudents: 12, students: 12, description: "Build on your gymnastics skills." },
];

export default function ClassesPage() {
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [classes, setClasses] = React.useState(mockClasses);
  const [selectedClass, setSelectedClass] = React.useState<any>(null);

  const handleDelete = (id: string) => {
    setClasses(classes.filter(c => c.id !== id));
  };
  
  const handleEditOpen = (cls: any) => {
    setSelectedClass(cls);
    setEditOpen(true);
  }
  
  const handleEditSave = () => {
    if (selectedClass) {
      setClasses(classes.map(c => c.id === selectedClass.id ? selectedClass : c));
    }
    setEditOpen(false);
    setSelectedClass(null);
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (selectedClass) {
      setSelectedClass({ ...selectedClass, [e.target.id]: e.target.value });
    }
  }


  return (
    <>
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle>Classes</CardTitle>
            <CardDescription>
              Manage class templates and scheduled sessions.
            </CardDescription>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Class
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create Class</DialogTitle>
                <DialogDescription>
                  Fill in the details below to create a new class template.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input id="name" placeholder="e.g. Beginner Soccer" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Textarea id="description" placeholder="A short description of the class." className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="coach" className="text-right">
                    Coach
                  </Label>
                  <Input id="coach" placeholder="e.g. John Doe" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">
                    Price ($)
                  </Label>
                  <Input id="price" type="number" placeholder="50" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="maxStudents" className="text-right">
                    Max Students
                  </Label>
                  <Input id="maxStudents" type="number" placeholder="15" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => setCreateOpen(false)}>Create Class</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Coach</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Price</TableHead>
                <TableHead className="hidden sm:table-cell">Enrolled</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {classes.map((cls) => (
                <TableRow key={cls.id}>
                  <TableCell className="font-medium">{cls.name}</TableCell>
                  <TableCell className="hidden md:table-cell">{cls.coach}</TableCell>
                  <TableCell>
                    <Badge variant={
                      cls.status === 'Active' ? 'default' :
                      cls.status === 'Draft' ? 'secondary' : 'outline'
                    } className={
                      cls.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                      cls.status === 'Draft' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' : ''
                    }>
                      {cls.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">${cls.price.toFixed(2)}</TableCell>
                  <TableCell className="hidden sm:table-cell">{cls.students} / {cls.maxStudents}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditOpen(cls)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(cls.id)}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Class</DialogTitle>
            <DialogDescription>
              Make changes to the class details below.
            </DialogDescription>
          </DialogHeader>
          {selectedClass && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" value={selectedClass.name} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <Textarea id="description" value={selectedClass.description} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="coach" className="text-right">
                  Coach
                </Label>
                <Input id="coach" value={selectedClass.coach} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">
                  Price ($)
                </Label>
                <Input id="price" type="number" value={selectedClass.price} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="maxStudents" className="text-right">
                  Max Students
                </Label>
                <Input id="maxStudents" type="number" value={selectedClass.maxStudents} onChange={handleInputChange} className="col-span-3" />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button type="submit" onClick={handleEditSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
