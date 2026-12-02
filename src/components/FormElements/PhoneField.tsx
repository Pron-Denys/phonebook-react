import React, { useState, useImperativeHandle, forwardRef } from "react"

type PhoneFieldProps = {
    value: string;
}

interface PhoneFieldHandle {
    phone: string;
    changePhone: (value: string) => void;
    reset: () => void;
}

const PhoneField = forwardRef<PhoneFieldHandle, PhoneFieldProps>(({ value }: PhoneFieldProps, ref) => {
    const [phone, setPhone] = useState<string>(value);

    useImperativeHandle(ref, () => ({
        phone: phone,
        changePhone: changePhone,
        reset: reset
    }));

    const changePhone = (value: string) => {
        setPhone(value);
    };

    const reset = () => {
        setPhone("");
    };

    const changeValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPhone(e.target.value);
    };

    return (
        <>
            <label>Phone:</label>
            <input onChange={changeValue} type="text" value={phone} placeholder="+38 (044) 123-4567" /><br />
        </>
    )
});

export default PhoneField;