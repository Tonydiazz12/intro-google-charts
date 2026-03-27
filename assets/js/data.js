// assets/js/Data.js

export class Data {
    constructor(numDatos = 10) {
        this.numDatos = numDatos;
        this.dataTable = new google.visualization.DataTable();
        this.initColumns();
        this.generateRandomRows();
    }

    initColumns() {
        this.dataTable.addColumn('timeofday', 'Hora del Dia');
        this.dataTable.addColumn('number', 'Nivel de Motivacion');
        this.dataTable.addColumn('number', 'Nivel de Energia');
    }

    generateRandomRows() {
        let rows = [];

        for (let i = 0; i < this.numDatos; i++) {

            let hora = 6 + i; // empieza en 6 am

            let motivacion = Math.floor(Math.random() * 10) + 1;
            let energia = Math.random() * 10;

            rows.push([
                { v: [hora, 0, 0], f: `${hora} ${hora < 12 ? 'am' : 'pm'}` },
                motivacion,
                parseFloat(energia.toFixed(2))
            ]);
        }

        this.dataTable.addRows(rows);
    }

    getData() {
        return this.dataTable;
    }
}