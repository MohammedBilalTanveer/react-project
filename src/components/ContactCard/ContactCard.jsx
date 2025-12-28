import './ContactCard.css';

function ContactCard({ contact, onDelete }) {
  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const gradients = [
    'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
    'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    'linear-gradient(135deg, #f59e0b 0%, #f97316 100%)',
    'linear-gradient(135deg, #10b981 0%, #14b8a6 100%)',
    'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
    'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
    'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
    'linear-gradient(135deg, #6366f1 0%, #3b82f6 100%)',
  ];

  // Use contact ID to deterministically assign gradients
  const gradientIndex = contact.id % gradients.length;
  const gradient = gradients[gradientIndex];

  return (
    <div className="contact-card">
      <div className="card-header" style={{ background: gradient }}>
        <div className="avatar">{getInitials(contact.name)}</div>
        <button
          className="delete-btn"
          onClick={() => onDelete(contact.id)}
          title="Delete contact"
        >
          ✕
        </button>
      </div>

      <div className="card-body">
        <h3 className="contact-name">{contact.name}</h3>
        <p className="contact-role">{contact.role}</p>

        <div className="contact-info">
          <div className="info-item">
            <span className="info-icon">📧</span>
            <a href={`mailto:${contact.email}`} className="info-link">
              {contact.email}
            </a>
          </div>

          <div className="info-item">
            <span className="info-icon">📱</span>
            <a href={`tel:${contact.phone}`} className="info-link">
              {contact.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="card-footer">
        <span className="contact-badge">Contact #{contact.id.toString().slice(-3)}</span>
      </div>
    </div>
  );
}

export default ContactCard;
