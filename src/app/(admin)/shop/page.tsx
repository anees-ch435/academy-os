import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ShopPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Shop</CardTitle>
          <CardDescription>
            Manage products, inventory, and orders.
          </CardDescription>
        </div>
        <Button>Add Product</Button>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-96 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">Shop products and orders will be here.</p>
        </div>
      </CardContent>
    </Card>
  )
}
