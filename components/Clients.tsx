/* Client logos (files in public/img/clients, 250x150 each). Two marquee rows. */
const LOGOS: [string, string][] = [
  ["7", "Hyatt"], ["9", "Tata Motors"], ["39", "Nestlé"], ["38", "KitKat"], ["28", "IIM Ahmedabad"],
  ["8", "Alembic"], ["35", "PhysicsWallah"], ["36", "TransStadia University"], ["25", "Shivanta Group"], ["4", "Ratnam Group"],
  ["41", "Spice Cottage"], ["42", "NIGHM"], ["43", "TSA The Sorted Agency"], ["5", "Lilleria Group"], ["6", "Ritz Lane"],
  ["3", "Nilamber Group"], ["29", "Sizzante"], ["32-1", "Ethnic thali restaurant"], ["all-logo", "Dutt Aashray"],
  ["30", "All About Smiles"], ["20", "Vraj Group of Dental Clinics"], ["26", "Karlo Startup"], ["11", "Shyam Enterprise"], ["18", "Thenx The Fitness Studio"],
  ["15", "Bay'90"], ["21", "Fifth Ventricle"], ["12", "Vadodara Properties"], ["14", "Bliss Avenue"], ["13", "HGE"],
];
// alternate so each row mixes big brands and local favourites
const ROW_A = LOGOS.filter((_, i) => i % 2 === 0);
const ROW_B = LOGOS.filter((_, i) => i % 2 === 1);

function Row({ list, reverse }: { list: [string, string][]; reverse?: boolean }) {
  // duplicated so the -50% marquee loops seamlessly
  const items = [...list, ...list];
  return (
    <div className={`marquee ${reverse ? "marquee-rev" : ""}`}>
      {items.map(([file, name], i) => (
        <div key={i} className="client" aria-hidden={i >= list.length}>
          <img src={`/img/clients/${file}.webp`} alt={i < list.length ? name : ""} width={250} height={150} />
        </div>
      ))}
    </div>
  );
}

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-h">
      <div className="clients-head" data-reveal="">
        <div>
          <div className="pill pill-yellow">Passenger list</div>
          <h2 id="clients-h" className="h2">Passengers we’ve <span className="yel">carried.</span></h2>
        </div>
        <p>500+ brands have taken the ride. A few of them, waving from the back seat.</p>
      </div>
      <div className="marquee-wrap">
        <Row list={ROW_A} />
        <Row list={ROW_B} reverse />
      </div>
    </section>
  );
}
