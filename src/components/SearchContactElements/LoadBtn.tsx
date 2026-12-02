import React from "react"
import  Swal  from "sweetalert2"

type LoadBtnProps = {
    loadContacts: () => void;
};

function LoadBtn(props: LoadBtnProps) {

    const clickBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.target;
        props.loadContacts();
        Swal.fire({
            text: "Дані завантажено",
            icon: "success",
            confirmButtonColor: "orange",
            confirmButtonText: "OK"
        });
    };

    return <button onClick={clickBtn} className="load">Load</button>
}

export default LoadBtn;