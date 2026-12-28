// src/utils/Periodo.jsx
// Filtro de período compartido (Equipos, Ventas). Fechas como texto "YYYY-MM-DD".

export const pad = (n) => String(n).padStart(2, "0");
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const ultimoDiaMes = (y, m) => new Date(y, m + 1, 0).getDate(); // m: 0-11
export const mesActualStr = () => { const h = new Date(); return `${h.getFullYear()}-${pad(h.getMonth() + 1)}`; };
export const nombreMes = (y, m) =>
  new Date(y, m, 1).toLocaleString("es-AR", { month: "long", year: "numeric" });
export const fmtCorta = (s) => (s ? s.split("-").reverse().join("/") : "…");

// Estado inicial del filtro
export const periodoInicial = () => ({ modo: "todos", mes: mesActualStr(), desde: "", hasta: "" });

// Devuelve { desde, hasta, etiqueta } o null si no hay filtro
export const calcularRango = (periodo) => {
  const hoy = new Date();
  const y = hoy.getFullYear(), m = hoy.getMonth();
  switch (periodo.modo) {
    case "este_mes":
      return { desde: `${y}-${pad(m + 1)}-01`, hasta: ymd(hoy), etiqueta: nombreMes(y, m) };
    case "mes_ant": {
      const d = new Date(y, m - 1, 1);
      const ya = d.getFullYear(), ma = d.getMonth();
      return { desde: `${ya}-${pad(ma + 1)}-01`, hasta: `${ya}-${pad(ma + 1)}-${ultimoDiaMes(ya, ma)}`, etiqueta: nombreMes(ya, ma) };
    }
    case "ult_3": {
      const d = new Date(y, m - 2, 1);
      return { desde: ymd(d), hasta: ymd(hoy), etiqueta: "Últimos 3 meses" };
    }
    case "este_anio":
      return { desde: `${y}-01-01`, hasta: ymd(hoy), etiqueta: `Año ${y}` };
    case "mes": {
      if (!periodo.mes) return null;
      const [ys, ms] = periodo.mes.split("-").map(Number);
      return { desde: `${periodo.mes}-01`, hasta: `${periodo.mes}-${ultimoDiaMes(ys, ms - 1)}`, etiqueta: nombreMes(ys, ms - 1) };
    }
    case "rango": {
      if (!periodo.desde && !periodo.hasta) return null;
      let { desde, hasta } = periodo;
      if (desde && hasta && desde > hasta) [desde, hasta] = [hasta, desde];
      return { desde: desde || null, hasta: hasta || null, etiqueta: `${fmtCorta(desde)} → ${fmtCorta(hasta)}` };
    }
    default:
      return null;
  }
};

// ¿La fecha "YYYY-MM-DD" cae dentro del rango? Sin rango, todo entra; sin fecha, queda fuera.
export const enRango = (key, rango) => {
  if (!rango) return true;
  if (!key) return false;
  if (rango.desde && key < rango.desde) return false;
  if (rango.hasta && key > rango.hasta) return false;
  return true;
};
