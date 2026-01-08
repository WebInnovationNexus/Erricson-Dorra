import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getProductBySlug, formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const ProductPage: React.FC = () => {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-12">
        <h1 className="font-display text-2xl mb-4">Product not found</h1>
        <p className="text-muted-foreground mb-6">The product you are looking for does not exist.</p>
        <Button asChild>
          <Link to="/">Return to shop</Link>
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    navigate("/checkout");
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          <div className="bg-card rounded-lg overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-[520px] object-cover" />
          </div>
          {/* Simple thumbnails if there were more images */}
        </div>

        <div className="lg:w-1/2">
          <h1 className="font-display text-3xl mb-2">{product.name}</h1>
          <div className="mb-4">
            <span className="text-2xl font-display text-primary">{formatPrice(product.price)}</span>
            <span className="ml-3 text-sm text-muted-foreground">{product.stockQuantity > 0 ? `${product.stockQuantity} in stock` : 'Out of stock'}</span>
          </div>

          <p className="text-muted-foreground mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-border rounded-sm overflow-hidden">
              <button
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-2"
              >
                –
              </button>
              <div className="px-6 py-2 bg-background">{quantity}</div>
              <button
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(product.stockQuantity, q + 1))}
                className="px-3 py-2"
              >
                +
              </button>
            </div>

            <div className="flex gap-3">
              <Button variant="heroGold" onClick={handleAddToCart} disabled={product.stockQuantity === 0}>
                Add to cart
              </Button>
              <Button variant="outline" onClick={handleBuyNow} disabled={product.stockQuantity === 0}>
                Buy now
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Product details</CardTitle>
              <CardDescription>Additional information about this item.</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-1 gap-3">
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Category</dt>
                  <dd className="font-medium">{product.category}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">Stock</dt>
                  <dd className="font-medium">{product.stockQuantity}</dd>
                </div>
                <div className="flex justify-between text-sm">
                  <dt className="text-muted-foreground">SKU</dt>
                  <dd className="font-medium">{product.slug}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>

          <div className="mt-6">
            <Button variant="link" size="sm" onClick={() => navigate(-1)}>
              ← Back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
