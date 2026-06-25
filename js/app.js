// =======================
// KONFIGURASI KOLOM
// =======================
const kolomTotalSaldo = 5;
const labelTotalSaldo = "Total Saldo :";
const kolomsaldo = 6;

// =======================
// FILTER DATA
// =======================

const kolomStatus = 8;
const nilaiFilter = "LAYAK";

UI.nextBtn.addEventListener("click",()=>{

    if(STATE.currentIndex < STATE.dataFiltered.length-1){

        STATE.currentIndex++;

        tampilkanData();

    }

});

UI.prevBtn.addEventListener("click",()=>{

    if(STATE.currentIndex > 0){

        STATE.currentIndex--;

        tampilkanData();

    }

});

UI.copyBtn.addEventListener("click",()=>{

    navigator.clipboard.writeText(
        UI.output.value
    );

    if(STATE.currentIndex < STATE.dataFiltered.length-1){

        STATE.currentIndex++;

        tampilkanData();

    }

});

UI.resetBtn.addEventListener("click",()=>{

    resetData();

});

function resetData(){

    STATE.dataExcel = [];
    STATE.dataFiltered = [];
    STATE.headers = [];
    STATE.currentIndex = 0;

    UI.output.value = "";
    UI.info.innerText = "Belum ada data";
    UI.progressText.innerText = "Progress : 0%";
    UI.progressFill.style.width = "0%";

    UI.excelFile.value = "";

}
