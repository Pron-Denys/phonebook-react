import "./PhoneBookStyle.css"
import TextFieldSearch from "./SearchContactElements/TextFieldSearch";
import LoadBtn from "./SearchContactElements/LoadBtn";
import SaveBtn from "./SearchContactElements/SaveBtn";

type SearchContacProps = {
    changeSearchValue: (value: string) => void;
    getContacts: () => void;
};

function SearchContact(props: SearchContacProps) {
    return (
        <div className="search">
            <TextFieldSearch value="" changeSearchValue={props.changeSearchValue}/>
            <SaveBtn />
            <LoadBtn loadContacts={props.getContacts}/>
        </div>
    )
}

export default SearchContact;