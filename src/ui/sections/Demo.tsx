import { GuestPhone } from '../demo/GuestPhone';
import { WaiterPhone } from '../demo/WaiterPhone';
import { useDemo } from '../demo/demoContext';
import '../demo/demo.css';

export function Demo() {
  const { venue, spot } = useDemo();
  const waiter = venue.zones.find((z) => z.id === spot.zoneId)?.waiter ?? 'the waiter';

  return (
    <section className="section demo" id="demo" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="section__head demo__head">
          <h2 id="demo-title">Lie down. Try it.</h2>
          <p className="lead">
            Left, the guest on sunbed {spot.number}. Right, {waiter}, who covers that zone. Order
            something, call {waiter}, ask for the bill, then try calling twice in a row.
          </p>
        </div>
        <div className="demo__phones">
          <GuestPhone />
          <WaiterPhone />
        </div>
        <p className="fineprint">
          Runs entirely in your browser. Nothing you tap is sent anywhere.
        </p>
      </div>
    </section>
  );
}
