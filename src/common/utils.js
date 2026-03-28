/*export function convertODataDateToISO(odataDate: string): string {
  const match = /\/Date\((\d+)\)\//.exec(odataDate);
  if (match) {
    const timestamp = parseInt(match[1], 10);
    return new Date(timestamp).toISOString();
  }
  return odataDate;
}

export function formatSAPDuration(duration) {
  const match = duration.match(/PT(\d+)H(\d+)M(\d+)S/);
  
  if (match) {
    const hours = match[1].padStart(2, '0');
    const minutes = match[2].padStart(2, '0');
    const seconds = match[3].padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  }
  return "00:00:00"; // Valor por defecto si falla
}
*/