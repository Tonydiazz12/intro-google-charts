export class Config {
    constructor() {
        this.options = this.createOptions();
    }

    createOptions() {
    return {
        title: 'Nivel de Motivacion y Energia a lo largo del Dia',

        animation: {
            startup: true,
            duration: 800,
            easing: 'out'
        },

        tooltip: {
            isHtml: true
        },

        legend: {
            position: 'bottom'
        },

        hAxis: {
            title: 'Hora del Dia',
            format: 'h:mm a',
            viewWindow: {
                min: [5, 30, 0],
                max: [25, 59, 59]
            }
        },

        vAxis: {
            title: 'Rango (1-10)'
        }
    };
}

    getOptions() {
        return this.options;
    }
}