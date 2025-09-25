import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Loader2, Smartphone, Shield, CheckCircle } from "lucide-react";
import { CartItem } from "@/types/product";
import { MpesaPaymentData } from "@/types/payment";
import { DeliveryLocationSelector } from "@/components/DeliveryLocationSelector";

interface CheckoutProps {
  cartItems: CartItem[];
  onPaymentSuccess: (transactionId: string) => void;
  onBack: () => void;
}

export function Checkout({ cartItems, onPaymentSuccess, onBack }: CheckoutProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [county, setCounty] = useState("");
  const [town, setTown] = useState("");
  const [area, setArea] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'details' | 'payment' | 'success'>('details');

  const itemsTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalAmount = itemsTotal + deliveryFee;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handlePhoneChange = (value: string) => {
    // Format phone number to 254XXXXXXXXX format
    let formatted = value.replace(/\D/g, '');
    if (formatted.startsWith('0')) {
      formatted = '254' + formatted.slice(1);
    } else if (!formatted.startsWith('254')) {
      formatted = '254' + formatted;
    }
    setPhoneNumber(formatted);
  };

  const handleLocationChange = (newCounty: string, newTown: string, newArea: string, newDeliveryFee: number) => {
    setCounty(newCounty);
    setTown(newTown);
    setArea(newArea);
    setDeliveryFee(newDeliveryFee);
  };

  const handleSubmitDetails = () => {
    if (phoneNumber && county && town && area) {
      setPaymentStep('payment');
    }
  };

  const handleMpesaPayment = async () => {
    setIsProcessing(true);
    
    try {
      // In a real implementation, this would call your Supabase edge function
      const paymentData: MpesaPaymentData = {
        phoneNumber,
        amount: totalAmount,
        orderId: `RF-${Date.now()}`,
        description: `RioFish Order - ${totalItems} items to ${area}, ${town}`
      };

      // Simulate API call - replace with actual M-Pesa integration
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate successful payment
      const transactionId = `MP${Date.now()}`;
      setPaymentStep('success');
      onPaymentSuccess(transactionId);
      
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (paymentStep === 'success') {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold mb-2 text-green-600">Payment Successful!</h3>
        <p className="text-muted-foreground mb-6">
          Your order has been confirmed and will be prepared for delivery.
        </p>
        <Button onClick={onBack} variant="premium">
          Place Another Order
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← Back to Cart
        </Button>
        <h2 className="text-2xl font-bold text-primary">Checkout</h2>
        <div></div>
      </div>

      {/* Order Summary */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Order Summary
            <Badge variant="secondary">{totalItems} items</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.quantity} × KSh {item.price.toLocaleString()}
                  </p>
                </div>
              </div>
              <span className="font-semibold">
                KSh {(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          ))}
          <Separator />
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-semibold">KSh {itemsTotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : ''}`}>
              {deliveryFee === 0 ? 'FREE' : `KSh ${deliveryFee}`}
            </span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-bold text-primary">
            <span>Total</span>
            <span>KSh {totalAmount.toLocaleString()}</span>
          </div>
        </CardContent>
      </Card>

      {paymentStep === 'details' && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Order & Delivery Details</CardTitle>
          </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="phone">Phone Number (M-Pesa)</Label>
            <Input
              id="phone"
              placeholder="0712345678 or 254712345678"
              value={phoneNumber}
              onChange={(e) => handlePhoneChange(e.target.value)}
              className="mt-1"
            />
            <p className="text-xs text-muted-foreground mt-1">
              We'll use this number for M-Pesa payment and delivery updates
            </p>
          </div>

          <DeliveryLocationSelector
            onLocationChange={handleLocationChange}
            selectedCounty={county}
            selectedTown={town}
            selectedArea={area}
          />

          <div>
            <Label htmlFor="notes">Additional Delivery Notes (Optional)</Label>
            <Input
              id="notes"
              placeholder="e.g., Apartment number, landmark, special instructions..."
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              className="mt-1"
            />
          </div>

          <Button 
            onClick={handleSubmitDetails}
            disabled={!phoneNumber || !county || !town || !area}
            className="w-full"
            variant="premium"
          >
            Continue to Payment
          </Button>
          </CardContent>
        </Card>
      )}

      {paymentStep === 'payment' && (
        <Card className="shadow-premium">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="w-5 h-5" />
              M-Pesa Payment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-green-800">Secure M-Pesa Payment</h4>
                  <p className="text-sm text-green-700">
                    You will receive an M-Pesa prompt on your phone to complete the payment
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Phone Number:</span>
                <span className="font-medium">{phoneNumber}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Location:</span>
                <span className="font-medium text-right">{area}, {town}, {county}</span>
              </div>
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-medium">KSh {itemsTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee:</span>
                <span className={`font-medium ${deliveryFee === 0 ? 'text-green-600' : ''}`}>
                  {deliveryFee === 0 ? 'FREE' : `KSh ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="font-bold text-lg">KSh {totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Payment Instructions:</h4>
              <ol className="text-sm space-y-1 text-muted-foreground">
                <li>1. Click "Pay with M-Pesa" below</li>
                <li>2. Enter your M-Pesa PIN when prompted</li>
                <li>3. Wait for payment confirmation</li>
                <li>4. Your order will be confirmed automatically</li>
              </ol>
            </div>

            <Button 
              onClick={handleMpesaPayment}
              disabled={isProcessing}
              className="w-full"
              variant="accent"
              size="lg"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <Smartphone className="w-4 h-4 mr-2" />
                  Pay with M-Pesa
                </>
              )}
            </Button>

            {isProcessing && (
              <div className="text-center text-sm text-muted-foreground">
                <p>Check your phone for the M-Pesa payment prompt</p>
                <p>This usually takes 10-30 seconds</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}