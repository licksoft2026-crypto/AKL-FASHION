import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Send, MessageCircle } from 'lucide-react';
import { CartItem, DeliveryInfo } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: number, option: string, delta: number) => void;
  onRemoveItem: (productId: number, option: string) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo>({
    name: '',
    phone: '',
    address: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<DeliveryInfo>>({});

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const validateForm = (): boolean => {
    const errors: Partial<DeliveryInfo> = {};
    if (!deliveryInfo.name.trim()) errors.name = 'Nom requis';
    if (!deliveryInfo.phone.trim()) errors.phone = 'Téléphone requis';
    if (!deliveryInfo.address.trim()) errors.address = 'Adresse requise';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const generateWhatsAppMessage = (): string => {
    const baseUrl = window.location.origin;
    const itemsText = cart
      .map(
        (item) =>
          `- ${item.quantity}x ${item.product.name} (${item.product.optionLabel}: ${item.selectedOption}) - ${item.product.price * item.quantity}€\n  Image : ${baseUrl}${item.product.image}`
      )
      .join('\n\n');

    const message = `Bonjour, je souhaite passer une commande sur votre boutique.

Voici mes informations :
- Nom : ${deliveryInfo.name}
- Téléphone : ${deliveryInfo.phone}
- Adresse : ${deliveryInfo.address}

Détails de la commande :
${itemsText}

Total de la commande : ${total}€`;

    return message;
  };

  const handleSendWhatsApp = () => {
    if (!validateForm()) return;
    const message = generateWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/33773808266?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCheckoutClick = () => {
    if (cart.length === 0) return;
    setShowForm(true);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full sm:w-[440px] bg-white shadow-2xl z-50 flex flex-col transform transition-transform duration-500 ease-out">
        {/* Header */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-stone-100">
          <div>
            <h2 className="text-xl font-bold text-stone-900 font-serif">
              Mon Panier
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">
              {cart.length} article{cart.length > 1 ? 's' : ''} dans votre panier
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-full transition-colors"
            title="Fermer le panier"
          >
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>

        {/* Cart Content */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6">
            <div className="w-24 h-24 bg-stone-50 rounded-full flex items-center justify-center mb-4">
              <svg className="w-10 h-10 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-stone-500 font-medium mb-1">Votre panier est vide</p>
            <p className="text-stone-400 text-sm text-center">Parcourez notre collection et ajoutez des articles qui vous plaisent.</p>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedOption}`}
                  className="flex gap-4 p-3 bg-stone-50 rounded-xl"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-stone-900 truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {item.product.optionLabel}: {item.selectedOption}
                    </p>
                    <p className="text-sm font-bold text-stone-900 mt-1">
                      {item.product.price * item.quantity}€
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedOption, -1)}
                        className="w-7 h-7 flex items-center justify-center bg-white border border-stone-200 rounded-full hover:bg-stone-100 transition-colors"
                        title="Diminuer la quantité"
                      >
                        <Minus className="w-3 h-3 text-stone-600" />
                      </button>
                      <span className="text-sm font-semibold text-stone-900 w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.selectedOption, 1)}
                        className="w-7 h-7 flex items-center justify-center bg-white border border-stone-200 rounded-full hover:bg-stone-100 transition-colors"
                        title="Augmenter la quantité"
                      >
                        <Plus className="w-3 h-3 text-stone-600" />
                      </button>
                      <button
                        onClick={() => onRemoveItem(item.product.id, item.selectedOption)}
                        className="ml-auto p-1.5 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        title="Supprimer l'article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer / Checkout */}
            <div className="border-t border-stone-100 p-4 sm:p-6 bg-white">
              {/* Delivery Form */}
              {showForm && (
                <div className="mb-4 p-4 bg-stone-50 rounded-xl space-y-3">
                  <h3 className="text-sm font-bold text-stone-900 mb-2">Informations de livraison</h3>
                  <div>
                    <input
                      type="text"
                      placeholder="Nom complet *"
                      value={deliveryInfo.name}
                      onChange={(e) => setDeliveryInfo({ ...deliveryInfo, name: e.target.value })}
                      className={`w-full px-3 py-2.5 text-sm bg-white border ${
                        formErrors.name ? 'border-red-400' : 'border-stone-200'
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 placeholder:text-stone-400`}
                    />
                    {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Numéro de téléphone *"
                      value={deliveryInfo.phone}
                      onChange={(e) => setDeliveryInfo({ ...deliveryInfo, phone: e.target.value })}
                      className={`w-full px-3 py-2.5 text-sm bg-white border ${
                        formErrors.phone ? 'border-red-400' : 'border-stone-200'
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 placeholder:text-stone-400`}
                    />
                    {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
                  </div>
                  <div>
                    <textarea
                      placeholder="Adresse de livraison *"
                      value={deliveryInfo.address}
                      onChange={(e) => setDeliveryInfo({ ...deliveryInfo, address: e.target.value })}
                      rows={2}
                      className={`w-full px-3 py-2.5 text-sm bg-white border ${
                        formErrors.address ? 'border-red-400' : 'border-stone-200'
                      } rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 resize-none placeholder:text-stone-400`}
                    />
                    {formErrors.address && <p className="text-red-500 text-xs mt-1">{formErrors.address}</p>}
                  </div>
                  <button
                    onClick={handleSendWhatsApp}
                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-green-600/25"
                  >
                    <Send className="w-4 h-4" />
                    Envoyer ma commande via WhatsApp
                  </button>
                </div>
              )}

              {/* Total & Checkout Button */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-stone-500">Sous-total</span>
                <span className="text-2xl font-bold text-stone-900">{total}€</span>
              </div>

              {!showForm && (
                <button
                  onClick={handleCheckoutClick}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-green-600/25"
                >
                  <MessageCircle className="w-4 h-4" />
                  Valider la commande via WhatsApp
                </button>
              )}

              {showForm && (
                <button
                  onClick={() => setShowForm(false)}
                  className="w-full mt-2 text-stone-500 hover:text-stone-700 py-2 text-xs font-medium transition-colors"
                >
                  ← Retour au résumé
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};
