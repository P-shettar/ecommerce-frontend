import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ShoppingBag } from "lucide-react"
import { useState } from "react"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

// 🛠️ Example orders (replace with API call later)
type OrderType = {
  id: string
  userName: string
  items: string
  total: number
  status: string
  date: string
  address: string
}

const sampleOrders: OrderType[] = [
  {
    id: "1",
    userName: "Mohanraj",
    items: "Phone 1, Phone 2",
    total: 400000,
    status: "Delivered",
    date: "02/04/2026",
    address: "1/11, State, 111-222",
  },
]

const statuses = ["Pending", "Shipped", "Cancelled", "Delivered"]

const AdminOrders = () => {
  const [orders, setOrders] = useState<OrderType[]>(sampleOrders)
  const [editOpen, setEditOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState<OrderType | null>(null)
  const [status, setStatus] = useState<string>("")

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedOrder) return

    try {
      // 🛠️ API call to update order status here
      setOrders((prev) =>
        prev.map((o) =>
          o.id === selectedOrder.id ? { ...o, status } : o
        )
      )
      toast.success("Order status updated!")
      setEditOpen(false)
    } catch {
      toast.error("Failed to update order status")
    }
  }

  return (
    <div className="p-4 flex justify-center items-center w-full flex-col gap-4">
      <div className="w-full flex flex-row">
        <div className="w-1/2 flex justify-start items-center">
          <h2 className="font-bold">Orders</h2>
        </div>
      </div>

      <Table className="w-full bg-gray-50 p-4 rounded-md">
        <TableHeader className="bg-gray-300">
          <TableRow>
            <TableHead>User Name</TableHead>
            <TableHead>Item Summary</TableHead>
            <TableHead>Total Price</TableHead>
            <TableHead>Order Status</TableHead>
            <TableHead>Order Date</TableHead>
            <TableHead>Address</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.userName}</TableCell>
              <TableCell>{order.items}</TableCell>
              <TableCell>{order.total}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.date}</TableCell>
              <TableCell>{order.address}</TableCell>
              <TableCell className="text-right">
                <Button
                  className="border-2 border-cyan-600 cursor-pointer"
                  variant="outline"
                  onClick={() => {
                    setSelectedOrder(order)
                    setStatus(order.status)
                    setEditOpen(true)
                  }}
                >
                  <ShoppingBag className="h-8 w-8 text-cyan-600" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <form onSubmit={handleSave}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Update Status</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Order Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Order Status</SelectLabel>
                    {statuses.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>

              <div className="grid gap-3">
                <p>Address</p>
                <p className="font-semibold">{selectedOrder?.address}</p>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline" onClick={() => setEditOpen(false)}>
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </div>
  )
}

export default AdminOrders
