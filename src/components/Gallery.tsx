import studyHall from "@/assets/study-hall.jpg";
import inauguration from "@/assets/inauguration.jpg";
import banner from "@/assets/banner.jpg";

export function Gallery() {
  const images = [
    { src: studyHall, alt: "Modern study cabins at Shreejan", span: "md:col-span-2 md:row-span-2" },
    { src: inauguration, alt: "Inauguration ceremony" },
    { src: banner, alt: "Shreejan Study Centre branding" },
    { src: studyHall, alt: "Comfortable seating area" },
    { src: inauguration, alt: "Founder & guests" },
  ];
  return (
    <section id="gallery" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Gallery
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-ink">
            Step inside our <span className="text-primary">space.</span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl shadow-soft group ${img.span ?? ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-sm font-medium">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
