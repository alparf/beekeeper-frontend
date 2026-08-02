export function useApi() {
  const getBaseUrl = () => {
    return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002';
  };
  return { getBaseUrl };
}