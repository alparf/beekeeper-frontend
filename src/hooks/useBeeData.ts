import { useState, useEffect } from 'react';
import { useApi } from './useApi';
import { Apiary, Hive, Colony, Inspection, Harvest, Treatment, Sale } from '@/types';

export function useBeeData() {
  const [apiaries, setApiaries] = useState<Apiary[]>([]);
  const [hives, setHives] = useState<Hive[]>([]);
  const [colonies, setColonies] = useState<Colony[]>([]);
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [harvests, setHarvests] = useState<Harvest[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { getBaseUrl } = useApi();

  const fetchAll = async () => {
    try {
      setLoading(true);
      const baseUrl = getBaseUrl();
      const [aRes, hRes, cRes, iRes, harRes, tRes, sRes] = await Promise.all([
        fetch(`${baseUrl}/apiaries`),
        fetch(`${baseUrl}/hives`),
        fetch(`${baseUrl}/colonies`),
        fetch(`${baseUrl}/inspections`),
        fetch(`${baseUrl}/harvests`),
        fetch(`${baseUrl}/treatments`),
        fetch(`${baseUrl}/sales`),
      ]);
      const [
        apiariesData,
        hivesData,
        coloniesData,
        inspectionsData,
        harvestsData,
        treatmentsData,
        salesData,
      ] = await Promise.all([
        aRes.json(),
        hRes.json(),
        cRes.json(),
        iRes.json(),
        harRes.json(),
        tRes.json(),
        sRes.json(),
      ]);
      setApiaries(apiariesData);
      setHives(hivesData);
      setColonies(coloniesData);
      setInspections(inspectionsData);
      setHarvests(harvestsData);
      setTreatments(treatmentsData);
      setSales(salesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  return {
    apiaries,
    hives,
    colonies,
    inspections,
    harvests,
    treatments,
    sales,
    loading,
    error,
    refetch: fetchAll,
  };
}