import { brand } from "@/lib/brand";

// QR decorativo generado de forma determinista (no es un código real).
function FakeQR() {
  const size = 21;
  const cells: boolean[] = [];
  let seed = 7;
  for (let i = 0; i < size * size; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    cells.push(seed / 233280 > 0.5);
  }
  const finder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    const ring = (ox: number, oy: number) => {
      const dx = x - ox;
      const dy = y - oy;
      return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
    };
    if (inBox(0, 0)) return ring(0, 0);
    if (inBox(size - 7, 0)) return ring(size - 7, 0);
    if (inBox(0, size - 7)) return ring(0, size - 7);
    return null;
  };
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full" shapeRendering="crispEdges" aria-hidden>
      {cells.map((on, i) => {
        const x = i % size;
        const y = Math.floor(i / size);
        const f = finder(x, y);
        const fill = f === null ? on : f;
        return fill ? <rect key={i} x={x} y={y} width={1} height={1} fill="#0b0d0c" /> : null;
      })}
    </svg>
  );
}

export function PhoneMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-10 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative w-[290px] rounded-[44px] border border-line bg-[#060807] p-3 shadow-2xl">
        <div className="rounded-[34px] bg-card px-5 pb-6 pt-8">
          <div className="mx-auto mb-6 h-5 w-24 rounded-full bg-black" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted">Hola,</p>
              <p className="font-bold">Valentina</p>
            </div>
            <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[10px] font-semibold text-accent">
              PLAN PLUS
            </span>
          </div>

          <div className="mt-5 rounded-2xl bg-white p-4">
            <div className="aspect-square">
              <FakeQR />
            </div>
            <p className="mt-3 text-center text-xs font-semibold text-black">Muestra este QR en la entrada</p>
          </div>

          <div className="mt-4 rounded-2xl border border-line p-4">
            <div className="flex justify-between text-xs">
              <span className="text-muted">Mensualidad</span>
              <span className="font-semibold text-accent">Activa</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-line">
              <div className="h-1.5 w-2/3 rounded-full bg-accent" />
            </div>
            <p className="mt-2 text-[11px] text-muted">Vence en 12 días</p>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-2xl border border-line p-4">
            <div>
              <p className="text-xs text-muted">Próxima clase</p>
              <p className="text-sm font-bold">Spinning · 06:00</p>
            </div>
            <span className="text-accent">→</span>
          </div>
          <p className="mt-4 text-center text-[10px] text-muted">{brand.name}</p>
        </div>
      </div>
    </div>
  );
}
