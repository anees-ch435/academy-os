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
  DropdownMenuSeparator,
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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";

// Mock data for initial display
const mockProducts = [
  { id: "1", name: "Soccer Ball", price: 25.00, stock: 50, status: "In Stock", image: "https://placehold.co/40x40.png" },
  { id: "2", name: "Swim Goggles", price: 15.50, stock: 120, status: "In Stock", image: "https://placehold.co/40x40.png" },
  { id: "3", name: "Tennis Racket", price: 79.99, stock: 0, status: "Out of Stock", image: "https://placehold.co/40x40.png" },
  { id: "4", name: "Gymnastics Leotard", price: 45.00, stock: 5, status: "Low Stock", image: "https://placehold.co/40x40.png" },
];

export default function ShopPage() {
  const [products, setProducts] = React.useState(mockProducts);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [editOpen, setEditOpen] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<any>(null);

  // State for new product form
  const [newProductName, setNewProductName] = React.useState("");
  const [newPrice, setNewPrice] = React.useState("");
  const [newStock, setNewStock] = React.useState("");
  
  const getStatus = (stock: number) => {
    if (stock === 0) return "Out of Stock";
    if (stock < 10) return "Low Stock";
    return "In Stock";
  }

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };
  
  const handleEditOpen = (product: any) => {
    setSelectedProduct(product);
    setEditOpen(true);
  }
  
  const handleEditSave = () => {
    if (selectedProduct) {
      setProducts(products.map(p => p.id === selectedProduct.id ? { ...selectedProduct, status: getStatus(Number(selectedProduct.stock)) } : p));
    }
    setEditOpen(false);
    setSelectedProduct(null);
  }
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (selectedProduct) {
      setSelectedProduct({ ...selectedProduct, [e.target.id]: e.target.value });
    }
  }

  const handleCreateProduct = () => {
    if (!newProductName || !newPrice || !newStock) {
      alert("Please fill out all fields.");
      return;
    }
    const newProduct = {
      id: (products.length + 1).toString(),
      name: newProductName,
      price: parseFloat(newPrice),
      stock: parseInt(newStock, 10),
      status: getStatus(parseInt(newStock, 10)),
      image: `https://placehold.co/40x40.png`
    };
    setProducts([...products, newProduct]);
    setCreateOpen(false);
    // Reset form fields
    setNewProductName("");
    setNewPrice("");
    setNewStock("");
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <CardTitle>Shop</CardTitle>
            <CardDescription>
              Manage products, inventory, and orders.
            </CardDescription>
          </div>
          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="w-full md:w-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>
                  Fill in the details for your new product.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="productName" className="text-right">
                    Name
                  </Label>
                  <Input id="productName" placeholder="e.g. Soccer Ball" className="col-span-3" value={newProductName} onChange={(e) => setNewProductName(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">
                    Price ($)
                  </Label>
                  <Input id="price" type="number" placeholder="25.00" className="col-span-3" value={newPrice} onChange={(e) => setNewPrice(e.target.value)} />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="stock" className="text-right">
                    Stock
                  </Label>
                  <Input id="stock" type="number" placeholder="50" className="col-span-3" value={newStock} onChange={(e) => setNewStock(e.target.value)} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={handleCreateProduct}>Add Product</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[64px] sm:table-cell">
                  <span className="sr-only">Image</span>
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Price</TableHead>
                <TableHead className="hidden md:table-cell">Stock</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="sm:table-cell">
                    <Avatar className="rounded-md">
                      <AvatarImage src={product.image} alt={product.name} data-ai-hint="product image" />
                      <AvatarFallback>{product.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant={
                      product.status === 'In Stock' ? 'default' :
                      product.status === 'Low Stock' ? 'secondary' : 'outline'
                    } className={
                      product.status === 'In Stock' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                      product.status === 'Low Stock' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' : 
                      product.status === 'Out of Stock' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300' : ''
                    }>
                      {product.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">${product.price.toFixed(2)}</TableCell>
                  <TableCell className="hidden md:table-cell">{product.stock}</TableCell>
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
                        <DropdownMenuItem onClick={() => handleEditOpen(product)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(product.id)} className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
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
            Showing <strong>1-{products.length}</strong> of <strong>{products.length}</strong> products
          </div>
        </CardFooter>
      </Card>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Make changes to the product details below.
            </DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input id="name" value={selectedProduct.name} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="price" className="text-right">
                  Price ($)
                </Label>
                <Input id="price" type="number" value={selectedProduct.price} onChange={handleInputChange} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="stock" className="text-right">
                  Stock
                </Label>
                <Input id="stock" type="number" value={selectedProduct.stock} onChange={handleInputChange} className="col-span-3" />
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
