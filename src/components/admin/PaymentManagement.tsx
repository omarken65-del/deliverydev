import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, XCircle, Clock, Eye } from "lucide-react";

// Mock payment data
const mockPayments = [
  { 
    id: "PAY-001", 
    orderId: "ORD-001", 
    customer: "John Doe", 
    amount: "KSh 2,500", 
    method: "M-Pesa", 
    status: "verified", 
    transactionId: "MP240115001", 
    date: "2024-01-15",
    phoneNumber: "+254712345678"
  },
  { 
    id: "PAY-002", 
    orderId: "ORD-002", 
    customer: "Jane Smith", 
    amount: "KSh 1,800", 
    method: "M-Pesa", 
    status: "pending", 
    transactionId: "MP240115002", 
    date: "2024-01-15",
    phoneNumber: "+254723456789"
  },
  { 
    id: "PAY-003", 
    orderId: "ORD-003", 
    customer: "Mike Johnson", 
    amount: "KSh 3,200", 
    method: "Bank Transfer", 
    status: "verified", 
    transactionId: "BT240114001", 
    date: "2024-01-14",
    phoneNumber: "+254734567890"
  },
  { 
    id: "PAY-004", 
    orderId: "ORD-004", 
    customer: "Sarah Wilson", 
    amount: "KSh 1,500", 
    method: "M-Pesa", 
    status: "failed", 
    transactionId: "MP240114002", 
    date: "2024-01-14",
    phoneNumber: "+254745678901"
  }
];

export const PaymentManagement = () => {
  const [payments, setPayments] = useState(mockPayments);
  const [statusFilter, setStatusFilter] = useState("all");

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      verified: "default",
      pending: "secondary",
      failed: "destructive"
    };
    
    const icons = {
      verified: <CheckCircle className="h-3 w-3 mr-1" />,
      pending: <Clock className="h-3 w-3 mr-1" />,
      failed: <XCircle className="h-3 w-3 mr-1" />
    };
    
    return (
      <Badge variant={variants[status] || "secondary"} className="flex items-center">
        {icons[status as keyof typeof icons]}
        {status}
      </Badge>
    );
  };

  const updatePaymentStatus = (paymentId: string, newStatus: string) => {
    setPayments(payments.map(payment => 
      payment.id === paymentId ? { ...payment, status: newStatus } : payment
    ));
  };

  const filteredPayments = statusFilter === "all" 
    ? payments 
    : payments.filter(payment => payment.status === statusFilter);

  const totalAmount = payments
    .filter(p => p.status === 'verified')
    .reduce((sum, p) => sum + parseFloat(p.amount.replace(/[^\d.]/g, '')), 0);

  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + parseFloat(p.amount.replace(/[^\d.]/g, '')), 0);

  return (
    <div className="space-y-6">
      {/* Payment Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-emerald-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Verified Payments</p>
                <p className="text-2xl font-bold">KSh {totalAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-amber-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Pending Verification</p>
                <p className="text-2xl font-bold">KSh {pendingAmount.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <XCircle className="h-8 w-8 text-red-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Failed Payments</p>
                <p className="text-2xl font-bold">{payments.filter(p => p.status === 'failed').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payments Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Payment Verification</CardTitle>
              <CardDescription>Manage and verify customer payments</CardDescription>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{payment.orderId}</TableCell>
                  <TableCell>{payment.customer}</TableCell>
                  <TableCell className="font-medium">{payment.amount}</TableCell>
                  <TableCell>{payment.method}</TableCell>
                  <TableCell>{payment.transactionId}</TableCell>
                  <TableCell>{payment.phoneNumber}</TableCell>
                  <TableCell>{getStatusBadge(payment.status)}</TableCell>
                  <TableCell>{payment.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      {payment.status === 'pending' && (
                        <>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => updatePaymentStatus(payment.id, 'verified')}
                            className="text-emerald-600 hover:text-emerald-700"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => updatePaymentStatus(payment.id, 'failed')}
                            className="text-red-600 hover:text-red-700"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};