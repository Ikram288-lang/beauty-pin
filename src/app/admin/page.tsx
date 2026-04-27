'use client';

import { useState, useEffect, useRef } from 'react';
import { initialProducts } from '@/types/products';
import type { Product } from '@/types/products';

const BackIcon = () => (
  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EditIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const emptyForm = {
  name: '',
  sub: '',
  price: '',
  sale: '',
  cat: 'jewellery' as Product['cat'],
  badge: '' as '' | 'new' | 'sale',
  rating: 5,
  img: 'ring' as Product['img'],
  color: '#c9a96e',
  image: '',
};

const AdminPanel = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('lumière-products');
    setProducts(saved ? JSON.parse(saved) : initialProducts);
  }, []);

  useEffect(() => {
    localStorage.setItem('lumière-products', JSON.stringify(products));
  }, [products]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const existing = products.find(p => p.id === editingId);
    const newProduct: Product = {
      ...formData,
      id: editingId ?? Date.now().toString(),
      price: Number(formData.price),
      sale: formData.sale ? Number(formData.sale) : undefined,
      badge: formData.badge || undefined,
      image: formData.image || undefined,
      // eBay fields: preserve existing values when editing, otherwise use defaults
      condition: existing?.condition ?? 'New',
      listingType: existing?.listingType ?? 'buy-now',
      bids: existing?.bids,
      timeLeft: existing?.timeLeft,
      seller: existing?.seller ?? { name: 'beautyworld_co', rating: 98.5, sales: 1203 },
      shipping: existing?.shipping ?? 'Free',
      watchers: existing?.watchers ?? 0,
      sold: existing?.sold ?? 0,
      imageAspect: existing?.imageAspect ?? 'square',
    };
    setProducts(prev =>
      editingId ? prev.map(p => p.id === editingId ? newProduct : p) : [...prev, newProduct]
    );
    resetForm();
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData(emptyForm);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      sub: product.sub,
      price: product.price.toString(),
      sale: product.sale ? product.sale.toString() : '',
      cat: product.cat,
      badge: product.badge ?? '',
      rating: product.rating,
      img: product.img,
      color: product.color,
      image: product.image ?? '',
    });
    setEditingId(product.id);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDelete = (id: string) => {
    if (!confirm('Delete this product?')) return;
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const data = new FormData();
    data.append('image', file);
    data.append('productId', editingId ?? Date.now().toString());
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: data });
      const json = await res.json() as { image: string };
      setFormData(prev => ({ ...prev, image: json.image }));
    } finally {
      setUploading(false);
    }
  };

  const inputClass = 'w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 bg-white focus:outline-none focus:border-yellow-400 transition-colors';
  const labelClass = 'block text-xs font-medium text-gray-500 mb-1.5 tracking-wide';

  return (
    <div className="min-h-screen bg-pin-bg font-sans">

      {/* Header */}
      <div className="bg-gray-900 text-white px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <a
                href="/"
                className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/80 transition-colors cursor-pointer"
              >
                <BackIcon />
                Store
              </a>
              <span className="text-white/30 text-xs">/</span>
              <span className="text-xs text-white/50">Admin</span>
            </div>
            <h1 className="font-sans text-2xl font-medium tracking-[0.06em]">LUMIÈRE Admin</h1>
          </div>
          <span className="text-xs text-white/40 tracking-widest uppercase">
            {products.length} products
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid md:grid-cols-3 gap-6">

          {/* ── Form ── */}
          <div className="md:col-span-1">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-md"
            >
              <h2 className="font-sans text-lg font-medium text-gray-900 mb-5 tracking-wide">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="f-name" className={labelClass}>Name *</label>
                  <input
                    id="f-name"
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    className={inputClass}
                    required
                    placeholder="Crescent Ring"
                  />
                </div>

                <div>
                  <label htmlFor="f-sub" className={labelClass}>Subtitle</label>
                  <input
                    id="f-sub"
                    type="text"
                    value={formData.sub}
                    onChange={e => setFormData(p => ({ ...p, sub: e.target.value }))}
                    className={inputClass}
                    placeholder="18k gold vermeil"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="f-price" className={labelClass}>Price *</label>
                    <input
                      id="f-price"
                      type="number"
                      value={formData.price}
                      onChange={e => setFormData(p => ({ ...p, price: e.target.value }))}
                      className={inputClass}
                      required
                      min="0"
                      placeholder="89"
                    />
                  </div>
                  <div>
                    <label htmlFor="f-sale" className={labelClass}>Sale price</label>
                    <input
                      id="f-sale"
                      type="number"
                      value={formData.sale}
                      onChange={e => setFormData(p => ({ ...p, sale: e.target.value }))}
                      className={inputClass}
                      min="0"
                      placeholder="—"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="f-cat" className={labelClass}>Category</label>
                    <select
                      id="f-cat"
                      value={formData.cat}
                      onChange={e => setFormData(p => ({ ...p, cat: e.target.value as Product['cat'] }))}
                      className={inputClass}
                    >
                      <option value="jewellery">Jewellery</option>
                      <option value="cosmetics">Cosmetics</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="f-badge" className={labelClass}>Badge</label>
                    <select
                      id="f-badge"
                      value={formData.badge}
                      onChange={e => setFormData(p => ({ ...p, badge: e.target.value as typeof emptyForm['badge'] }))}
                      className={inputClass}
                    >
                      <option value="">None</option>
                      <option value="new">New</option>
                      <option value="sale">Sale</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="f-img" className={labelClass}>Model type</label>
                    <select
                      id="f-img"
                      value={formData.img}
                      onChange={e => setFormData(p => ({ ...p, img: e.target.value as Product['img'] }))}
                      className={inputClass}
                    >
                      {['ring', 'lip', 'pendant', 'serum', 'hoops', 'blush'].map(v => (
                        <option key={v} value={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="f-rating" className={labelClass}>Rating</label>
                    <select
                      id="f-rating"
                      value={formData.rating}
                      onChange={e => setFormData(p => ({ ...p, rating: Number(e.target.value) }))}
                      className={inputClass}
                    >
                      {[1, 2, 3, 4, 5].map(n => (
                        <option key={n} value={n}>{n} star{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="f-color" className={labelClass}>Brand colour</label>
                  <input
                    id="f-color"
                    type="color"
                    value={formData.color}
                    onChange={e => setFormData(p => ({ ...p, color: e.target.value }))}
                    className="w-full h-10 border border-gray-200 rounded-xl cursor-pointer p-1 bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="f-image" className={labelClass}>Product image (JPG)</label>
                  <input
                    id="f-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-yellow-500 file:text-white hover:file:bg-yellow-500 file:cursor-pointer file:transition-colors disabled:opacity-50"
                  />
                  {uploading && (
                    <p className="text-xs text-gray-400 mt-1">Uploading…</p>
                  )}
                  {formData.image && !uploading && (
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="mt-2 w-16 h-16 object-cover rounded-xl shadow-card"
                    />
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 text-white py-3 rounded-xl text-sm font-semibold hover:bg-yellow-500 transition-colors cursor-pointer tracking-wide"
                >
                  {editingId ? 'Update Product' : 'Add Product'}
                </button>

                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm hover:border-yellow-400 hover:text-gray-900 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* ── Products table ── */}
          <div className="md:col-span-2">
            <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-md overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="font-sans text-lg font-medium text-gray-900 tracking-wide">
                  Products
                </h2>
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs px-3.5 py-2 bg-gray-900 text-white rounded-xl hover:bg-yellow-500 transition-colors cursor-pointer font-medium tracking-wide"
                >
                  + New
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-5 text-[10px] font-semibold text-gray-400 uppercase tracking-[0.16em]">Preview</th>
                      <th className="text-left py-3 px-5 text-[10px] font-semibold text-gray-400 uppercase tracking-[0.16em]">Product</th>
                      <th className="text-left py-3 px-5 text-[10px] font-semibold text-gray-400 uppercase tracking-[0.16em]">Price</th>
                      <th className="text-left py-3 px-5 text-[10px] font-semibold text-gray-400 uppercase tracking-[0.16em]">Category</th>
                      <th className="text-left py-3 px-5 text-[10px] font-semibold text-gray-400 uppercase tracking-[0.16em]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr
                        key={product.id}
                        className={`border-b border-gray-100 transition-colors hover:bg-gray-50 ${
                          editingId === product.id ? 'bg-yellow-50' : ''
                        }`}
                      >
                        <td className="py-3 px-5">
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded-xl shadow-card"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center">
                              <div className="w-6 h-6 rounded-lg bg-stone-200" />
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-5">
                          <p className="text-sm font-medium text-gray-900 leading-snug">{product.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{product.sub}</p>
                        </td>
                        <td className="py-3 px-5">
                          {product.sale ? (
                            <div>
                              <span className="text-sm font-semibold text-gray-900 tabular-nums">${product.sale}</span>
                              <span className="text-xs text-gray-400 line-through ml-1.5 tabular-nums">${product.price}</span>
                            </div>
                          ) : (
                            <span className="text-sm font-semibold text-gray-900 tabular-nums">${product.price}</span>
                          )}
                        </td>
                        <td className="py-3 px-5">
                          <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full tracking-wide ${
                            product.cat === 'jewellery'
                              ? 'bg-stone-100 text-stone-600'
                              : 'bg-pink-50 text-pink-700'
                          }`}>
                            {product.cat}
                          </span>
                        </td>
                        <td className="py-3 px-5">
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleEdit(product)}
                              aria-label={`Edit ${product.name}`}
                              className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:border-yellow-400 hover:text-yellow-600 transition-all cursor-pointer"
                            >
                              <EditIcon />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(product.id)}
                              aria-label={`Delete ${product.name}`}
                              className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:border-red-300 hover:text-red-500 transition-all cursor-pointer"
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {products.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-sm text-gray-400">
                          No products yet. Add one using the form.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
