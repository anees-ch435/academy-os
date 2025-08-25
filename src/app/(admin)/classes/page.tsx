import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ClassesPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Classes</CardTitle>
          <CardDescription>
            Manage class templates and scheduled sessions.
          </CardDescription>
        </div>
        <Button>Create Class</Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-96 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Classes table component will be here.</p>
        </div>
      </CardContent>
    </Card>
  )
}
