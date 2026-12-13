import { useDispatch, useSelector } from "react-redux";
import { getContacts, getQuery } from "../../redux/selectors";
import { deleteContact } from "../../redux/contactsSlice";

export function ContactList() {
    const contacts = useSelector(getContacts);
    const query = useSelector(getQuery);
    const filteredContacts = contacts.filter(contact => contact.name.toLowerCase().includes(query.toLowerCase()));
  const dispatch = useDispatch();
  return (
    <ul>
      {filteredContacts.map((contact) => (
        <li key={contact.id}>
          {contact.name}: {contact.number}{" "}
          <button onClick={() => dispatch(deleteContact(contact.id))}>
            delete
          </button>
        </li>
      ))}
    </ul>
  );
}
