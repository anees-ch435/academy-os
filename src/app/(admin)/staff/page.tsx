import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StaffPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Coaches & Staff</CardTitle>
          <CardDescription>
            Manage staff profiles, availability, and certifications.
          </CardDescription>
        </div>
        <Button>Add Staff Member</Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-96 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Staff table component will be here.</p>
        </div>
      </CardContent>
    </Card>
  )
}
