import React, { useState, useImperativeHandle, forwardRef } from "react"

type LastNameFieldProps = {
    value: string;
}

interface LastNameFieldHandle {
    lastName: string;
    changeLastName: (value: string) => void;
    reset: () => void;
}

const LastNameField = forwardRef<LastNameFieldHandle, LastNameFieldProps>(({ value }: LastNameFieldProps, ref) => {
    const [lastName, setLastName] = useState<string>(value);

    useImperativeHandle(ref, () => ({
        lastName: lastName,
        changeLastName: changeLastName,
        reset: reset
    }));

    const changeLastName = (value: string) => {
        setLastName(value);
    };

    const reset = () => {
        setLastName("");
    };

    const changeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLastName(e.target.value);
    };

    return (
        <>
            <label>Last Name:</label>
            <input onChange={changeValue} type="text" value={lastName} placeholder="Enter last name" /><br />
        </>
    )
});

export default LastNameField;