import { useState } from "react";
import { tours } from "../data";
import Title from "./Title";
import Tour from "./Tour";

function Tours() {
  const [toursData, setToursData] = useState(tours);

  const removeTour = (id) => {
    setToursData(prev => prev.filter(t => t.id !== id));
  };

  const restoreTours = () => {
    setToursData(tours);
  };

  return (
    <section>
      {toursData.map(tour => (
        <article key={tour.id}>
          <h3>{tour.name}</h3>
          <p>{tour.info ?? tour.description}</p>
          <button onClick={() => removeTour(tour.id)}>Remove</button>
        </article>
      ))}

      {toursData.length === 0 && (
        <button onClick={restoreTours}>Restore Tours</button>
      )}
    </section>
  );
}

export default Tours;


