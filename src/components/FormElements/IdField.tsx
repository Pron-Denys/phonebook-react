import { useState, useImperativeHandle, forwardRef } from "react"

type IdFieldProps = {
    value: string;
};

interface IdFieldHandle {
    id: string;
    changeId: (value: string) => void;
    reset: () => void;
}

const IdField = forwardRef<IdFieldHandle, IdFieldProps>(({value}: IdFieldProps, ref) => {
    const [id, setId] = useState<string>(value);

    useImperativeHandle(ref, () => ({
        id: id,
        changeId: changeId,
        reset: reset
    }));

    const changeId = (value: string) => {
        setId(value);
    };

    const reset = () => {
        setId("");
    };

    return <input type="hidden" value={id} />
})

export default IdField;