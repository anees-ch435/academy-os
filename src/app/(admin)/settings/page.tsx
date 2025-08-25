'use client';
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
  // Mock state for form fields
  const [profileName, setProfileName] = React.useState("Admin User");
  const [profileEmail, setProfileEmail] = React.useState("admin@classverse.com");

  const [academyName, setAcademyName] = React.useState("ClassVerse Academy");
  const [academyEmail, setAcademyEmail] = React.useState("contact@classverse.com");
  const [academyPhone, setAcademyPhone] = React.useState("555-123-4567");
  const [academyAddress, setAcademyAddress] = React.useState("123 Academy Lane, Suite 100, Knowledge City, 54321");


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and academy settings.
        </p>
      </div>
      <Separator />
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="profile">My Profile</TabsTrigger>
          <TabsTrigger value="academy">Academy</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>My Profile</CardTitle>
              <CardDescription>
                Update your personal information.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-center gap-4">
                 <Avatar className="h-16 w-16">
                    <AvatarImage src="https://placehold.co/80x80.png" alt="@user" data-ai-hint="person avatar" />
                    <AvatarFallback>AU</AvatarFallback>
                  </Avatar>
                  <Button variant="outline">Change Photo</Button>
               </div>
              <div className="space-y-2">
                <Label htmlFor="profileName">Name</Label>
                <Input id="profileName" value={profileName} onChange={(e) => setProfileName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="profileEmail">Email</Label>
                <Input id="profileEmail" type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" />
              </div>
            </CardContent>
            <CardFooter>
               <Button>Update Profile</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="academy">
           <Card>
            <CardHeader>
              <CardTitle>Academy Settings</CardTitle>
              <CardDescription>
                Manage your academy's information and branding.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="academyName">Academy Name</Label>
                <Input id="academyName" value={academyName} onChange={(e) => setAcademyName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="academyEmail">Contact Email</Label>
                <Input id="academyEmail" type="email" value={academyEmail} onChange={(e) => setAcademyEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="academyPhone">Contact Phone</Label>
                <Input id="academyPhone" type="tel" value={academyPhone} onChange={(e) => setAcademyPhone(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="academyAddress">Address</Label>
                <Textarea id="academyAddress" value={academyAddress} onChange={(e) => setAcademyAddress(e.target.value)} />
              </div>
            </CardContent>
             <CardFooter>
               <Button>Update Academy Settings</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
