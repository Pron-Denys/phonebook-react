import React from "react"

type DeleteBtnProps = {
    id: string;
    delete: (id: string) => void;
};

function DeleteBtn(props: DeleteBtnProps) {

    const clickBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.target;
        if (confirm("Ви дійсно бажаєте видалити контакт з списку ?")) {
            props.delete(props.id);
        }
    };

    return <button onClick={clickBtn} className="delete">Delete</button>;
}

export default DeleteBtn;