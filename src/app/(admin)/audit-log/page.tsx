
'use client';
import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from 'date-fns';
import { Input } from "@/components/ui/input";

// Mock data for initial display
const mockAuditLog = [
  { id: "1", user: { name: "Admin User", avatar: "https://placehold.co/40x40.png" }, action: "create", entityType: "Class", entityName: "Beginner Soccer", date: new Date(2024, 6, 20, 10, 30) },
  { id: "2", user: { name: "Jane Smith", avatar: "https://placehold.co/40x40.png" }, action: "update", entityType: "Student", entityName: "Olivia Martin", date: new Date(2024, 6, 20, 9, 15) },
  { id: "3", user: { name: "Admin User", avatar: "https://placehold.co/40x40.png" }, action: "delete", entityType: "Enrolment", entityName: "Noah Williams in Tots Tennis", date: new Date(2024, 6, 19, 17, 45) },
  { id: "4", user: { name: "John Doe", avatar: "https://placehold.co/40x40.png" }, action: "login", entityType: "System", entityName: "User Login", date: new Date(2024, 6, 19, 14, 22) },
  { id: "5", user: { name: "Emily White", avatar: "https://placehold.co/40x40.png" }, action: "update", entityType: "Settings", entityName: "Academy Information", date: new Date(2024, 6, 18, 11, 0) },
];


export default function AuditLogPage() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const getActionBadgeVariant = (action: string) => {
    switch (action) {
      case 'create': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'update': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'delete': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const filteredLogs = mockAuditLog.filter(log =>
    log.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.entityType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.entityName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Audit Log</CardTitle>
            <CardDescription>
              Track all changes made within the system.
            </CardDescription>
          </div>
          <div className="w-full max-w-sm">
             <Input
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
          </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Action</TableHead>
              <TableHead>Details</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.map((log) => (
              <TableRow key={log.id}>
                <TableCell>
                   <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={log.user.avatar} alt={log.user.name} data-ai-hint="person avatar" />
                        <AvatarFallback>{log.user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="font-medium">{log.user.name}</div>
                    </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={getActionBadgeVariant(log.action)}>
                    {log.action.charAt(0).toUpperCase() + log.action.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="font-medium">{log.entityType}: <span className="text-muted-foreground font-normal">{log.entityName}</span></div>
                </TableCell>
                <TableCell>
                  {format(log.date, "PPP p")}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
