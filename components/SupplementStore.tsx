
import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Plus, 
  Search, 
  Filter, 
  ShoppingCart, 
  Trash2, 
  QrCode, 
  X,
  CreditCard,
  Package,
  CheckCircle2
} from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';

interface SupplementStoreProps {
  isOffline: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

const SupplementStore: React.FC<SupplementStoreProps> = ({ isOffline }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);

  // Filter Logic
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const renderProductImage = (type: string) => {
     // Placeholder logic for visual variety
     const colors: Record<string, string> = {
       'protein': 'bg-blue-100 text-blue-600',
       'bcaa': 'bg-rose-100 text-rose-600',
       'shaker': 'bg-slate-100 text-slate-600',
       'bars': 'bg-amber-100 text-amber-600',
       'straps': 'bg-indigo-100 text-indigo-600',
       'preworkout': 'bg-red-100 text-red-600',
     };
     const colorClass = colors[type] || 'bg-slate-100 text-slate-600';
     
     return (
       <div className={`w-full h-48 rounded-t-xl flex items-center justify-center ${colorClass}`}>
         <Package size={48} />
       </div>
     );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Store & Inventory</h2>
          <p className="text-slate-500 text-sm">Manage supplements, gear, and POS.</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => setShowAddProduct(true)}
             className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm flex items-center gap-2"
           >
             <Plus size={16} /> Add Product
           </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-full overflow-hidden">
        
        {/* Product Grid Area */}
        <div className="flex-1 flex flex-col min-h-0">
           {/* Filters */}
           <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex items-center gap-2 flex-1 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                 <Search className="text-slate-400" size={18} />
                 <input 
                   type="text" 
                   placeholder="Search products..." 
                   className="bg-transparent outline-none text-sm w-full"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                 />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                 {['All', 'Supplement', 'Gear', 'Snack'].map(cat => (
                   <button
                     key={cat}
                     onClick={() => setFilterCategory(cat)}
                     className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                       filterCategory === cat 
                         ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' 
                         : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                     }`}
                   >
                     {cat}
                   </button>
                 ))}
              </div>
           </div>

           {/* Grid */}
           <div className="flex-1 overflow-y-auto pr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                 {filteredProducts.map(product => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all flex flex-col">
                       {renderProductImage(product.imageUrl || 'default')}
                       <div className="p-4 flex flex-col flex-1">
                          <div className="flex justify-between items-start mb-2">
                             <h3 className="font-bold text-slate-900 line-clamp-1">{product.name}</h3>
                             <span className="bg-slate-100 text-slate-600 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                               {product.category}
                             </span>
                          </div>
                          <p className="text-xs text-slate-500 mb-4 line-clamp-2 flex-1">{product.description}</p>
                          
                          <div className="flex items-center justify-between mt-auto">
                             <div>
                                <p className="text-lg font-bold text-indigo-600">₹{product.price}</p>
                                <p className="text-[10px] text-slate-400">{product.stock} in stock</p>
                             </div>
                             <button 
                               onClick={() => addToCart(product)}
                               className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
                             >
                               <Plus size={20} />
                             </button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Cart Sidebar */}
        <div className="w-full lg:w-96 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full">
           <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                 <ShoppingCart size={20} /> Current Order
              </h3>
              <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
           </div>

           <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-3">
                    <ShoppingBag size={48} className="opacity-20" />
                    <p className="text-sm">Cart is empty</p>
                 </div>
              ) : (
                 cart.map(item => (
                    <div key={item.id} className="flex gap-3 items-center">
                       <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500 shrink-0">
                          <Package size={20} />
                       </div>
                       <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                          <p className="text-xs text-slate-500">₹{item.price} x {item.quantity}</p>
                       </div>
                       <div className="flex items-center gap-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200">-</button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded bg-slate-100 text-slate-600 flex items-center justify-center hover:bg-slate-200">+</button>
                       </div>
                       <button onClick={() => removeFromCart(item.id)} className="text-rose-400 hover:text-rose-600">
                          <Trash2 size={16} />
                       </button>
                    </div>
                 ))
              )}
           </div>

           <div className="p-5 border-t border-slate-200 bg-slate-50 rounded-b-xl">
              <div className="flex justify-between items-center mb-4">
                 <span className="text-slate-600 text-sm">Total Amount</span>
                 <span className="text-xl font-bold text-slate-900">₹{cartTotal}</span>
              </div>
              <button 
                onClick={() => setShowCheckout(true)}
                disabled={cart.length === 0}
                className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
              >
                 <CreditCard size={18} /> Checkout
              </button>
           </div>
        </div>
      </div>

      {/* Checkout Modal with QR Code */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-in fade-in zoom-in duration-200 overflow-hidden">
              <div className="p-6 text-center">
                 <h3 className="text-xl font-bold text-slate-900 mb-2">Scan to Pay</h3>
                 <p className="text-slate-500 text-sm mb-6">Ask member to scan this QR code to complete the payment.</p>
                 
                 <div className="bg-white border-2 border-indigo-100 rounded-xl p-4 inline-block shadow-inner mb-4">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=gymix@upi&pn=Gymix&am=${cartTotal}&cu=INR`}
                      alt="Payment QR" 
                      className="w-48 h-48 mix-blend-multiply"
                    />
                 </div>
                 
                 <div className="bg-indigo-50 rounded-lg p-3 mb-6">
                    <p className="text-indigo-900 font-bold text-lg">₹{cartTotal}.00</p>
                    <p className="text-indigo-600 text-xs uppercase tracking-wide">Total Payable</p>
                 </div>

                 <div className="flex flex-col gap-3">
                    <button 
                      onClick={() => {
                        alert("Payment confirmed!");
                        setCart([]);
                        setShowCheckout(false);
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                    >
                       <CheckCircle2 size={20} /> Confirm Payment
                    </button>
                    <button 
                      onClick={() => setShowCheckout(false)}
                      className="w-full bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 py-3 rounded-xl font-medium"
                    >
                       Cancel
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Add Product Modal (Simulated) */}
      {showAddProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
           <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
              <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-lg">Add New Product</h3>
                 <button onClick={() => setShowAddProduct(false)}><X size={20} className="text-slate-400 hover:text-slate-600"/></button>
              </div>
              <div className="space-y-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Product Name</label>
                    <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="e.g. Whey Protein" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Price (₹)</label>
                       <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0.00" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Stock</label>
                       <input type="number" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0" />
                    </div>
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                    <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                       <option>Supplement</option>
                       <option>Gear</option>
                       <option>Snack</option>
                       <option>Apparel</option>
                    </select>
                 </div>
                 <button 
                   onClick={() => {
                      alert("Product added successfully!");
                      setShowAddProduct(false);
                   }}
                   className="w-full bg-indigo-600 text-white font-bold py-2.5 rounded-lg hover:bg-indigo-700 mt-2"
                 >
                    Save Product
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default SupplementStore;
