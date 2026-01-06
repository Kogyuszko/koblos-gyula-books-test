export const getBaseUrl = () => {
  const protocol = import.meta.env.VITE_PROTOCOL || "http";
  const hostname = import.meta.env.VITE_HOSTNAME || "localhost";
  const port = import.meta.env.VITE_PORT || "5173";
  return `${protocol}://${hostname}:${port}`;
};
