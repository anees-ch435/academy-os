
'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal } from "lucide-react";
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
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";

// Mock data for initial display
const mockMessages = [
  { id: "1", title: "Summer Camp Registration Open", recipients: "All Students", channel: "Email", status: "Sent", date: new Date(2024, 6, 10) },
  { id: "2", title: "Schedule Change: Beginner Soccer", recipients: "Beginner Soccer", channel: "SMS", status: "Sent", date: new Date(2024, 6, 12) },
  { id: "3", title: "Welcome to the new season!", recipients: "All Students", channel: "Email", status: "Draft", date: new Date(2024, 6, 15) },
];

export default function MessagingPage() {
  const [messages, setMessages] = React.useState(mockMessages);
  const [createOpen, setCreateOpen] = React.useState(false);
  
  // State for new message form
  const [newTitle, setNewTitle] = React.useState("");
  const [newRecipients, setNewRecipients] = React.useState("");
  const [newChannel, setNewChannel] = React.useState("Email");
  const [newMessage, setNewMessage] = React.useState("");


  const handleCreateMessage = () => {
    if (!newTitle || !newRecipients || !newMessage) {
      alert("Please fill out all fields.");
      return;
    }
    const newMessageItem = {
      id: (messages.length + 1).toString(),
      title: newTitle,
      recipients: newRecipients,
      channel: newChannel,
      status: "Draft",
      date: new Date(),
    };
    setMessages([...messages, newMessageItem]);
    setCreateOpen(false);
    // Reset form fields
    setNewTitle("");
    setNewRecipients("");
    setNewChannel("Email");
    setNewMessage("");
  };

  const handleDelete = (id: string) => {
    setMessages(messages.filter(m => m.id !== id));
  };


  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Messaging</CardTitle>
          <CardDescription>
            Send announcements and manage message templates.
          </CardDescription>
        </div>
        <Dialog open={createOpen} onOpenChange={setCreateOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              New Message
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Compose New Message</DialogTitle>
              <DialogDescription>
                Create and send a new message to your students or staff.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input id="title" placeholder="Message Subject" className="col-span-3" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="recipients" className="text-right">
                  Recipients
                </Label>
                <Input id="recipients" placeholder="e.g. All Students, Beginner Soccer" className="col-span-3" value={newRecipients} onChange={(e) => setNewRecipients(e.target.value)} />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="channel" className="text-right">
                  Channel
                </Label>
                 <Select value={newChannel} onValueChange={setNewChannel}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="SMS">SMS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                 <Label htmlFor="message" className="text-right pt-2">
                  Message
                </Label>
                <Textarea id="message" placeholder="Type your message here." className="col-span-3 min-h-[150px]" value={newMessage} onChange={(e) => setNewMessage(e.target.value)}/>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button type="submit" onClick={handleCreateMessage}>Save as Draft</Button>
               <Button type="submit" onClick={handleCreateMessage}>Send Message</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Recipients</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {messages.map((message) => (
              <TableRow key={message.id}>
                <TableCell className="font-medium">{message.title}</TableCell>
                <TableCell>{message.recipients}</TableCell>
                <TableCell>{message.channel}</TableCell>
                <TableCell>{format(message.date, "PPP")}</TableCell>
                <TableCell>
                  <Badge variant={message.status === 'Sent' ? 'default' : 'secondary'} className={
                    message.status === 'Sent' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
                  }>
                    {message.status}
                  </Badge>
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
                      <DropdownMenuItem>View Message</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(message.id)} className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
