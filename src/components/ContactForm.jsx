import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../redux/contactSlice';
import { selectContacts } from '../redux/selector';

export default function ContactForm() {
    const dispatch = useDispatch();
    const contacts = useSelector(selectContacts);
    const [name, setName] = useState('');
    const [number, setNumber] = useState('');



    const handleSubmit = event => {
        event.preventDefault();
        const normalizedName = name.trim();
        const normalizedNumber = number.trim();
        if (!normalizedName || !normalizedNumber) return;
        const isDuplicate = contacts.some(
            contact => contact.name.toLowerCase() === normalizedName.toLowerCase()
        );
        if (isDuplicate) {
            alert(`${normalizedName} is already in contacts`);
            return;
        }
        dispatch(
            addContact({
                id: crypto.randomUUID(),
                name: normalizedName,
                number: normalizedNumber,
            })
        );
        setName('');
        setNumber('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Name
                <input
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    required
                />
            </label>
            <label>
                Number
                <input
                    type="tel"
                    value={number}
                    onChange={event => setNumber(event.target.value)}
                    required
                />
            </label>
            <button type="submit">Add contact</button>
        </form>
    );
}
ContactForm.propTypes = {};