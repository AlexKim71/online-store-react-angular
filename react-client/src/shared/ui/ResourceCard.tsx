import type { Resource } from '../api/types';
import { Link } from 'react-router-dom';

interface ResourceCardProps {
  resource: Resource;
  selected?: boolean;
  onToggleSelection?: (id: string) => void;
}

export function ResourceCard({
  resource,
  selected = false,
  onToggleSelection,
}: ResourceCardProps) {
  return (
    <article className="resource-card">
      <h3><Link to={`/catalog/${resource.id}`}>{resource.title}</Link></h3>
      <p><strong>Артикул:</strong> {resource.details.sku}</p>
      <p><strong>Бренд:</strong> {resource.details.brand}</p>
      <p><strong>Ціна:</strong> {(resource.priceMinor / 100).toFixed(2)} грн</p>
      <p><strong>В наявності:</strong> {resource.available} шт.</p>
      {!resource.isActive && <p className="status-text">Архівований товар</p>}
      {onToggleSelection && (
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onToggleSelection(resource.id)}
        >
          {selected ? 'Видалити з обраного' : 'Додати в обране'}
        </button>
      )}
      {resource.isActive && resource.available > 0 && (
        <Link className="button-link" to={`/request/new/${resource.id}`}>
          Оформити заявку
        </Link>
      )}
    </article>
  );
}
