import "./PhoneBookStyle.css"
import FirstNameField from "./FormElements/FirstNameField";
import LastNameField from "./FormElements/LastNameField";
import EmailField from "./FormElements/EmailField";
import PhoneField from "./FormElements/PhoneField";
import IdField from "./FormElements/IdField";
import SubmitBtn from "./FormElements/SubmitBtn";
import React, { useState, useImperativeHandle, forwardRef, useRef } from "react"

type Person = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
};

interface FormHandle {
    selectedPerson: (person: Person) => void;
}

type FormProps = {
    person: Person | null;
    addPerson: (person: Person) => void;
    editPerson: (person: Person) => void;
};

const Form = forwardRef<FormHandle, FormProps>((props: FormProps, ref) => {
    const [state] = useState<Person | null>(props.person);

    const id = useRef<any>(null);
    const firstName = useRef<any>(null);
    const lastName = useRef<any>(null);
    const email = useRef<any>(null);
    const phone = useRef<any>(null);

    const getPerson = (person: Person) => {
        id.current.changeId(person.id);
        firstName.current.changeFirstName(person.firstName);
        lastName.current.changeLastName(person.lastName);
        email.current.changeEmail(person.email);
        phone.current.changePhone(person.phone);
    };

    useImperativeHandle(ref, () => ({
        selectedPerson: getPerson
    }));

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const person: Person ={
            id: id.current?.id,
            firstName: firstName.current?.firstName, 
            lastName: lastName.current?.lastName,
            email: email.current?.email,
            phone: phone.current?.phone
        };
        if (id.current.id === "") {
            props.addPerson(person);
        } else {
            props.editPerson(person);
        }
        id.current.reset();
        firstName.current.reset();
        lastName.current.reset();
        email.current.reset();
        phone.current.reset();
    };

    return (
        <div className="form-conteiner">
            <form onSubmit={submit}>
                <IdField ref={id} value="" />
                <FirstNameField ref={firstName} value={state == null ? "" : state?.firstName} />
                <LastNameField ref={lastName} value={state == null ? "" : state?.lastName} />
                <EmailField ref={email} value={state == null ? "" : state?.email} />
                <PhoneField ref={phone} value={state == null ? "" : state?.phone} />
                <SubmitBtn />
            </form>
        </div>
    )
}); 

export default Form;