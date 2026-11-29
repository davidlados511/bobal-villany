
import { ArrowUpRight, Images, Play } from 'lucide-react';

const projects = [
  {
    number: '01',
    title: 'Fűtés vezérlés kiépítése',
    category: 'Villamos hálózat',
    image: '/images/reference-2.jpeg',
    size: 'large',
    type: 'image',
  },
  {
    number: '02',
    title: 'Elosztótábla korszerűsítése',
    category: 'Elosztótábla',
    image: '/images/reference-3.jpeg',
    size: 'small',
    type: 'image',
  },
  {
    number: '03',
    title: 'Modern világítás kialakítása',
    category: 'Világítástechnika',
    image: '/images/reference-1.jpeg',
    size: 'small',
    type: 'image',
  },
  {
    number: '04',
    title: 'Lakossági villanyszerelés',
    category: 'Videós referencia',
    video: '/videos/reference-4.mov',
    size: 'large',
    type: 'video',
  },
];

function References() {
  return (
    <section className="references-section section-padding" id="references">
      <div className="container">

        {/* Heading */}
        <div className="references-heading">
          <div>
            <span className="section-eyebrow">
              MUNKÁIM
            </span>

            <h2 className="section-title">
              Néhány korábbi <span>referenciám.</span>
            </h2>

            <p className="section-description references-description">
              Tekintse meg a villanyszerelési munkák során
              megvalósított projekteket.
            </p>
          </div>

          <div className="references-heading-icon">
            <Images size={27} />
          </div>
        </div>

        {/* Project gallery */}
        <div className="row g-4">
          {projects.map((project) => (
            <div
              className="col-12 col-md-6"
              key={project.number}
            >
              <article className={`reference-card reference-${project.size}`}>

                {project.type === 'video' ? (
                  <video
                    src={project.video}
                    className="reference-image reference-video"
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={project.title}
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="reference-image"
                    loading="lazy"
                  />
                )}

                {project.type !== 'video' && (
                  <div className="reference-overlay"></div>
                )}

                <div className="reference-number">
                  {project.number}
                </div>

                <div className="reference-content">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>

                {project.type !== 'video' && (
                  <div className="reference-arrow">
                    <ArrowUpRight size={22} />
                  </div>
                )}

              </article>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="references-cta">
          <div>
            <h3>Önnek is hasonló megoldásra van szüksége?</h3>
            <p>
              Vegye fel velem a kapcsolatot, és beszéljük meg az elképzeléseit!
            </p>
          </div>

          <a href="#contact" className="btn-yellow">
            Kapcsolatfelvétel
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default References;
