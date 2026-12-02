import React, { useState, useImperativeHandle, forwardRef } from "react"

type EmailFieldProps = {
    value: string;
}

interface EmailFieldHandle {
    email: string;
    changeEmail: (value: string) => void;
    reset: () => void;
}

const EmailField = forwardRef<EmailFieldHandle, EmailFieldProps>(({ value }: EmailFieldProps, ref) => {
    const [email, setEmail] = useState<string>(value);

    useImperativeHandle(ref, () => ({
        email: email,
        changeEmail: changeEmail,
        reset: reset
    }));

    const reset = () => {
        setEmail("");
    };

    const changeEmail = (value: string) => {
        setEmail(value);
    };

    const changeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };

    return (
        <>
            <label>Email:</label>
            <input onChange={changeValue} type="text" value={email} placeholder="example@email.com" /><br />
        </>
    )
});

export default EmailField;