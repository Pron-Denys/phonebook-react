import React from "react"
import Swal from "sweetalert2"

function SaveBtn() {

    const clickBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.target;
        Swal.fire({
            text: "Дані збережено",
            icon: "info",
            confirmButtonColor: "orange",
            confirmButtonText: "OK"
        });
    }

    return <button onClick={clickBtn} className="save">Save</button>
}

export default SaveBtn;