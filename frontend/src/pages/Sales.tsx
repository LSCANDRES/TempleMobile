import { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';
import { FiEye, FiXCircle } from 'react-icons/fi';
import api from '../api/axios';
import toast from 'react-hot-toast';
import type { Sale } from '../types';

export default function Sales() {
  const { sales, fetchSales, loading } = useStore();
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [saleToCancel, setSaleToCancel] = useState<number | null>(null);

  useEffect(() => {
    fetchSales();
  }, [fetchSales]);

  const viewDetails = async (id: number) => {
    try {
      const { data } = await api.get(`/sales/${id}`);
      setSelectedSale(data.data);
    } catch {
      toast.error('Error al cargar detalles');
    }
  };

  const openCancelModal = (id: number) => {
    setSaleToCancel(id);
    setCancelReason('');
    setShowCancelModal(true);
  };

  const handleCancel = async () => {
    if (!saleToCancel || !cancelReason.trim()) {
      toast.error('Ingrese el motivo de anulación');
      return;
    }
    try {
      await api.post(`/sales/${saleToCancel}/cancel`, { reason: cancelReason });
      toast.success('Venta anulada');
      fetchSales();
      setShowCancelModal(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al anular');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Historial de Ventas</h1>
      </div>

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Nº Venta</th>
              <th>Fecha</th>
              <th>Subtotal</th>
              <th>Descuento</th>
              <th>Total</th>
              <th>Pago</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {(sales || []).map((sale) => (
              <tr key={sale.id}>
                <td>{sale.saleNumber}</td>
                <td>{new Date(sale.createdAt).toLocaleString()}</td>
                <td>${Number(sale.subtotal).toFixed(2)}</td>
                <td>${Number(sale.discount).toFixed(2)}</td>
                <td>${Number(sale.total).toFixed(2)}</td>
                <td>
                  {sale.paymentMethod === 'CASH' ? '💵' : sale.paymentMethod === 'CARD' ? '💳' : '📱'}
                </td>
                <td>
                  <span className={`badge ${sale.status === 'COMPLETED' ? 'success' : 'danger'}`}>
                    {sale.status === 'COMPLETED' ? 'Completada' : 'Anulada'}
                  </span>
                </td>
                <td>
                  <button className="btn-icon" onClick={() => viewDetails(sale.id)}>
                    <FiEye />
                  </button>
                  {sale.status === 'COMPLETED' && (
                    <button className="btn-icon danger" onClick={() => openCancelModal(sale.id)}>
                      <FiXCircle />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedSale && (
        <div className="modal-overlay" onClick={() => setSelectedSale(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Detalle Venta {selectedSale.saleNumber}</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>P. Unit.</th>
                  <th>Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {selectedSale.details?.map((d) => (
                  <tr key={d.id}>
                    <td>{d.product?.name}</td>
                    <td>{d.quantity}</td>
                    <td>${Number(d.unitPrice).toFixed(2)}</td>
                    <td>${Number(d.subtotal).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="modal-actions">
              <button className="btn" onClick={() => setSelectedSale(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {showCancelModal && (
        <div className="modal-overlay" onClick={() => setShowCancelModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Anular Venta</h2>
            <div className="form-group">
              <label>Motivo de anulación:</label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                required
              />
            </div>
            <div className="modal-actions">
              <button className="btn" onClick={() => setShowCancelModal(false)}>Cancelar</button>
              <button className="btn btn-danger" onClick={handleCancel}>Anular Venta</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
