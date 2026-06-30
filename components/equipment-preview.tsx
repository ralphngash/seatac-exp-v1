import Link from "next/link";

const equipment = [
  {
    name: "Straight Trucks",
    specs: '286" × 98" × 97"',
    cbm: "CBM: 9",
    img: "/images/m2_drawing.jpg",
  },
  {
    name: "28' Pup Trailer",
    specs: '327" × 96" × 102"',
    cbm: "CBM: 12",
    img: "/images/28_closed_van.png",
  },
  {
    name: "48' Van Trailer",
    specs: '566" × 96" × 102"',
    cbm: "CBM: 24",
    img: "/images/48_closed_van.png",
  },
  {
    name: "53' Van Trailer",
    specs: '626" × 96" × 102"',
    cbm: "CBM: 26",
    img: "/images/53_closed_van.png",
  },
  {
    name: "53' Curtain Van",
    specs: '626" × 96" × 102"',
    cbm: "CBM: 26",
    img: "/images/curtainside.jpg",
  },
  {
    name: "48' Stepdeck",
    specs: "Oversize loads",
    cbm: "Special equipment",
    img: "/images/step_deck.jpg",
  },
];

export function EquipmentPreview() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="text-accent font-display font-bold text-sm tracking-widest uppercase">
              Our Fleet
            </span>
            <span className="w-8 h-0.5 bg-accent" />
          </div>
          <h2 className="font-display font-bold text-primary text-4xl sm:text-5xl lg:text-6xl tracking-wide">
            EQUIPMENT
          </h2>
          <p className="text-muted-foreground font-sans text-lg mt-4 max-w-xl mx-auto">
            Air-ride equipped tractors and trailers built for every job, large or small.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {equipment.map((eq, i) => (
            <div
              key={i}
              className="bg-background border border-border overflow-hidden group hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img
                  src={eq.img}
                  alt={eq.name}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-3">
                <h3 className="font-display font-bold text-primary text-sm tracking-wide">
                  {eq.name}
                </h3>
                <p className="text-muted-foreground font-sans text-xs mt-0.5">{eq.specs}</p>
                <p className="text-accent font-sans text-xs font-semibold mt-0.5">{eq.cbm}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Also mention warehouse */}
        <div className="mt-8 bg-background border border-border p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-primary text-xl tracking-wide mb-1">
              WAREHOUSE & STORAGE
            </h3>
            <p className="text-muted-foreground font-sans text-sm">
              15,000 sq ft heated warehouse. TSA secure, 24/7 video surveillance. Short or long-term freight storage.
            </p>
          </div>
          <Link
            href="/equipment"
            className="flex-shrink-0 bg-primary hover:bg-secondary text-white font-display font-bold text-sm tracking-wider px-5 py-2.5 transition-colors whitespace-nowrap"
          >
            VIEW FULL FLEET
          </Link>
        </div>
      </div>
    </section>
  );
}


