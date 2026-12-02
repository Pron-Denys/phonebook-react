import React, { useState } from "react"

type TextFieldSearchProps = {
    value: string;
    changeSearchValue: (value: string) => void;
};

function TextFieldSearch(props: TextFieldSearchProps) {
    const [value, setValue] = useState<string>(props.value);

    const changeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        props.changeSearchValue(e.target.value);
        setValue(e.target.value);
    };

    return <input onChange={changeValue} type="text" value={value} placeholder="Search by last name..." />
}

export default TextFieldSearch;