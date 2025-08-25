import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EnrolmentsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Enrolments</CardTitle>
          <CardDescription>
            Manage student enrolments and waitlists.
          </CardDescription>
        </div>
        <Button>Bulk Actions</Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-96 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Enrolments table component will be here.</p>
        </div>
      </CardContent>
    </Card>
  )
}
