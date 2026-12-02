import "./PhoneBookStyle.css"
import DeleteBtn from "./ContactElements/DeleteBtn";
import EditBtn from "./ContactElements/EditBtn";

type ContactProps = {
    person: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    }
    delete: (id: string) => void;
    edit: (id: string) => void;
};

function Contact(props: ContactProps) {
    return (
        <div className="person">
            <div className="info">
                <h3>{props.person.firstName + " " + props.person.lastName}</h3>
                <p>{props.person.email}</p>
                <p>{props.person.phone}</p>
            </div>
            <div className="buttons">
                <EditBtn id={props.person.id} edit={props.edit} />
                <DeleteBtn id={props.person.id} delete={props.delete} />
            </div>
        </div>
    )
}

export default Contact;