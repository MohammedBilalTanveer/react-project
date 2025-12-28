import { useState } from 'react';
import ContactForm from './components/Form/ContactForm';
import UserList from './components/UserList/UserList';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);

  const handleAddContact = (newContact) => {
    setContacts((prev) => [newContact, ...prev]);
  };

  const handleDeleteContact = (contactId) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== contactId));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Contact Manager</h1>
          <p className="app-subtitle">Manage your contacts beautifully</p>
        </div>
      </header>

      <main className="app-main">
        <div className="app-wrapper">
          <ContactForm onAddContact={handleAddContact} />
          <UserList contacts={contacts} onDeleteContact={handleDeleteContact} />
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Contact Manager. Built with React ✨</p>
      </footer>
    </div>
  );
}

export default App;
