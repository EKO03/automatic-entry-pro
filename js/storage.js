function saveFormat(format){

    const appData = loadAppData();

    if(!appData.templates){

        appData.templates = {};

    }

    appData.templates.default = format;

    saveAppData(appData);

}

function loadFormat(){

    const appData = loadAppData();

    if(!appData.templates){

        appData.templates = {};

    }

    return appData.templates.default || [];

}

function resetFormat(){

    localStorage.removeItem(STORAGE_KEY);

}

function getSelectedFormat(){

    const checked = [];

    document
    .querySelectorAll(
        "#formatList input:checked"
    )
    .forEach(item=>{

        checked.push(item.value);

    });

    return checked;

}

const STORAGE_KEY = "wa-entry-pro";
const DEFAULT_APP_DATA = {

    version: "2.5.0",

    settings: {

        theme: "light",

        language: "id"

    },

    templates: {

    },

    history: [

    ]

};

function loadAppData(){

    const data =
    localStorage.getItem(STORAGE_KEY);

    if(!data){

        return structuredClone(DEFAULT_APP_DATA);

    }

    const appData =
    JSON.parse(data);

    appData.settings ??= {};

    appData.templates ??= {};

    appData.history ??= [];

    return appData;

}

function saveAppData(data){

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(data)

    );

}

function resetAppData(){

    localStorage.removeItem(

        STORAGE_KEY

    );

}

function getAppData(){

    return loadAppData();

}

function setAppData(data){

    saveAppData(data);

}

function getTemplates(){

    return getAppData().templates;

}

function getSettings(){

    return getAppData().settings;

}

function getHistory(){

    return getAppData().history;

}

function saveTemplates(templates){

    const appData=
    getAppData();

    appData.templates=
    templates;

    setAppData(appData);

}

function saveSettings(settings){

    const appData=
    getAppData();

    appData.settings=
    settings;

    setAppData(appData);

}

