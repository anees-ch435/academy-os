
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
import { ChevronLeft, ChevronRight, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { cn } from '@/lib/utils';

interface CalendarEvent {
  id: number;
  name: string;
  start: Date;
  end: Date;
}

// Mock data for initial display
const mockEvents: CalendarEvent[] = [
  { id: 1, name: 'Beginner Soccer', start: new Date(2024, 6, 8, 10, 0), end: new Date(2024, 6, 8, 11, 0) },
  { id: 2, name: 'Advanced Swimming', start: new Date(2024, 6, 10, 14, 0), end: new Date(2024, 6, 10, 15, 0) },
  { id: 3, name: 'Tots Tennis', start: new Date(2024, 6, 12, 9, 0), end: new Date(2024, 6, 12, 10, 0) },
  { id: 4, name: 'Intermediate Gymnastics', start: new Date(2024, 6, 12, 11, 0), end: new Date(2024, 6, 12, 12, 0) },
  { id: 5, name: 'Beginner Soccer', start: new Date(2024, 6, 15, 10, 0), end: new Date(2024, 6, 15, 11, 0) },
];


export default function CalendarPage() {
  const today = startOfToday();
  const [events, setEvents] = useState(mockEvents);
  const [currentMonth, setCurrentMonth] = useState(format(today, 'MMM-yyyy'));
  const firstDayCurrentMonth = parse(currentMonth, 'MMM-yyyy', new Date());
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [eventName, setEventName] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");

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

  const handleDayClick = (day: Date) => {
    setSelectedDay(day);
    setIsModalOpen(true);
  };
  
  const handleAddEvent = () => {
    if (selectedDay && eventName) {
      const [startHour, startMinute] = startTime.split(':').map(Number);
      const [endHour, endMinute] = endTime.split(':').map(Number);
      
      const newEvent: CalendarEvent = {
        id: events.length + 1,
        name: eventName,
        start: new Date(selectedDay.getFullYear(), selectedDay.getMonth(), selectedDay.getDate(), startHour, startMinute),
        end: new Date(selectedDay.getFullYear(), selectedDay.getMonth(), selectedDay.getDate(), endHour, endMinute),
      };
      setEvents([...events, newEvent]);
      setIsModalOpen(false);
      setEventName("");
      setStartTime("09:00");
      setEndTime("10:00");
    }
  };


  const eventsForDay = (day: Date) => {
    return events.filter(event => format(event.start, 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd')).sort((a, b) => a.start.getTime() - b.start.getTime());
  }

  return (
    <>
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
                <Button onClick={() => handleDayClick(new Date())}><PlusCircle className="mr-2 h-4 w-4" /> Add Session</Button>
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
                onClick={() => handleDayClick(day)}
                className={cn(
                  dayIdx === 0 && colStartClasses[getDay(day)],
                  'p-2 border border-transparent hover:border-primary/50 cursor-pointer h-32 flex flex-col',
                  isSameMonth(day, firstDayCurrentMonth) ? '' : 'bg-muted/50',
                )}
              >
                <time
                  dateTime={format(day, 'yyyy-MM-dd')}
                  className={cn(
                    'ml-auto text-sm',
                    isToday(day) && 'text-white bg-primary rounded-full w-8 h-8 flex items-center justify-center font-semibold'
                  )}
                >
                  {format(day, 'd')}
                </time>
                <div className="mt-1 space-y-1 overflow-y-auto -mx-2 px-2">
                  {eventsForDay(day).map(event => (
                     <div key={event.id} className="bg-primary/20 p-1 rounded-md text-xs text-primary-foreground">
                       <p className="font-semibold truncate">{event.name}</p>
                       <p>{format(event.start, 'h:mm a')}</p>
                     </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Class Session</DialogTitle>
            <DialogDescription>
              {selectedDay ? `Add a new session for ${format(selectedDay, "MMMM d, yyyy")}` : "Select a day to add a session."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Class Name
              </Label>
              <Input id="name" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="e.g. Beginner Soccer" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="startTime" className="text-right">
                Start Time
              </Label>
              <Input id="startTime" value={startTime} onChange={(e) => setStartTime(e.target.value)} type="time" className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="endTime" className="text-right">
                End Time
              </Label>
              <Input id="endTime" value={endTime} onChange={(e) => setEndTime(e.target.value)} type="time" className="col-span-3" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" onClick={handleAddEvent}>Add Session</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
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

    