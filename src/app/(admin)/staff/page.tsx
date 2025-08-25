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
import { Badge } from "@/components/ui/badge";

// Mock data for initial display
const mockStaff = [
  { id: "1", name: "John Doe", email: "john.d@example.com", phone: "555-0111", role: "Coach", avatar: "https://placehold.co/40x40.png" },
  { id: "2", name: "Jane Smith", email: "jane.s@example.com", phone: "555-0112", role: "Coach", avatar: "https://placehold.co/40x40.png" },
  { id: "3", name: "Emily White", email: "emily.w@example.com", phone: "555-0113", role: "Manager", avatar: "https://placehold.co/40x40.png" },
  { id: "4", name: "Michael Brown", email: "michael.b@example.com", phone: "555-0114", role: "Registrar", avatar: "https://placehold.co/40x40.png" },
];

export default function StaffPage() {
  const [staff, setStaff] = React.useState(mockStaff);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [selectedStaff, setSelectedStaff] = React.useState<any>(null);

  // State for new staff form
  const [newStaffName, setNewStaffName] = React.useState("");
  const [newEmail, setNewEmail] = React.useState("");
  const [newPhone, setNewPhone] = React.useState("");
  const [newRole, setNewRole] = React.useState("");

  const handleDelete = (id: string) => {
    setStaff(staff.filter(s => s.id !== id));
  };
  
  const handleEditOpen = (staffMember: any) => {
    setSelectedStaff(staffMember);
    setEditOpen(true);
  }
  
  const handleEditSave = () => {
    if (selectedStaff) {
      setStaff(staff.map(s => s.id === selectedStaff.id ? selectedStaff : s));
    }
    setEditOpen(false);
    setSelectedStaff(null);
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedStaff) {
      setSelectedStaff({ ...selectedStaff, [e.target.id]: e.target.value });
    }
  }

  const handleCreateStaff = () => {
    if (!newStaffName || !newEmail || !newPhone || !newRole) {
      // Basic validation
      alert("Please fill out all fields.");
      return;
    }
    const newStaffMember = {
      id: (staff.length + 1).toString(),
      name: newStaffName,
      email: newEmail,
      phone: newPhone,
      role: newRole,
      avatar: `https://placehold.co/40x40.png`
    };
    setStaff([...staff, newStaffMember]);
    setCreateOpen(false);
    // Reset form fields
    setNewStaffName("");
    setNewEmail("");
    setNewPhone("");
    setNewRole("");
  };


  return (
    <>
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle>Coaches & Staff</CardTitle>
            <CardDescription>
              Manage staff profiles, availability, and certifications.
            </CardDescription>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Staff Member
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Staff Member</DialogTitle>
                <DialogDescription>
                  Fill in the details below to add a new staff member.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="staffName" className="text-right">
                    Name
                  </Label>
                  <Input id="staffName" placeholder="e.g. John Doe" className="col-span-3" value={newStaffName} onChange={(e) => setNewStaffName(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">
                    Email
                  </Label>
                  <Input id="email" type="email" placeholder="e.g. john.d@example.com" className="col-span-3" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="phone" className="text-right">
                    Phone
                  </Label>
                  <Input id="phone" type="tel" placeholder="e.g. 555-0111" className="col-span-3" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right">
                    Role
                  </Label>
                  <Input id="role" placeholder="e.g. Coach" className="col-span-3" value={newRole} onChange={(e) => setNewRole(e.target.value)} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={handleCreateStaff}>Add Staff Member</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden sm:table-cell">Role</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {staff.map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="person avatar" />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{member.name}</div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary">{member.role}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="text-sm">{member.email}</div>
                    <div className="text-xs text-muted-foreground">{member.phone}</div>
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
                        <DropdownMenuItem onClick={() => handleEditOpen(member)}>Edit</DropdownMenuItem>
                         <DropdownMenuItem>View Schedule</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleDelete(member.id)} className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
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
            <DialogTitle>Edit Staff Member</DialogTitle>
            <DialogDescription>
              Make changes to the staff member's details below.
            </DialogDescription>
          </DialogHeader>
          {selectedStaff && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" value={selectedStaff.name} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input id="email" type="email" value={selectedStaff.email} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Phone
                </Label>
                <Input id="phone" type="tel" value={selectedStaff.phone} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right">
                  Role
                </Label>
                <Input id="role" value={selectedStaff.role} onChange={handleInputChange} className="col-span-3" />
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
