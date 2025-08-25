
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Cell, Line, LineChart, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";

// Mock Data
const monthlyRevenueData = [
  { month: "Jan", revenue: 18600 },
  { month: "Feb", revenue: 20500 },
  { month: "Mar", revenue: 23700 },
  { month: "Apr", revenue: 19800 },
  { month: "May", revenue: 25400 },
  { month: "Jun", revenue: 28900 },
];

const enrolmentByClassData = [
  { class: "Soccer", students: 125 },
  { class: "Swimming", students: 180 },
  { class: "Tennis", students: 95 },
  { class: "Gymnastics", students: 150 },
  { class: "Art", students: 75 },
  { class: "Music", students: 60 },
];

const revenueByClassData = [
    { name: 'Soccer', value: 40000, fill: 'var(--color-soccer)' },
    { name: 'Swimming', value: 65000, fill: 'var(--color-swimming)' },
    { name: 'Tennis', value: 25000, fill: 'var(--color-tennis)' },
    { name: 'Gymnastics', value: 55000, fill: 'var(--color-gymnastics)' },
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];


const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
  students: {
    label: "Students",
    color: "hsl(var(--chart-2))",
  },
  soccer: {
      label: "Soccer",
      color: "hsl(var(--chart-1))",
  },
  swimming: {
    label: "Swimming",
    color: "hsl(var(--chart-2))",
  },
  tennis: {
    label: "Tennis",
    color: "hsl(var(--chart-3))",
  },
  gymnastics: {
    label: "Gymnastics",
    color: "hsl(var(--chart-4))",
  },
}

export default function ReportsPage() {
  return (
    <div className="grid gap-8">
       <Card>
        <CardHeader>
          <CardTitle>Reports</CardTitle>
          <CardDescription>
            Analyze revenue, attendance, and other key metrics.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>A look at revenue trends over the past six months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <LineChart data={monthlyRevenueData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={3} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Enrolment by Class Type</CardTitle>
             <CardDescription>The number of students enrolled in each class category.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <BarChart data={enrolmentByClassData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid horizontal={false} />
                    <YAxis dataKey="class" type="category" tickLine={false} axisLine={false} tickMargin={8} width={80} />
                    <XAxis type="number" hide />
                    <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                    <Legend />
                    <Bar dataKey="students" fill="var(--color-students)" radius={5} />
                </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <Card>
          <CardHeader>
            <CardTitle>Revenue Distribution</CardTitle>
            <CardDescription>How much each class contributes to the total revenue.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ChartContainer config={chartConfig} className="h-[350px] w-full max-w-[400px]">
                <PieChart>
                  <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Pie
                      data={revenueByClassData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={150}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                      {revenueByClassData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                  </Pie>
                  <ChartLegend content={<ChartLegendContent nameKey="name" />} />
                </PieChart>
              </ChartContainer>
          </CardContent>
        </Card>
    </div>
  )
}


const YAxis = (props: any) => <XAxis {...props} />;
