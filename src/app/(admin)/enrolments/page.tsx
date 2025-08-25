'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, ListFilter } from "lucide-react";
import React from "react";
import { Checkbox } from "@/components/ui/checkbox";

// Mock data for initial display
const mockEnrolments = [
  { id: "1", studentName: "Olivia Martin", studentEmail: "olivia@example.com", className: "Beginner Soccer", enrolmentDate: "2024-07-15", status: "Confirmed" },
  { id: "2", studentName: "Liam Anderson", studentEmail: "liam@example.com", className: "Advanced Swimming", enrolmentDate: "2024-07-14", status: "Waitlisted" },
  { id: "3", studentName: "Sophia Johnson", studentEmail: "sophia@example.com", className: "Tots Tennis", enrolmentDate: "2024-07-14", status: "Confirmed" },
  { id: "4", studentName: "Noah Williams", studentEmail: "noah@example.com", className: "Intermediate Soccer", enrolmentDate: "2024-07-13", status: "Pending" },
  { id: "5", studentName: "Ava Brown", studentEmail: "ava@example.com", className: "Beginner Swimming", enrolmentDate: "2024-07-12", status: "Cancelled" },
  { id: "6", studentName: "James Wilson", studentEmail: "james@example.com", className: "Beginner Soccer", enrolmentDate: "2024-07-11", status: "Confirmed" },
  { id: "7", studentName: "Isabella Garcia", studentEmail: "isabella@example.com", className: "Advanced Swimming", enrolmentDate: "2024-07-10", status: "Confirmed" },
];

const allStatuses = ["Confirmed", "Waitlisted", "Pending", "Cancelled"];

export default function EnrolmentsPage() {
  const [enrolments, setEnrolments] = React.useState(mockEnrolments);
  const [selectedRows, setSelectedRows] = React.useState<string[]>([]);
  const [statusFilters, setStatusFilters] = React.useState<string[]>(allStatuses);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRows(filteredEnrolments.map(e => e.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleRowSelect = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedRows([...selectedRows, id]);
    } else {
      setSelectedRows(selectedRows.filter(rowId => rowId !== id));
    }
  };
  
  const handleFilterChange = (status: string, checked: boolean) => {
    if (checked) {
      setStatusFilters([...statusFilters, status]);
    } else {
      setStatusFilters(statusFilters.filter(s => s !== status));
    }
  };

  const updateStatus = (id: string, status: string) => {
    setEnrolments(enrolments.map(e => e.id === id ? { ...e, status } : e));
    // Also update mock data source if we want filters to work after update
    const mockIndex = mockEnrolments.findIndex(e => e.id === id);
    if(mockIndex > -1) {
      mockEnrolments[mockIndex].status = status;
    }
  };
  
  const bulkUpdateStatus = (status: string) => {
    setEnrolments(enrolments.map(e => selectedRows.includes(e.id) ? { ...e, status } : e));
    // Also update mock data source if we want filters to work after update
    selectedRows.forEach(id => {
      const mockIndex = mockEnrolments.findIndex(e => e.id === id);
      if(mockIndex > -1) {
        mockEnrolments[mockIndex].status = status;
      }
    });
    setSelectedRows([]);
  }
  
  const filteredEnrolments = mockEnrolments.filter(enrolment => statusFilters.includes(enrolment.status));

  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <CardTitle>Enrolments</CardTitle>
          <CardDescription>
            Manage student enrolments and waitlists.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full md:w-auto">
                <ListFilter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {allStatuses.map(status => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={statusFilters.includes(status)}
                  onCheckedChange={(checked) => handleFilterChange(status, !!checked)}
                >
                  {status}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button disabled={selectedRows.length === 0} className="w-full md:w-auto">Bulk Actions</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => bulkUpdateStatus('Confirmed')}>Confirm Selected</DropdownMenuItem>
                <DropdownMenuItem onClick={() => bulkUpdateStatus('Waitlisted')}>Waitlist Selected</DropdownMenuItem>
                <DropdownMenuItem onClick={() => bulkUpdateStatus('Cancelled')}>Cancel Selected</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[40px]">
                <Checkbox
                  onCheckedChange={(checked) => handleSelectAll(!!checked)}
                  checked={selectedRows.length > 0 && selectedRows.length === filteredEnrolments.length}
                  aria-label="Select all"
                />
              </TableHead>
              <TableHead>Student</TableHead>
              <TableHead className="hidden md:table-cell">Class</TableHead>
              <TableHead className="hidden sm:table-cell">Enrolment Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEnrolments.map((enrolment) => (
              <TableRow key={enrolment.id} data-state={selectedRows.includes(enrolment.id) ? "selected" : ""}>
                 <TableCell>
                  <Checkbox
                    onCheckedChange={(checked) => handleRowSelect(enrolment.id, !!checked)}
                    checked={selectedRows.includes(enrolment.id)}
                    aria-label={`Select row ${enrolment.id}`}
                  />
                </TableCell>
                <TableCell>
                  <div className="font-medium">{enrolment.studentName}</div>
                  <div className="text-sm text-muted-foreground hidden sm:block">{enrolment.studentEmail}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell">{enrolment.className}</TableCell>
                <TableCell className="hidden sm:table-cell">{enrolment.enrolmentDate}</TableCell>
                <TableCell>
                   <Badge variant={
                        enrolment.status === 'Confirmed' ? 'default' : 
                        enrolment.status === 'Waitlisted' ? 'secondary' : 'outline'
                      } className={
                        enrolment.status === 'Confirmed' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                        enrolment.status === 'Waitlisted' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' :
                        enrolment.status === 'Cancelled' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' : ''
                      }>
                        {enrolment.status}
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
                      <DropdownMenuItem>View Student</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                      <DropdownMenuItem onClick={() => updateStatus(enrolment.id, 'Confirmed')}>Confirm</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => updateStatus(enrolment.id, 'Waitlisted')}>Waitlist</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => updateStatus(enrolment.id, 'Pending')}>Set to Pending</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => updateStatus(enrolment.id, 'Cancelled')}>Cancel</DropdownMenuItem>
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
