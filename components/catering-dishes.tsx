import Image from "next/image";
import { SparkleIcon } from "./ui";

const DISHES = [
  { name: "Dal Makhni", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fcurry.jpg&w=256&q=75" },
  { name: "Matar Paneer", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fmatar-paneer.png&w=256&q=75" },
  { name: "Mix Veg", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fmix-veg.png&w=256&q=75" },
  { name: "Shahi Paneer", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fshahi-paneer.png&w=256&q=75" },
  { name: "Aloo Gobhi", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Faloo-gobi.png&w=256&q=75" },
  { name: "Jeera Rice", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fjeera-rice.png&w=256&q=75" },
  { name: "Boondi Raita", image: "https://negicaterer.in/_next/image?url=%2Fimages%2Fboondi-raita.png&w=256&q=75" },
];

export function CateringDishes() {
  return (
    <section className="dishes-section" aria-labelledby="dishes-heading">
      <div className="container-r">
        <div className="dishes-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              From our kitchen
            </p>
            <h2 id="dishes-heading" className="section-title">
              Catering favourites, <em>made in bulk.</em>
            </h2>
          </div>
          <p className="sec-sub">
            Ready-to-serve classics from the Rasvira kitchen — cooked fresh for
            caterers, restaurants and bulk orders.
          </p>
        </div>

        <div className="dishes-grid" data-reveal>
          {DISHES.map((dish) => (
            <div className="dish-card" key={dish.name}>
              <div className="dish-media">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 639px) 44vw, (max-width: 1023px) 30vw, 13vw"
                  className="object-cover"
                />
              </div>
              <h3>{dish.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
