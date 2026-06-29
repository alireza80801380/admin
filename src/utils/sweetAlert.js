import Swal from "sweetalert2";



export const alert = (title, success) => {

    return Swal.fire({
        title: title,
        icon: success ? 'success' : 'error',
        draggable: true
    });

}

export const confirm = (title,text) => {
    return Swal.fire({
        title: title,
        text: text,
        icon: "warning",
        showCancelButton: true,
        cancelButtonText: "لغو",
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "بله",
    });
}