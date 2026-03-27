import { Data } from './data.js';
import { Config } from './config.js';
import { Chart } from './chart.js';

google.charts.load('current', { packages: ['corechart', 'bar'] });

google.charts.setOnLoadCallback(init);

function setFavicon() {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';

    document.head.appendChild(link);
}

setFavicon();

function init() {

    const slider = document.getElementById('rangeData');
    const label = document.getElementById('rangeValue');

    const configObj = new Config();
    const chartObj = new Chart('chart_div');

    function updateChart() {
        const numDatos = parseInt(slider.value);

        label.textContent = numDatos;

        const dataObj = new Data(numDatos);

        chartObj.draw(
            dataObj.getData(),
            configObj.getOptions()
        );
    }

    // Evento del slider
    slider.addEventListener('input', updateChart);

    // Primera renderización
    updateChart();
}