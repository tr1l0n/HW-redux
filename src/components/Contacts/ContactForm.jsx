import { useDispatch, useSelector } from "react-redux";
import { addContact } from "../../redux/contactsSlice";
import { getContacts } from "../../redux/selectors";

export function ContactForm() {
    const dispatch = useDispatch();
    const contacts = useSelector(getContacts);
  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.elements.name.value;
    const number = form.elements.number.value;
    const id = crypto.randomUUID();
     if (
       contacts.some(
         (contact) =>
           contact.name.toLowerCase().trim() === name.toLowerCase().trim(),
       )
     ) {
       alert(`${name} is already in contacts`);
       return;
     }
    dispatch(addContact({ id, name, number }));

    form.reset();
  };
  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="name">Name</label>
      <input
        type="text"
        name="name"
        id="name"
        pattern="^[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ]+([ '\-][a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ]+)*$"
        title="Name may contain only letters, apostrophe, dash and spaces."
        required
      />

      <label htmlFor="number">Number</label>
      <input
        type="tel"
        name="number"
        id="number"
        pattern="\+?[0-9 \(\).\-]{7,20}"
        title="Phone number must contain digits and may include spaces, dashes, parentheses, dots, and a leading +."
        required
      />
      <button type="submit">Add contact</button>
    </form>
  );
}
