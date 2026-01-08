import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";

const SHIPPING_FEE = 150; // ZAR flat
const TAX_RATE = 0.15; // 15%

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [processing, setProcessing] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    postalCode: "",
    country: "South Africa",
    paymentMethod: "eft",
  });

  const subtotal = totalPrice;
  const shipping = items.length === 0 ? 0 : SHIPPING_FEE;
  const tax = Math.round((subtotal + shipping) * TAX_RATE);
  const total = subtotal + shipping + tax;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    // Minimal validation
    if (!form.firstName || !form.lastName || !form.addressLine1 || !form.city || !form.postalCode) {
      alert("Please fill in the required shipping fields.");
      return;
    }

    setProcessing(true);
    // Simulate processing delay
    await new Promise((r) => setTimeout(r, 900));

    const order = {
      id: `ED-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      items,
      subtotal,
      shipping,
      tax,
      total,
      shippingAddress: { ...form },
      paymentMethod: form.paymentMethod,
    };

    // Clear cart (frontend only)
    clearCart();

    // Navigate to confirmation page with order in state
    navigate("/checkout/confirmation", { state: { order } });
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="font-display text-3xl mb-6">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Details</CardTitle>
                <CardDescription>Please enter the delivery address for your order.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>First name</Label>
                    <Input name="firstName" value={form.firstName} onChange={handleChange} required />
                  </div>
                  <div>
                    <Label>Last name</Label>
                    <Input name="lastName" value={form.lastName} onChange={handleChange} required />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Email</Label>
                    <Input name="email" type="email" value={form.email} onChange={handleChange} />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Phone</Label>
                    <Input name="phone" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Address line 1</Label>
                    <Input name="addressLine1" value={form.addressLine1} onChange={handleChange} required />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Address line 2</Label>
                    <Input name="addressLine2" value={form.addressLine2} onChange={handleChange} />
                  </div>
                  <div>
                    <Label>City</Label>
                    <Input name="city" value={form.city} onChange={handleChange} required />
                  </div>
                  <div>
                    <Label>Postal code</Label>
                    <Input name="postalCode" value={form.postalCode} onChange={handleChange} required />
                  </div>
                  <div className="md:col-span-2">
                    <Label>Country</Label>
                    <Input name="country" value={form.country} onChange={handleChange} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment</CardTitle>
                <CardDescription>
                  Select a payment method. This is a frontend demo only — no real payment processing will occur.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <label className="flex items-center gap-3">
                    <input type="radio" name="paymentMethod" value="eft" checked={form.paymentMethod === "eft"} onChange={handleChange} />
                    <span className="ml-2">EFT / VISA (demo)</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="paymentMethod" value="payfast" checked={form.paymentMethod === "payfast"} onChange={handleChange} />
                    <span className="ml-2">PayFast (demo)</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="paymentMethod" value="yoco" checked={form.paymentMethod === "yoco"} onChange={handleChange} />
                    <span className="ml-2">Yoco (demo)</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="paymentMethod" value="ozow" checked={form.paymentMethod === "ozow"} onChange={handleChange} />
                    <span className="ml-2">Ozow (demo)</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="paymentMethod" value="zapper" checked={form.paymentMethod === "zapper"} onChange={handleChange} />
                    <span className="ml-2">Zapper (demo)</span>
                  </label>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => navigate(-1)} disabled={processing}>Back</Button>
              <Button type="submit" variant="heroGold" size="lg" disabled={processing || items.length === 0}>
                {processing ? "Processing…" : "Place Order"}
              </Button>
            </div>
          </form>
        </div>

        <aside>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>Overview of items, taxes and delivery.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {items.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Your cart is empty</p>
                ) : (
                  <div className="space-y-3">
                    {items.map((it) => (
                      <div key={it.product.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-14 bg-secondary overflow-hidden">
                            <img src={it.product.image} alt={it.product.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="text-sm font-display">{it.product.name}</div>
                            <div className="text-xs text-muted-foreground">Qty: {it.quantity}</div>
                          </div>
                        </div>
                        <div className="text-sm font-display">{formatPrice(it.product.price * it.quantity)}</div>
                      </div>
                    ))}

                    <hr className="my-3" />

                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>{formatPrice(shipping)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax ({Math.round(TAX_RATE * 100)}%)</span>
                      <span>{formatPrice(tax)}</span>
                    </div>

                    <div className="flex justify-between text-lg font-display mt-3">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>

                    <p className="text-xs text-muted-foreground mt-4">
                      This is a demo checkout UI. No payment will be processed.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
