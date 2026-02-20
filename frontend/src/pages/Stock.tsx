import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { FiPlus, FiMinus } from 'react-icons/fi';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function Stock() {
  const { products, stockAlerts, fetchProducts, fetchStockAlerts } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [movementType, setMovementType] = useState<'entry' | 'adjustment'>('entry');
  const [quantity, setQuantity] = useState('');
  const [reason, setReason] = useState('');

  useEffect(() => {
    fetchProducts();
    fetchStockAlerts();
  }, [fetchProducts, fetchStockAlerts]);

  const openModal = (productId: number, type: 'entry' | 'adjustment') => {
    setSelectedProduct(productId);
    setMovementType(type);
    setQuantity('');
    setReason('');
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    try {
      const endpoint = movementType === 'entry' ? '/stock/entry' : '/stock/adjustment';
      await api.post(endpoint, {
        productId: selectedProduct,
        quantity: parseInt(quantity),
        reason,
      });
      toast.success(movementType === 'entry' ? 'Entrada registrada' : 'Ajuste realizado');
      fetchProducts();
      fetchStockAlerts();
      setShowModal(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al procesar');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Control de Stock</h1>
      </div>

      {stockAlerts.length > 0 && (
        <div className="alert alert-warning">
          ⚠️ Hay {stockAlerts.length} productos con stock bajo
        </div>
      )}

      <table className="table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Stock Actual</th>
            <th>Stock Mínimo</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {(products || []).map((product) => (
            <tr key={product.id}>
              <td>{product.sku}</td>
              <td>{product.name}</td>
              <td>{product.category?.name}</td>
              <td className={product.stock <= product.minStock ? 'danger' : ''}>
                {product.stock}
              </td>
              <td>{product.minStock}</td>
              <td>
                {product.stock <= product.minStock ? (
                  <span className="badge danger">Bajo</span>
                ) : (
                  <span className="badge success">OK</span>
                )}
              </td>
              <td>
                <button 
                  className="btn btn-sm btn-success"
                  onClick={() => openModal(product.id, 'entry')}
                >
                  <FiPlus /> Entrada
                </button>
                <button 
                  className="btn btn-sm"
                  onClick={() => openModal(product.id, 'adjustment')}
                >
                  <FiMinus /> Ajuste
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{movementType === 'entry' ? 'Entrada de Stock' : 'Ajuste de Stock'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Cantidad {movementType === 'adjustment' && '(puede ser negativa)'}</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min={movementType === 'entry' ? '1' : undefined}
                  required
                />
              </div>
              <div className="form-group">
                <label>Motivo</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Confirmar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
