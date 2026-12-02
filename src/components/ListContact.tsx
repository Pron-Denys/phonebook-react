import { useState, useImperativeHandle, forwardRef } from "react"
import "./PhoneBookStyle.css"
import Contact from "./Contact";

type Person = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
};

type ListContactProps = {
    deleteContact: (id: string) => void;
    getContact: (id: string) => void;
};

interface ListContactHandle {
    listPerson: Person[];
    counter: number;
    changeList: (list: Person[]) => void;
    changeSearchValue: (value: string) => void;
    changeCounter: (counter: number) => void;
}

const ListContact = forwardRef<ListContactHandle, ListContactProps>((props: ListContactProps, ref) => {
    const [listPerson, setListPerson] = useState<Person[]>([]);
    const [counter, setCounter] = useState<number>(0);
    const [searchValue, setSearchValue] = useState<string>("");

    const changeList = (contacts: Person[]) => {
        setListPerson(contacts);
    };

    const changeCounter = (value: number) => {
        setCounter(value);
    };

    const changeSearchValue = (searchValue: string) => {
        setSearchValue(searchValue);
    };

    useImperativeHandle(ref, () => ({
        listPerson: listPerson,
        counter: counter,
        changeList: changeList,
        changeSearchValue: changeSearchValue,
        changeCounter: changeCounter
    }));

    return (
        <div className="contact-list">
            <h2>Contact List ({counter})</h2>
            <div className="contact">
                {searchValue === "" && listPerson.map((p, index) => <Contact key={index} person={p} delete={props.deleteContact} edit={props.getContact} />)}
                {searchValue && listPerson.map((p, index) => (p.lastName.slice(0, searchValue.length).toLowerCase() === searchValue.toLowerCase()) ? <Contact key={index} person={p} delete={props.deleteContact} edit={props.getContact} /> : <></>)}
            </div>
        </div>
    )
});

export default ListContact;

