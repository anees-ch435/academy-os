import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StudentsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Students & Families</CardTitle>
          <CardDescription>
            Manage students, guardians, and their relationships.
          </CardDescription>
        </div>
        <Button>Add Student</Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-96 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Students table component will be here.</p>
        </div>
      </CardContent>
    </Card>
  )
}
