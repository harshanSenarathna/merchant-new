import './TokenizationCard.scss';
import { TokenizationCardProps, CustomerCard } from '@/types/page.types';
import Image from 'next/image';
import { AiOutlineDelete } from 'react-icons/ai';

export default function TokenizationCard({ customerData }: TokenizationCardProps) {
  if (!customerData || !customerData.cards) {
    return null;
  }

  // Get card image path based on type
  const getCardImage = (type: string) => {
    switch (type.toLowerCase()) {
      case 'visa':
        return '/assets/Visa.png';
      case 'mastercard':
        return '/assets/Mastercard.png';
      default:
        return '/assets/default-card.png';
    }
  };

  return (
    <div className="tokenization-card">
      <h4 className="tokenization-card-title">Tokenization Card</h4>

      {customerData.cards.map((card: CustomerCard, index: number) => (
        <div key={index} className={`card ${card.is_default ? 'default' : ''}`}>
          <div className="card-info">
            <Image
              src={getCardImage(card.card_type)}
              alt={card.card_type}
              width={32}
              height={20}
            />
            <span className="card-label">
              {card.card_type} •••• {card.card_mask.slice(-4)}
            </span>
            {card.is_default && (
              <span className="default-badge">Default</span>
            )}
          </div>
          <div className="card-actions">
            <div className="card-expiry">Expires {card.card_expire}</div>
              <AiOutlineDelete
                className="delete-icon"
                title="Delete card"
              />
          </div>

        </div>
      ))}
    </div>
  );
}
