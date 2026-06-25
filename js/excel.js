UI.excelFile.addEventListener("change", function(e){

    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onload = function(event){

        const data = new Uint8Array(event.target.result);

        const workbook = XLSX.read(data,{
            type:"array"
        });

        const sheetName = workbook.SheetNames[0];

        const worksheet = workbook.Sheets[sheetName];

        STATE.dataExcel = XLSX.utils.sheet_to_json(
            worksheet,
            {header:1}
        );

        STATE.dataFiltered = STATE.dataExcel.filter((row,index)=>{

    if(index === 0)
        return false;

    return String(row[kolomStatus])
    .trim()
    .toLowerCase()
    === nilaiFilter.toLowerCase();

});

        STATE.headers = STATE.dataExcel[0];

        tampilkanPilihanFormat();

        STATE.currentIndex = 0;

        tampilkanData();

    };

    reader.readAsArrayBuffer(file);

});

function tampilkanData(){

    if(STATE.dataExcel.length <= 1)
        return;

    const row = STATE.dataFiltered[STATE.currentIndex];

    let hasil = [];

    const totalData =
STATE.dataFiltered.length;
if(STATE.dataFiltered.length === 0){

    alert("Tidak ditemukan data dengan status " + nilaiFilter);

    return;
}

const format =
loadFormat();

console.log("FORMAT:", format);

format.forEach((header)=>{

 const index = STATE.headers.indexOf(header);

    if(index === -1)
        return;

    const value = row[index];

if(value===undefined)
return;

if(header==="TOTAL SALDO"){

hasil.push(

"Total Saldo : Rp"+

Number(value)

.toLocaleString("id-ID")

);

}

else if(header==="SALDO"){

hasil.push(

"Saldo : Rp"+

Number(value)

.toLocaleString("id-ID")

);

}

else{

hasil.push(value);

}

});

UI.output.value = hasil.join("\n");

const sisa =
totalData - (STATE.currentIndex + 1);

const persen =
(((STATE.currentIndex + 1) / totalData) * 100)
.toFixed(1);

UI.info.innerText =
`Data Ke-${STATE.currentIndex + 1} / ${totalData}`;

if(UI.progressText){
    UI.progressText.innerText =
    `Sisa ${sisa} Data | ${persen}%`;
}

if(UI.progressFill){
    UI.progressFill.style.width =
    persen + "%";
}

};





