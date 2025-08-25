
'use client';

import React, { useState } from 'react';
import {
  add,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  getDay,
  isSameMonth,
  isToday,
  parse,
  startOfToday,
  startOfWeek,
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

// Mock data for initial display
const mockEvents = [
  { id: 1, name: 'Beginner Soccer', start: new Date(2024, 6, 8, 10, 0), end: new Date(2024, 6, 8, 11, 0) },
  { id: 2, name: 'Advanced Swimming', start: new Date(2024, 6, 10, 14, 0), end: new Date(2024, 6, 10, 15, 0) },
  { id: 3, name: 'Tots Tennis', start: new Date(2024, 6, 12, 9, 0), end: new Date(2024, 6, 12, 10, 0) },
  { id: 4, name: 'Intermediate Gymnastics', start: new Date(2024, 6, 12, 11, 0), end: new Date(2024, 6, 12, 12, 0) },
  { id: 5, name: 'Beginner Soccer', start: new Date(2024, 6, 15, 10, 0), end: new Date(2024, 6, 15, 11, 0) },
];


export default function CalendarPage() {
  const today = startOfToday();
  const [currentMonth, setCurrentMonth] = useState(format(today, 'MMM-yyyy'));
  const firstDayCurrentMonth = parse(currentMonth, 'MMM-yyyy', new Date());

  const days = eachDayOfInterval({
    start: startOfWeek(firstDayCurrentMonth),
    end: endOfWeek(endOfMonth(firstDayCurrentMonth)),
  });

  function previousMonth() {
    const firstDayNextMonth = add(firstDayCurrentMonth, { months: -1 });
    setCurrentMonth(format(firstDayNextMonth, 'MMM-yyyy'));
  }

  function nextMonth() {
    const firstDayNextMonth = add(firstDayCurrentMonth, { months: 1 });
    setCurrentMonth(format(firstDayNextMonth, 'MMM-yyyy'));
  }

  const eventsForDay = (day: Date) => {
    return mockEvents.filter(event => format(event.start, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd'));
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
              <CardTitle>Calendar</CardTitle>
              <CardDescription>View and manage class sessions.</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                 <Button variant="outline" size="icon" onClick={previousMonth}>
                    <ChevronLeft className="h-4 w-4" />
                </Button>
                <h2 className="font-semibold text-lg w-32 text-center">
                    {format(firstDayCurrentMonth, 'MMMM yyyy')}
                </h2>
                <Button variant="outline" size="icon" onClick={nextMonth}>
                    <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <Button onClick={() => setCurrentMonth(format(today, 'MMM-yyyy'))}>Today</Button>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 text-xs font-semibold text-center text-muted-foreground border-b">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="py-2">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 grid-rows-5">
          {days.map((day, dayIdx) => (
            <div
              key={day.toString()}
              className={cn(
                dayIdx === 0 && colStartClasses[getDay(day)],
                'p-2 border border-transparent h-32 flex flex-col',
                isSameMonth(day, firstDayCurrentMonth) ? '' : 'bg-muted/50',
              )}
            >
              <button
                type="button"
                onClick={() => {}}
                className={cn(
                  'ml-auto text-sm',
                  isToday(day) && 'text-white bg-primary rounded-full w-8 h-8 flex items-center justify-center font-semibold'
                )}
              >
                {format(day, 'd')}
              </button>
              <div className="mt-1 space-y-1 overflow-y-auto">
                {eventsForDay(day).map(event => (
                   <div key={event.id} className="bg-primary/20 p-1 rounded-md text-xs text-primary-foreground">
                     <p className="font-semibold">{event.name}</p>
                     <p>{format(event.start, 'h:mm a')}</p>
                   </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

const colStartClasses = [
  '',
  'col-start-2',
  'col-start-3',
  'col-start-4',
  'col-start-5',
  'col-start-6',
  'col-start-7',
];
