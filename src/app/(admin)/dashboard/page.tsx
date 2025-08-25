import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Activity,
  ArrowUpRight,
  CircleDollarSign,
  Users,
  CalendarCheck,
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const kpis = [
    { title: 'Active Students', value: '1,204', change: '+12.5%', icon: Users, color: 'text-blue-500' },
    { title: 'Monthly Recurring Revenue', value: '$24,105', change: '+8.2%', icon: CircleDollarSign, color: 'text-green-500' },
    { title: 'Class Occupancy', value: '86%', change: '+2.1%', icon: CalendarCheck, color: 'text-purple-500' },
    { title: 'Cancellations', value: '32', change: '-5.7%', icon: Activity, color: 'text-red-500' },
  ];

  const recentEnrolments = [
    { name: 'Olivia Martin', class: 'Beginner Soccer', date: '2023-06-23', status: 'Confirmed' },
    { name: 'Liam Anderson', class: 'Advanced Swimming', date: '2023-06-23', status: 'Waitlisted' },
    { name: 'Sophia Johnson', class: 'Tots Tennis', date: '2023-06-22', status: 'Confirmed' },
    { name: 'Noah Williams', class: 'Intermediate Soccer', date: '2023-06-21', status: 'Pending' },
    { name: 'Ava Brown', class: 'Beginner Swimming', date: '2023-06-20', status: 'Cancelled' },
  ];
  
  const tasks = [
    { id: 'task1', label: 'Follow up with waitlisted students for "Advanced Swimming".' },
    { id: 'task2', label: 'Process refunds for "Summer Camp Week 2".' },
    { id: 'task3', label: 'Prepare payroll for coaching staff.' },
    { id: 'task4', label: 'Order new equipment for the soccer program.' },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className={`h-4 w-4 text-muted-foreground ${kpi.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">{kpi.change} from last month</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Enrolments</CardTitle>
              <CardDescription>
                A list of the most recent student enrolments.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/enrolments">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead className="hidden sm:table-cell">Class</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentEnrolments.map((enrolment) => (
                  <TableRow key={enrolment.name}>
                    <TableCell>
                      <div className="font-medium">{enrolment.name}</div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{enrolment.class}</TableCell>
                    <TableCell className="hidden md:table-cell">{enrolment.date}</TableCell>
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
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Your Tasks</CardTitle>
            <CardDescription>Tasks assigned to you. Complete them to keep things running smoothly.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tasks.map((task) => (
                <div key={task.id} className="flex items-start gap-3">
                   <Checkbox id={task.id} className="mt-1" />
                  <label htmlFor={task.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {task.label}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
