'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Input from '@/components/materials/form/Input';
import Button from '@/components/materials/form/Button';
import FileUploader from '@/components/materials/uploader/FileUploader';
import ConfirmDialog from '@/components/materials/modal/ConfirmDialog';

interface TechnologyItem {
  name: string;
  url: string;
}

interface TechnologyFormProps {
  technology?: {
    id: string;
    name: string;
    order: number;
    items: TechnologyItem[];
  };
}

const emptyItem: TechnologyItem = { name: '', url: '' };

export default function TechnologyForm({ technology }: TechnologyFormProps) {
  const router = useRouter();
  const isEditing = Boolean(technology);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    name: technology?.name ?? '',
    order: technology?.order ?? 0,
  });

  const [items, setItems] = useState<TechnologyItem[]>(
    technology?.items.length ? technology.items : [{ ...emptyItem }]
  );

  const updateItem = (index: number, field: keyof TechnologyItem, value: string) => {
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const addItem = () => setItems((prev) => [...prev, { ...emptyItem }]);
  const removeItem = (index: number) => setItems((prev) => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      const response = await fetch(isEditing ? `/api/technology/${technology!.id}` : '/api/technology', {
        method: isEditing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          order: Number(formData.order) || 0,
          items: items.filter((item) => item.name.trim() || item.url.trim()),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.details?.fieldErrors) {
          const fieldErrors: Record<string, string> = {};
          Object.entries(data.details.fieldErrors).forEach(([key, value]) => {
            fieldErrors[key] = (value as string[])[0];
          });
          setErrors(fieldErrors);
        } else {
          setErrors({ submit: data.error || 'Failed to save technology' });
          toast.error(data.error || 'Failed to save technology');
        }
        return;
      }

      toast.success(isEditing ? 'Technology updated successfully!' : 'Technology created successfully!');
      router.push('/admin/technology');
      router.refresh();
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
      toast.error('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!technology) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/technology/${technology.id}`, { method: 'DELETE' });

      if (!response.ok) {
        const data = await response.json();
        setErrors({ submit: data.error || 'Failed to delete technology' });
        toast.error(data.error || 'Failed to delete technology');
        setShowDeleteConfirm(false);
        return;
      }

      toast.success('Technology deleted successfully!');
      router.push('/admin/technology');
      router.refresh();
    } catch {
      setErrors({ submit: 'Network error. Please try again.' });
      toast.error('Network error. Please try again.');
      setShowDeleteConfirm(false);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold">{isEditing ? 'Edit Technology' : 'Add Technology'}</h1>
        <Button variant="secondary" size="small" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="rounded-[40px] bg-gray-800 border-2 border-gray-700 p-8 space-y-6">
        {errors.submit && (
          <div className="p-4 rounded-lg bg-red-500/20 border border-red-500 text-red-500">
            {errors.submit}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <Input
              label="Name"
              name="name"
              value={formData.name}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, name: e.target.value }));
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              placeholder="e.g. Frontend Technology"
              required
              error={errors.name}
            />
          </div>
          <Input
            label="Order"
            name="order"
            type="number"
            value={formData.order}
            onChange={(e) => setFormData((prev) => ({ ...prev, order: Number(e.target.value) }))}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-400">Items</span>
            <Button type="button" variant="secondary" size="small" onClick={addItem}>
              ➕ Add Item
            </Button>
          </div>

          {items.map((item, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-3 md:items-end flex-wrap">
              <Input
                label={index === 0 ? 'Name' : undefined}
                value={item.name}
                onChange={(e) => updateItem(index, 'name', e.target.value)}
                placeholder="e.g. React"
              />
              <Input
                label={index === 0 ? 'Icon URL' : undefined}
                value={item.url}
                onChange={(e) => updateItem(index, 'url', e.target.value)}
                placeholder="/images/react.svg"
              />
              <FileUploader
                folder="technology"
                onUploadSuccess={(url) => updateItem(index, 'url', url)}
              />
              <div className="flex gap-1 shrink-0">
                <Button
                  type="button"
                  variant="secondary"
                  size="small"
                  onClick={() => moveItem(index, -1)}
                  disabled={index === 0}
                  aria-label="Move item up"
                >
                  ↑
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="small"
                  onClick={() => moveItem(index, 1)}
                  disabled={index === items.length - 1}
                  aria-label="Move item down"
                >
                  ↓
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  size="small"
                  onClick={() => removeItem(index)}
                  aria-label="Remove item"
                >
                  ✕
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <Button type="submit" variant="primary" size="large" isLoading={isLoading} className="flex-1">
            💾 {isEditing ? 'Save Changes' : 'Save Technology'}
          </Button>
          {isEditing && (
            <Button
              type="button"
              variant="danger"
              size="large"
              onClick={() => setShowDeleteConfirm(true)}
              disabled={isLoading}
            >
              🗑️ Delete
            </Button>
          )}
        </div>
      </form>

      {technology && (
        <ConfirmDialog
          isOpen={showDeleteConfirm}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
          title="Delete Technology?"
          message={`Are you sure you want to delete "${technology.name}" and all its items? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          isLoading={isDeleting}
        />
      )}
    </div>
  );
}
