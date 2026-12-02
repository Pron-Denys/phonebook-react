import React, { useState, useImperativeHandle, forwardRef } from "react"

type FirstNameFieldProps = {
    value: string;
}

interface FirstNameFieldHandle {
    firstName: string;
    changeFirstName: (value: string) => void;
    reset: () => void;
}

const FirstNameField = forwardRef<FirstNameFieldHandle, FirstNameFieldProps>(({ value }: FirstNameFieldProps, ref) => {
    const [firstName, setFirstName] = useState<string>(value);

    useImperativeHandle(ref, () => ({
        firstName: firstName,
        changeFirstName: changeFirstName,
        reset: reset
    }));

    const changeFirstName = (value: string) => {
        setFirstName(value);
    };

    const reset = () => {
        setFirstName("");
    };

    const changeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFirstName(e.target.value);
    };

    return (
        <>
            <label>First Name:</label>
            <input onChange={changeValue} type="text" value={firstName} placeholder="Enter first name" /><br />
        </>
    )
});

export default FirstNameField;