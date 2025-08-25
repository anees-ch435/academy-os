
'use client';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import React from "react";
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock data for initial display
const mockCoupons = [
  { id: "1", code: "SUMMER20", discount: "20%", status: "Active" },
  { id: "2", code: "WELCOME10", discount: "$10", status: "Active" },
  { id: "3", code: "EXPIRED50", discount: "50%", status: "Expired" },
];

export default function PaymentsPage() {
  const [coupons, setCoupons] = React.useState(mockCoupons);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [selectedCoupon, setSelectedCoupon] = React.useState<any>(null);

  // State for new coupon form
  const [newCouponCode, setNewCouponCode] = React.useState("");
  const [newDiscount, setNewDiscount] = React.useState("");
  const [newStatus, setNewStatus] = React.useState("Active");

  const handleDelete = (id: string) => {
    setCoupons(coupons.filter(c => c.id !== id));
  };
  
  const handleEditOpen = (coupon: any) => {
    setSelectedCoupon(coupon);
    setEditOpen(true);
  }
  
  const handleEditSave = () => {
    if (selectedCoupon) {
      setCoupons(coupons.map(c => c.id === selectedCoupon.id ? selectedCoupon : c));
    }
    setEditOpen(false);
    setSelectedCoupon(null);
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (selectedCoupon) {
      setSelectedCoupon({ ...selectedCoupon, [e.target.id]: e.target.value });
    }
  }

  const handleStatusChange = (value: string) => {
    if (selectedCoupon) {
      setSelectedCoupon({ ...selectedCoupon, status: value });
    }
  };


  const handleCreateCoupon = () => {
    if (!newCouponCode || !newDiscount) {
      alert("Please fill out all fields.");
      return;
    }
    const newCoupon = {
      id: (coupons.length + 1).toString(),
      code: newCouponCode,
      discount: newDiscount,
      status: newStatus,
    };
    setCoupons([...coupons, newCoupon]);
    setCreateOpen(false);
    // Reset form fields
    setNewCouponCode("");
    setNewDiscount("");
    setNewStatus("Active");
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Payments & Coupons</CardTitle>
            <CardDescription>
              Manage coupons and view payment history.
            </CardDescription>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Coupon
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Coupon</DialogTitle>
                <DialogDescription>
                  Fill in the details for the new coupon.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="couponCode" className="text-right">
                    Code
                  </Label>
                  <Input id="couponCode" placeholder="e.g. SUMMER20" className="col-span-3" value={newCouponCode} onChange={(e) => setNewCouponCode(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="discount" className="text-right">
                    Discount
                  </Label>
                  <Input id="discount" placeholder="e.g. 20% or $10" className="col-span-3" value={newDiscount} onChange={(e) => setNewDiscount(e.target.value)} />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="status" className="text-right">
                    Status
                  </Label>
                   <Select value={newStatus} onValueChange={setNewStatus}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={handleCreateCoupon}>Create Coupon</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {coupons.map((coupon) => (
                <TableRow key={coupon.id}>
                  <TableCell className="font-medium">{coupon.code}</TableCell>
                  <TableCell>{coupon.discount}</TableCell>
                  <TableCell>
                    <Badge variant={coupon.status === 'Active' ? 'default' : 'outline'} className={
                      coupon.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                      'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                    }>
                      {coupon.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEditOpen(coupon)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(coupon.id)} className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>1-{coupons.length}</strong> of <strong>{coupons.length}</strong> coupons
          </div>
        </CardFooter>
      </Card>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Coupon</DialogTitle>
            <DialogDescription>
              Make changes to the coupon details below.
            </DialogDescription>
          </DialogHeader>
          {selectedCoupon && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="code" className="text-right">
                  Code
                </Label>
                <Input id="code" value={selectedCoupon.code} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="discount" className="text-right">
                  Discount
                </Label>
                <Input id="discount" value={selectedCoupon.discount} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="status" className="text-right">
                    Status
                  </Label>
                   <Select value={selectedCoupon.status} onValueChange={handleStatusChange}>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button type="submit" onClick={handleEditSave}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

