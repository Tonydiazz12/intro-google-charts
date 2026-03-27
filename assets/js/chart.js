export class Chart {
    constructor(elementId) {
        this.element = document.getElementById(elementId);
        this.chart = new google.visualization.ColumnChart(this.element);
    }

    draw(data, options) {
        this.chart.draw(data, options);

        google.visualization.events.addListener(this.chart, 'select', () => {
            const selection = this.chart.getSelection();

            if (selection.length > 0) {
                const item = selection[0];
                console.log("Seleccionaste fila:", item.row);
            }
        });
    }
}