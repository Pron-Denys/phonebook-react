import React from "react"

type EditBtnProps = {
    id: string;
    edit: (id: string) => void;
}; 

function EditBtn(props: EditBtnProps) {

    const clickBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.target;
        props.edit(props.id);
    };

    return <button onClick={clickBtn} className="edit">Edit</button>;
}

export default EditBtn;