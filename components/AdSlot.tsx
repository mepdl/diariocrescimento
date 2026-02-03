export const AdSlot = ({ label }: { label: string }) => {
  return (
    <div className="ad-slot" role="presentation">
      <span>Espaço de anúncio ({label})</span>
    </div>
  );
};
