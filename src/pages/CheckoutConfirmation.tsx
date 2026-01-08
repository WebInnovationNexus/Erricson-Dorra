import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/data/products";

const CheckoutConfirmation = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const order = state?.order;

  if (!order) {
    return (
      <div className="container mx-auto px-6 py-12">
        <h1 className="font-display text-2xl mb-4">No order found</h1>
        <p className="text-muted-foreground mb-6">It looks like you don't have a recent order. You can return to the shop to begin.</p>
        <Button onClick={() => navigate('/')}>Continue shopping</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="font-display text-3xl mb-3">Thank you — your order is confirmed</h1>
        <p className="text-muted-foreground mb-6">This demo generated a fake order confirmation. No payment was processed.</p>

        <div className="bg-card border rounded-lg p-6 text-left">
          <p className="font-medium mb-2">Order ID: <span className="font-display">{order.id}</span></p>
          <p className="text-sm text-muted-foreground mb-4">Payment: {order.paymentMethod} (demo)</p>

          <div className="space-y-3 mb-4">
            {order.items.map((it: any) => (
              <div key={it.product.id} className="flex justify-between text-sm" >
                <div>{it.product.name} × {it.quantity}</div>
                <div>{formatPrice(it.product.price * it.quantity)}</div>
              </div>
            ))}
          </div>

          <hr className="my-3" />

          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span>{formatPrice(order.shipping)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Tax</span>
            <span>{formatPrice(order.tax)}</span>
          </div>

          <div className="flex justify-between text-lg font-display mt-4">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>

          <div className="mt-6">
            <p className="text-sm text-muted-foreground">A confirmation email would be sent to the address provided (demo).</p>
          </div>
        </div>

        <div className="mt-8 flex gap-3 justify-center">
          <Button onClick={() => navigate('/')}>Back to shop</Button>
          <Button variant="outline" onClick={() => navigate('/contact')}>Contact support</Button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutConfirmation;
