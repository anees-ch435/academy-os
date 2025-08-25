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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock data for initial display
const mockStudents = [
  { id: "1", studentName: "Olivia Martin", guardianName: "Sophia Martin", email: "sophia.m@example.com", phone: "555-0101", avatar: "https://placehold.co/40x40.png" },
  { id: "2", studentName: "Liam Anderson", guardianName: "James Anderson", email: "james.a@example.com", phone: "555-0102", avatar: "https://placehold.co/40x40.png" },
  { id: "3", studentName: "Noah Williams", guardianName: "Emily Williams", email: "emily.w@example.com", phone: "555-0103", avatar: "https://placehold.co/40x40.png" },
  { id: "4", studentName: "Ava Brown", guardianName: "Michael Brown", email: "michael.b@example.com", phone: "555-0104", avatar: "https://placehold.co/40x40.png" },
  { id: "5", studentName: "James Wilson", guardianName: "Jessica Wilson", email: "jessica.w@example.com", phone: "555-0105", avatar: "https://placehold.co/40x40.png" },
];


export default function StudentsPage() {
  const [students, setStudents] = React.useState(mockStudents);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [selectedStudent, setSelectedStudent] = React.useState<any>(null);

  // State for new student form
  const [newStudentName, setNewStudentName] = React.useState("");
  const [newGuardianName, setNewGuardianName] = React.useState("");
  const [newEmail, setNewEmail] = React.useState("");
  const [newPhone, setNewPhone] = React.useState("");

  const handleDelete = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };
  
  const handleEditOpen = (student: any) => {
    setSelectedStudent(student);
    setEditOpen(true);
  }
  
  const handleEditSave = () => {
    if (selectedStudent) {
      setStudents(students.map(s => s.id === selectedStudent.id ? selectedStudent : s));
    }
    setEditOpen(false);
    setSelectedStudent(null);
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedStudent) {
      setSelectedStudent({ ...selectedStudent, [e.target.id]: e.target.value });
    }
  }

  const handleCreateStudent = () => {
    if (!newStudentName || !newGuardianName || !newEmail || !newPhone) {
      // Basic validation
      alert("Please fill out all fields.");
      return;
    }
    const newStudent = {
      id: (students.length + 1).toString(),
      studentName: newStudentName,
      guardianName: newGuardianName,
      email: newEmail,
      phone: newPhone,
      avatar: `https://placehold.co/40x40.png`
    };
    setStudents([...students, newStudent]);
    setCreateOpen(false);
    // Reset form fields
    setNewStudentName("");
    setNewGuardianName("");
    setNewEmail("");
    setNewPhone("");
  };


  return (
    <>
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle>Students & Families</CardTitle>
            <CardDescription>
              Manage students, guardians, and their relationships.
            </CardDescription>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Student
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
                <DialogDescription>
                  Fill in the details below to add a new student.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="studentName" className="text-right">
                    Student Name
                  </Label>
                  <Input id="studentName" placeholder="e.g. Olivia Martin" className="col-span-3" value={newStudentName} onChange={(e) => setNewStudentName(e.target.value)} />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="guardianName" className="text-right">
                    Guardian Name
                  </Label>
                  <Input id="guardianName" placeholder="e.g. Sophia Martin" className="col-span-3" value={newGuardianName} onChange={(e) => setNewGuardianName(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">
                    Email
                  </Label>
                  <Input id="email" type="email" placeholder="e.g. sophia.m@example.com" className="col-span-3" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="phone" className="text-right">
                    Phone
                  </Label>
                  <Input id="phone" type="tel" placeholder="e.g. 555-0101" className="col-span-3" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={handleCreateStudent}>Add Student</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead className="hidden sm:table-cell">Guardian</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={student.avatar} alt={student.studentName} data-ai-hint="person avatar" />
                        <AvatarFallback>{student.studentName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{student.studentName}</div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{student.guardianName}</TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="text-sm">{student.email}</div>
                    <div className="text-xs text-muted-foreground">{student.phone}</div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEditOpen(student)}>Edit</DropdownMenuItem>
                         <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDelete(student.id)} className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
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
            <DialogTitle>Edit Student</DialogTitle>
            <DialogDescription>
              Make changes to the student's details below.
            </DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="studentName" className="text-right">
                  Student Name
                </Label>
                <Input id="studentName" value={selectedStudent.studentName} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="guardianName" className="text-right">
                  Guardian Name
                </Label>
                <Input id="guardianName" value={selectedStudent.guardianName} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input id="email" type="email" value={selectedStudent.email} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Phone
                </Label>
                <Input id="phone" type="tel" value={selectedStudent.phone} onChange={handleInputChange} className="col-span-3" />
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
