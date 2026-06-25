let sortable = null;
const formatBtn = UI.formatBtn;
const formatPanel = UI.formatPanel;
const formatList = UI.formatList;
const saveFormatBtn = UI.saveFormatBtn;

formatBtn.addEventListener("click",()=>{

formatPanel.classList.toggle("hidden");
});
function tampilkanPilihanFormat(){

    UI.formatList.innerHTML = "";
    const selected = loadFormat();

    if(selected.length === 0){

    STATE.selectedFormat = [...STATE.headers];

}else{

    STATE.selectedFormat = [...selected];
}

    
    STATE.headers.forEach((header)=>{

        if(!header) return;

        const item =
        document.createElement("label");

        item.innerHTML = `
            <input
                type="checkbox"
                value="${header}">
            ${header}
        `;

        UI.formatList.appendChild(item);

        UI.formatList.appendChild(
            document.createElement("br")
        );

        const checkbox = item.querySelector("input");

checkbox.checked =
selected.includes(header);

checkbox.addEventListener("change", () => {

    if (checkbox.checked) {

        if (!STATE.selectedFormat.includes(header)) {

            STATE.selectedFormat.push(header);

        }

    } else {

        STATE.selectedFormat =
            STATE.selectedFormat.filter(
                item => item !== header
            );

    }

    renderSelectedFormat();

});

    });

    renderSelectedFormat();

}

function renderSelectedFormat() {

    UI.selectedFormat.innerHTML = "";

    STATE.selectedFormat.forEach((header, index) => {

        const li = document.createElement("li");

        li.className = "drag-item";

        li.dataset.value = header;

        li.textContent = `${index + 1}. ${header}`;

        UI.selectedFormat.appendChild(li);

    });

    initSortable();

}

function saveFormatPilihan(){

    if(STATE.selectedFormat.length===0){

        alert("Pilih minimal satu kolom");

        return;

    }

    saveFormat(STATE.selectedFormat);

    alert("Format berhasil disimpan");

}

UI.saveFormatBtn.addEventListener("click", saveFormatPilihan);

function initSortable(){

    if(sortable){

        sortable.destroy();

    }

    sortable = new Sortable(

        UI.selectedFormat,

        {

            animation:200,

            ghostClass:"dragging",

            chosenClass:"drag-selected",

            dragClass:"dragging-item",

            onEnd(){

                STATE.selectedFormat = [

                    ...UI.selectedFormat.children

                ].map(

                    li=>li.dataset.value

                );
                tampilkanData();
                console.log(STATE.selectedFormat);

            }

        }

    );

}


