const DATE = { month: "short", day: "numeric", year: "numeric" };
const DATE_TIME = { ...DATE, hour: "numeric", minute: "2-digit" };

export const formatDate = (iso) => new Date(iso).toLocaleDateString("en-US", DATE);
export const formatDateTime = (iso) => new Date(iso).toLocaleString("en-US", DATE_TIME);
