import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, ShieldCheck, Trash2, X } from 'lucide-react';
import Spinner from '@/components/Spinner';
import EmptyState from '@/components/EmptyState';
import { SmartImage } from '@/components/SmartImage';
import { formatPrice } from '@/utils/format';
import { toast } from '@/utils/toast';
import {
  addProduct,
  CATEGORIES,
  deleteProduct,
  getProducts,
  updateProduct,
  type Category,
  type Product,
  type ProductInput,
} from '@/services/api';

const emptyForm: ProductInput = {
  name: '',
  description: '',
  price: 0,
  image: '',
  category: 'Whole Spices',
  stock: 0,
  origin: '',
};

export default function Admin() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ProductInput>(emptyForm);

  const refresh = () => {
    getProducts().then((all) => {
      setProducts(all);
      setLoading(false);
    });
  };

  useEffect(refresh, []);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      image: p.image,
      category: p.category,
      stock: p.stock,
      origin: p.origin,
    });
    setModalOpen(true);
  };

  const handleDelete = async (p: Product) => {
    if (!window.confirm(`Delete "${p.name}" from the catalog?`)) return;
    await deleteProduct(p.id);
    toast(`"${p.name}" deleted`, 'info');
    refresh();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.price <= 0) {
      toast('Please provide a name and a price above zero', 'error');
      return;
    }
    setSaving(true);
    try {
      const payload: ProductInput = {
        ...form,
        name: form.name.trim(),
        image:
          form.image.trim() ||
          'https://images.pexels.com/photos/8250271/pexels-photo-8250271.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
      };
      if (editing) {
        await updateProduct(editing.id, payload);
        toast(`"${payload.name}" updated`);
      } else {
        await addProduct(payload);
        toast(`"${payload.name}" added to catalog`);
      }
      setModalOpen(false);
      refresh();
    } catch {
      toast('Could not save the product', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner fullPage />;

  return (
    <div className="mx-auto max-w-7xl animate-fade-in px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cocoa-800 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-turmeric-400">
            <ShieldCheck className="h-3.5 w-3.5" /> Admin
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
            Product Management
          </h1>
          <p className="mt-1.5 text-sm text-cocoa-500">
            {products.length} products in the catalog
          </p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            icon={Plus}
            title="No products yet"
            subtitle="Add your first spice to get the catalog started."
            action={
              <button onClick={openAdd} className="btn-primary">
                Add Product
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-cocoa-100/60">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-cocoa-100 bg-cream-dark/50 text-xs font-extrabold uppercase tracking-wide text-cocoa-500">
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price / 100g</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-cocoa-100/70 transition-colors last:border-0 hover:bg-cream/60"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <SmartImage
                          src={p.image}
                          alt={`${p.name} product photo`}
                          className="h-12 w-12 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-bold text-cocoa-900">{p.name}</p>
                          <p className="text-xs text-cocoa-400">{p.origin}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-turmeric-100 px-2.5 py-1 text-xs font-bold text-cocoa-800">
                        {p.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-cocoa-900">
                      {formatPrice(p.price)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-bold ${p.stock === 0 ? 'text-spice-500' : p.stock < 30 ? 'text-saffron-600' : 'text-cocoa-600'}`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEdit(p)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-500 transition-colors hover:bg-turmeric-100 hover:text-saffron-600"
                          aria-label={`Edit ${p.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-500 transition-colors hover:bg-spice-50 hover:text-spice-500"
                          aria-label={`Delete ${p.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-cocoa-900/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg animate-scale-in overflow-y-auto rounded-3xl bg-white p-6 shadow-lift sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-cocoa-900">
                {editing ? 'Edit product' : 'Add product'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-cocoa-400 transition-colors hover:bg-cocoa-50"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="field-label">Name</label>
                <input
                  className="input-field"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Smoked Paprika"
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">Price per 100g ($)</label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.1"
                    className="input-field"
                    value={form.price || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, price: Number(e.target.value) }))
                    }
                    required
                  />
                </div>
                <div>
                  <label className="field-label">Stock</label>
                  <input
                    type="number"
                    min="0"
                    className="input-field"
                    value={form.stock || ''}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, stock: Number(e.target.value) }))
                    }
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="field-label">Category</label>
                  <select
                    className="input-field"
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        category: e.target.value as Category,
                      }))
                    }
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label">Origin</label>
                  <input
                    className="input-field"
                    value={form.origin}
                    onChange={(e) => setForm((f) => ({ ...f, origin: e.target.value }))}
                    placeholder="Kerala, India"
                  />
                </div>
              </div>
              <div>
                <label className="field-label">Image URL</label>
                <input
                  className="input-field"
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  placeholder="Leave empty to use a default spice photo"
                />
              </div>
              <div>
                <label className="field-label">Description</label>
                <textarea
                  className="input-field min-h-24 resize-y"
                  value={form.description}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  placeholder="What makes this spice special?"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="btn-primary flex-1">
                  {saving ? 'Saving...' : editing ? 'Save changes' : 'Add product'}
                </button>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
