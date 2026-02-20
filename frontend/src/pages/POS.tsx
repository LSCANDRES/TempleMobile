import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { FiPlus, FiMinus, FiTrash2, FiShoppingCart } from 'react-icons/fi';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function POS() {
  const { products, fetchProducts, cart, addToCart, updateCartQuantity, removeFromCart, clearCart } = useStore();
  const [search, setSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'CARD' | 'TRANSFER'>('CASH');
  const [discount, setDiscount] = useState(0);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = (products || []).filter(p => 
    p.active && p.stock > 0 &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || 
     p.sku.toLowerCase().includes(search.toLowerCase()))
  );

  const subtotal = (cart || []).reduce((sum, item) => sum + Number(item.product.salePrice) * item.quantity, 0);
  const total = subtotal - discount;

  const handleSale = async () => {
    if (cart.length === 0) {
      toast.error('Agregue productos al carrito');
      return;
    }

    setProcessing(true);
    try {
      const payload = {
        items: cart.map(item => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        paymentMethod,
        discount,
      };

      const { data } = await api.post('/sales', payload);
      toast.success(`Venta ${data.data.saleNumber} completada!`);
      clearCart();
      setDiscount(0);
      fetchProducts(); // Refresh stock
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al procesar venta');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="pos-container">
      <div className="pos-products">
        <div className="pos-search">
          <input
            type="text"
            placeholder="Buscar producto por nombre o SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="product-card"
              onClick={() => addToCart(product)}
            >
              <div className="product-name">{product.name}</div>
              <div className="product-sku">{product.sku}</div>
              <div className="product-price">${Number(product.salePrice).toFixed(2)}</div>
              <div className="product-stock">Stock: {product.stock}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pos-cart">
        <h2><FiShoppingCart /> Carrito</h2>
        
        {cart.length === 0 ? (
          <p className="cart-empty">Carrito vacío</p>
        ) : (
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.product.id} className="cart-item">
                <div className="cart-item-info">
                  <span className="cart-item-name">{item.product.name}</span>
                  <span className="cart-item-price">
                    ${Number(item.product.salePrice).toFixed(2)} c/u
                  </span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}>
                    <FiMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                  >
                    <FiPlus />
                  </button>
                  <button className="danger" onClick={() => removeFromCart(item.product.id)}>
                    <FiTrash2 />
                  </button>
                </div>
                <div className="cart-item-subtotal">
                  ${(Number(item.product.salePrice) * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Descuento:</span>
            <input
              type="number"
              min="0"
              max={subtotal}
              value={discount}
              onChange={(e) => setDiscount(Math.min(parseFloat(e.target.value) || 0, subtotal))}
            />
          </div>
          <div className="summary-row total">
            <span>TOTAL:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="payment-method">
          <label>Método de pago:</label>
          <div className="payment-options">
            {(['CASH', 'CARD', 'TRANSFER'] as const).map((method) => (
              <button
                key={method}
                className={`payment-btn ${paymentMethod === method ? 'active' : ''}`}
                onClick={() => setPaymentMethod(method)}
              >
                {method === 'CASH' ? '💵 Efectivo' : method === 'CARD' ? '💳 Tarjeta' : '📱 Transfer'}
              </button>
            ))}
          </div>
        </div>

        <button 
          className="btn btn-primary btn-lg"
          onClick={handleSale}
          disabled={cart.length === 0 || processing}
        >
          {processing ? 'Procesando...' : `Cobrar $${total.toFixed(2)}`}
        </button>
      </div>
    </div>
  );
}
