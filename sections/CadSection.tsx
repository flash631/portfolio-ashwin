import { useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { CAD_MODELS } from '../cadModels';
import { assetUrl, cadHref } from '../portfolioData';
import { DetailHeader } from './DetailSections';

export default function CadSection() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  return (
    <section id="cad-models" className="detail-section cad-section">
      <DetailHeader
        index="06"
        title="CAD models"
        description="CAD assemblies from my design work. Flip a card for the story behind each model, then open it in the interactive 3D viewer — orbit, section, measure and explode it there, with the full part tree and details."
      />
      <div className="cad-carousel" role="list" aria-label="CAD model gallery">
        {CAD_MODELS.map((item, index) => (
          <div
            key={item.id}
            className="cad-flip"
            role="listitem"
            onClick={(event) => {
              if ((event.target as HTMLElement).closest('a')) return;
              setFlippedId((current) => (current === item.id ? null : item.id));
            }}
          >
            <div className={`cad-flip-inner${flippedId === item.id ? ' is-flipped' : ''}`}>
              <div className="cad-flip-front" aria-hidden={flippedId === item.id}>
                {item.thumbnail
                  ? <img src={assetUrl(item.thumbnail)} alt={item.name} loading="lazy" />
                  : <span className="cad-card-fallback">{item.code}</span>}
                <span className="cad-flip-chip">{String(index + 1).padStart(2, '0')} · {item.code}</span>
              </div>
              <div className="cad-flip-back">
                <small>{item.code} · {item.revision}</small>
                <strong>{item.name}</strong>
                <p>{item.shortDescription}</p>
                <em>{item.specs[1].value}</em>
                <a className="cad-flip-link" href={cadHref(item.id)} aria-label={`Open ${item.name} in the 3D viewer`}>
                  Open 3D viewer <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="cad-gallery-hint">Hover or tap a model to flip its card — every model opens on its own page in the full interactive viewer.</p>
    </section>
  );
}
