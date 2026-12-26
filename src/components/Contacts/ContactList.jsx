import { useDispatch, useSelector } from "react-redux";
import { getContacts, getFilters } from "../../redux/selectors";
import { deleteContact } from "../../redux/contactsSlice";

export function ContactList() {
  const contacts = useSelector(getContacts);
  console.log(contacts)
    const filters = useSelector(getFilters);
    const filteredContacts = contacts.filter(contact => contact.name.toLowerCase().includes(filters.toLowerCase()));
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
