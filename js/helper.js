function rupiah(value){

    if(value === "" || value === null || value === undefined){

        return "-";

    }

    return "Rp" +
    Number(value)
    .toLocaleString(CONFIG.CURRENCY);

}

function isEmpty(value){

    return value === undefined ||
           value === null ||
           value === "";

}

function cleanText(value){

    return String(value)
    .trim();

}