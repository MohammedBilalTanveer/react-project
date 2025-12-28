import ContactCard from '../ContactCard/ContactCard';
import './UserList.css';

function UserList({ contacts, onDeleteContact }) {
  return (
    <div className="user-list-container">
      <div className="list-header">
        <h2>Your Contacts</h2>
        <p className="contact-count">
          {contacts.length} {contacts.length === 1 ? 'contact' : 'contacts'} saved
        </p>
      </div>

      {contacts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No Contacts Yet</h3>
          <p>Create your first contact using the form above to get started!</p>
        </div>
      ) : (
        <div className="contacts-grid">
          {contacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDelete={onDeleteContact}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserList;
