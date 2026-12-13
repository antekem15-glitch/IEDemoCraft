import ProjectsFilterClient from '@/components/ProjectsFilterClient';
import PhotoSlot from '@/components/PhotoSlot';

export const metadata = {
  title: 'Leinster Installation Case Studies [DEMO]',
  description:
    'Filterable before-and-after heat pump and Solar PV retrofit case studies across Dublin, Wicklow, Kildare, and Meath using verified PhotoSlot placeholders [DEMO].',
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b-2 border-[#1E293B] pb-8">
        <p className="text-xs font-extrabold tracking-wide text-[#047857] uppercase">
          Before &amp; After Retrofit Proof · Leinster [DEMO]
        </p>
        <h1 className="mt-2 text-3xl font-black text-[#1E293B] sm:text-4xl">
          Heat Pump &amp; Solar PV Installations by County
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#334155]">
          Filter sample Leinster handovers by county and scope. Every project pairs side-by-side Before and After PhotoSlots ready to be swapped for real site photography with zero stock imagery.
        </p>
      </div>

      <div className="mt-8">
        <ProjectsFilterClient />
      </div>

      {/* Depot & Fleet Proof Slots */}
      <section className="mt-14 border-t-2 border-[#1E293B] pt-10">
        <h2 className="text-2xl font-extrabold text-[#1E293B]">
          Dublin 12 Warehouse &amp; Service Van Fleet Slots [DEMO]
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#334155]">
          Real local infrastructure reassures homeowners that spare parts and breakdown support sit minutes away, not in an overseas call centre.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <PhotoSlot
            tag="WAREHOUSE"
            aspect="16:10"
            label="[WAREHOUSE PHOTO: Unit 14 Naas Road Business Park heat pump & cylinder stock, Dublin 12]"
            alt="Warehouse photo placeholder showing Dublin 12 heat pump and spares stock"
          />
          <PhotoSlot
            tag="FLEET"
            aspect="16:10"
            label="[FLEET PHOTO: Branded Leinster heating and breakdown service vans at Dublin 12 depot]"
            alt="Fleet photo placeholder showing branded Leinster engineering service vans"
          />
        </div>
      </section>
    </div>
  );
}
