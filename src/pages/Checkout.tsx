import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import {
  Check,
  CreditCard,
  Wallet,
  Banknote,
  Truck,
  Shield,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';

type Step = 'shipping' | 'payment' | 'confirmation';

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState<Step>('shipping');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const deliveryCharge = totalPrice >= 500 ? 0 : 50;
  const finalTotal = totalPrice + deliveryCharge;

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('payment');
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep('confirmation');
    clearCart();
    toast({
      title: 'Order Placed Successfully!',
      description: 'Thank you for your order. You will receive a confirmation email shortly.',
    });
  };

  if (items.length === 0 && currentStep !== 'confirmation') {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Link to="/products">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const steps = [
    { id: 'shipping', label: 'Shipping', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'confirmation', label: 'Confirmation', icon: CheckCircle2 },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <Layout>
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          {/* Progress Steps */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${
                      index <= currentStepIndex
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {index < currentStepIndex ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <span
                    className={`ml-2 text-sm font-medium hidden sm:block ${
                      index <= currentStepIndex
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {step.label}
                  </span>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-12 sm:w-24 h-0.5 mx-2 ${
                        index < currentStepIndex ? 'bg-primary' : 'bg-muted'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Shipping Step */}
              {currentStep === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="bg-card rounded-xl p-6 md:p-8 shadow-card">
                    <h2 className="font-display text-2xl font-bold mb-6">
                      Shipping Information
                    </h2>
                    <form onSubmit={handleSubmitShipping} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label>First Name *</Label>
                          <Input className="mt-2" required />
                        </div>
                        <div>
                          <Label>Last Name *</Label>
                          <Input className="mt-2" required />
                        </div>
                      </div>

                      <div>
                        <Label>Email *</Label>
                        <Input type="email" className="mt-2" required />
                      </div>

                      <div>
                        <Label>Phone *</Label>
                        <Input className="mt-2" required />
                      </div>

                      <div>
                        <Label>Address *</Label>
                        <Textarea className="mt-2" rows={3} required />
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                          <Label>City *</Label>
                          <Input className="mt-2" required />
                        </div>
                        <div>
                          <Label>State *</Label>
                          <Input className="mt-2" required />
                        </div>
                        <div>
                          <Label>PIN Code *</Label>
                          <Input className="mt-2" required />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Checkbox id="save-address" />
                        <Label htmlFor="save-address" className="text-sm">
                          Save this address for future orders
                        </Label>
                      </div>

                      <div className="flex gap-4">
                        <Link to="/cart">
                          <Button type="button" variant="outline" className="gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            Back to Cart
                          </Button>
                        </Link>
                        <Button type="submit" className="flex-1">
                          Continue to Payment
                        </Button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}

              {/* Payment Step */}
              {currentStep === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="bg-card rounded-xl p-6 md:p-8 shadow-card">
                    <h2 className="font-display text-2xl font-bold mb-6">
                      Payment Method
                    </h2>
                    <form onSubmit={handleSubmitPayment} className="space-y-6">
                      <RadioGroup
                        value={paymentMethod}
                        onValueChange={setPaymentMethod}
                        className="space-y-4"
                      >
                        <div
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                            paymentMethod === 'card'
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          }`}
                          onClick={() => setPaymentMethod('card')}
                        >
                          <RadioGroupItem value="card" id="card" />
                          <CreditCard className="h-6 w-6 text-primary" />
                          <div className="flex-1">
                            <Label htmlFor="card" className="font-medium cursor-pointer">
                              Credit / Debit Card
                            </Label>
                            <p className="text-sm text-muted-foreground">
                              Pay securely with your card
                            </p>
                          </div>
                        </div>

                        <div
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                            paymentMethod === 'upi'
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          }`}
                          onClick={() => setPaymentMethod('upi')}
                        >
                          <RadioGroupItem value="upi" id="upi" />
                          <Wallet className="h-6 w-6 text-primary" />
                          <div className="flex-1">
                            <Label htmlFor="upi" className="font-medium cursor-pointer">
                              UPI Payment
                            </Label>
                            <p className="text-sm text-muted-foreground">
                              GPay, PhonePe, Paytm, etc.
                            </p>
                          </div>
                        </div>

                        <div
                          className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-colors cursor-pointer ${
                            paymentMethod === 'cod'
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                          }`}
                          onClick={() => setPaymentMethod('cod')}
                        >
                          <RadioGroupItem value="cod" id="cod" />
                          <Banknote className="h-6 w-6 text-primary" />
                          <div className="flex-1">
                            <Label htmlFor="cod" className="font-medium cursor-pointer">
                              Cash on Delivery
                            </Label>
                            <p className="text-sm text-muted-foreground">
                              Pay when you receive
                            </p>
                          </div>
                        </div>
                      </RadioGroup>

                      {paymentMethod === 'card' && (
                        <div className="space-y-4 pt-4 border-t">
                          <div>
                            <Label>Card Number</Label>
                            <Input className="mt-2" placeholder="1234 5678 9012 3456" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label>Expiry Date</Label>
                              <Input className="mt-2" placeholder="MM/YY" />
                            </div>
                            <div>
                              <Label>CVV</Label>
                              <Input className="mt-2" placeholder="123" />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-4">
                        <Button
                          type="button"
                          variant="outline"
                          className="gap-2"
                          onClick={() => setCurrentStep('shipping')}
                        >
                          <ArrowLeft className="h-4 w-4" />
                          Back
                        </Button>
                        <Button type="submit" className="flex-1">
                          Place Order - ₹{finalTotal}
                        </Button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              )}

              {/* Confirmation Step */}
              {currentStep === 'confirmation' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-12 w-12 text-primary" />
                  </div>
                  <h2 className="font-display text-3xl font-bold mb-4">
                    Order Confirmed!
                  </h2>
                  <p className="text-muted-foreground mb-2">
                    Thank you for your order. Your order number is:
                  </p>
                  <p className="text-2xl font-bold text-primary mb-6">
                    #NRF{Math.random().toString().slice(2, 10).toUpperCase()}
                  </p>
                  <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                    We've sent a confirmation email with order details. You can track your order status using the order number.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/products">
                      <Button variant="outline">Continue Shopping</Button>
                    </Link>
                    <Link to="/">
                      <Button>Go to Homepage</Button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            {currentStep !== 'confirmation' && (
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-card rounded-xl p-6 shadow-card sticky top-24"
                >
                  <h3 className="font-display text-lg font-bold mb-4">
                    Order Summary
                  </h3>

                  <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-1">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                          <p className="text-sm font-semibold">
                            ₹{item.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₹{totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery</span>
                      <span className={deliveryCharge === 0 ? 'text-primary' : ''}>
                        {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total</span>
                      <span className="text-primary">₹{finalTotal}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>Secure checkout powered by SSL</span>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Checkout;
