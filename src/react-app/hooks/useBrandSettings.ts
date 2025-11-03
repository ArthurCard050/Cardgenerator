import { useState, useEffect } from 'react';
import { BrandSettingsResponse, CreateBrandSettings } from '@/shared/types';

export function useBrandSettings() {
  const [brandSettings, setBrandSettings] = useState<BrandSettingsResponse[]>([]);
  const [activeBrand, setActiveBrand] = useState<BrandSettingsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBrandSettings = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/brand-settings');
      if (!response.ok) {
        throw new Error('Failed to fetch brand settings');
      }
      const data = await response.json();
      setBrandSettings(data);
      
      const active = data.find((b: BrandSettingsResponse) => b.is_active);
      setActiveBrand(active || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createBrandSettings = async (data: CreateBrandSettings): Promise<BrandSettingsResponse> => {
    const response = await fetch('/api/brand-settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create brand settings');
    }

    const newBrand = await response.json();
    setBrandSettings(prev => [newBrand, ...prev]);
    
    if (newBrand.is_active) {
      setActiveBrand(newBrand);
    }
    
    return newBrand;
  };

  const updateBrandSettings = async (id: number, data: Partial<CreateBrandSettings>): Promise<BrandSettingsResponse> => {
    const response = await fetch(`/api/brand-settings/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update brand settings');
    }

    const updated = await response.json();
    setBrandSettings(prev =>
      prev.map(brand => brand.id === id ? updated : brand)
    );
    
    if (updated.is_active) {
      setActiveBrand(updated);
    }
    
    return updated;
  };

  const setActiveBrandSettings = async (id: number): Promise<void> => {
    const response = await fetch(`/api/brand-settings/${id}/activate`, {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error('Failed to activate brand settings');
    }

    await fetchBrandSettings();
  };

  const deleteBrandSettings = async (id: number): Promise<void> => {
    const response = await fetch(`/api/brand-settings/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete brand settings');
    }

    setBrandSettings(prev => prev.filter(brand => brand.id !== id));
    
    if (activeBrand?.id === id) {
      setActiveBrand(null);
    }
  };

  useEffect(() => {
    fetchBrandSettings();
  }, []);

  return {
    brandSettings,
    activeBrand,
    loading,
    error,
    createBrandSettings,
    updateBrandSettings,
    setActiveBrandSettings,
    deleteBrandSettings,
    refetch: fetchBrandSettings,
  };
}
