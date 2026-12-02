import { useRef, useEffect } from "react"
import ListContact from "./ListContact";
import "./PhoneBookStyle.css"
import Form from "./Form";
import SearchContact from "./SearchContact";

type Person = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
};

function PhoneBook() {
    const form = useRef<any>(null);
    const listContact = useRef<any>(null);

    useEffect(() => getContacts(), [])

    const getContacts = () => {
        let len: number = 0;
        let tempListPerson: Person[] = [];
        while (true) {
            len += 1;
            const contact = localStorage.getItem(`${len}`);
            if (contact !== null) {
                const strings = contact.split("|");
                const person = { id: `${len}`, firstName: strings[0], lastName: strings[1], email: strings[2], phone: strings[3] };
                tempListPerson.push(person);
            } else {
                len -= 1;
                break;
            }
        }
        if (tempListPerson.length != 0) {
            listContact.current.changeList(tempListPerson);
        }
        listContact.current.changeCounter(len);
    };

    const addContact = (person: Person) => {
        localStorage.setItem(`${localStorage.length + 1}`, `${person.firstName}|${person.lastName}|${person.email}|${person.phone}`);
        getContacts();
        listContact.current.changeCounter(listContact.current.counter + 1);
    };

    const deleteContact = (id: string) => {
        localStorage.removeItem(id);
        let len = parseInt(id);
        while(true) {
            len += 1;
            const contact = localStorage.getItem(`${len}`);
            if (contact != null) {
                localStorage.setItem(`${len - 1}`, contact);
                localStorage.removeItem(`${len}`);
            } else {
                break;
            }
        }
        getContacts();
        listContact.current.changeCounter(listContact.current.counter - 1);
    };

    const getContact = (id: string) => {
        const person: Person = listContact.current.listPerson.filter((p: Person) => p.id === id)[0];
        form.current.selectedPerson(person);
    };

    const editContact = (person: Person) => {
        localStorage.setItem(person.id, `${person.firstName}|${person.lastName}|${person.email}|${person.phone}`);
        getContacts();
    };

    const searchContact = (value: string) => {
        const tempList: Person[] = listContact.current.listPerson.filter((p: Person) => p.lastName.slice(0, value.length).toLowerCase() === value.toLowerCase());
        listContact.current.changeCounter(tempList.length);
        listContact.current.changeSearchValue(value);
    };

    return (
        <>
            <h1>Phone Book</h1>
            <div className="conteiner-1">
                <SearchContact changeSearchValue={searchContact} getContacts={getContacts}/>
                <Form ref={form} addPerson={addContact} editPerson={editContact} person={null} />
                <ListContact ref={listContact} deleteContact={deleteContact} getContact={getContact}/>
            </div>
        </>
    )
}

export default PhoneBook;