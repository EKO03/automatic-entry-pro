function getTemplateData(){

    const data =
    getTemplates(
        "wa-entry-pro"
    );

    if(!data){

        return {

            activeTemplate:null,

            templates:{}

        };

    }

    return JSON.parse(data);

}

function saveTemplateData(data){

    saveTemplates(

        "wa-entry-pro",

        JSON.stringify(data)

    );

}

function saveTemplate(

    name,

    columns

){

    const data =
    getTemplateData();

    data.templates[name]=columns;

    data.activeTemplate=name;

    saveTemplateData(data);

}

function loadTemplate(){

    const data =
    getTemplateData();

    return data.templates[
        data.activeTemplate
    ]||[];

}

function refreshTemplateList(){

}