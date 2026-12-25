const rows = [
  { size: 'XS', chest: '86–91', waist: '71–76', hips: '86–91' },
  { size: 'S', chest: '91–97', waist: '76–81', hips: '91–97' },
  { size: 'M', chest: '97–102', waist: '81–86', hips: '97–102' },
  { size: 'L', chest: '102–107', waist: '86–91', hips: '102–107' },
  { size: 'XL', chest: '107–112', waist: '91–97', hips: '107–112' },
  { size: 'XXL', chest: '112–119', waist: '97–104', hips: '112–119' },
]

export function SizeGuidePage() {
  return (
    <div className="container-je py-10 md:py-16">
      <p className="text-[11px] uppercase tracking-[0.2em] text-mute">Help</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
        Size guide
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mute md:text-base">
        Measurements are in centimetres and are a guide for Just Eight unisex
        cuts. If you are between sizes, choose the larger size for a relaxed fit.
      </p>

      <div className="mt-10 overflow-x-auto border border-line">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="bg-mist text-[11px] uppercase tracking-[0.14em] text-mute">
            <tr>
              <th className="px-4 py-3 font-medium">Size</th>
              <th className="px-4 py-3 font-medium">Chest</th>
              <th className="px-4 py-3 font-medium">Waist</th>
              <th className="px-4 py-3 font-medium">Hips</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.size} className="border-t border-line">
                <td className="px-4 py-3 font-medium">{row.size}</td>
                <td className="px-4 py-3 text-mute">{row.chest}</td>
                <td className="px-4 py-3 text-mute">{row.waist}</td>
                <td className="px-4 py-3 text-mute">{row.hips}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.14em]">Chest</h2>
          <p className="mt-2 text-sm text-mute">
            Measure around the fullest part of the chest, under the arms.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.14em]">Waist</h2>
          <p className="mt-2 text-sm text-mute">
            Measure around the natural waist, keeping the tape level.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.14em]">Hips</h2>
          <p className="mt-2 text-sm text-mute">
            Measure around the fullest part of the hips.
          </p>
        </div>
      </div>
    </div>
  )
}
