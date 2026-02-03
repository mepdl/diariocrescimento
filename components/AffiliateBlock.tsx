import { AffiliateRecommendation } from '@/lib/types';

export const AffiliateCard = ({ item }: { item: AffiliateRecommendation }) => {
  return (
    <div className="affiliate-card">
      <h4>{item.title}</h4>
      {item.description && <p>{item.description}</p>}
      <a href={item.url} target="_blank" rel="noreferrer" className="cta">
        Ver recomendação
      </a>
    </div>
  );
};

export const AffiliateList = ({ items }: { items: AffiliateRecommendation[] }) => {
  if (!items.length) {
    return null;
  }

  return (
    <section className="affiliate-section">
      <h3>Recomendações afiliadas</h3>
      <div className="affiliate-grid">
        {items.map((item, index) => (
          <AffiliateCard key={`${item.title}-${index}`} item={item} />
        ))}
      </div>
    </section>
  );
};
