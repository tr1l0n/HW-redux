import { ContactForm } from "./components/Contacts/ContactForm";
import { ContactList } from "./components/Contacts/ContactList";
import { Filter } from "./components/Contacts/Filter";
function App() {
  return (
    <>
      <ContactForm/>
      <h2>Contacts</h2>
      <Filter/>
      <ContactList />
    </>
  );
}

export default App;
