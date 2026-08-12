window.addEventListener('load', function () {


//CHART Marktwert
  
   const marktwert_options = {
    chart: {
      height: 600,
      width: 1250,
      type: 'bar'
    },
        title: {
        text: "Bilanz der Bundestrainer der deutschen Fußball-Nationalmannschaft 2024 (Alter in Jahren)",
        align: "center",
        style: {
            fontSize: "20px",
            fontWeight: "bold",
            color: "white"
        }
    },
    series: [{
      data: [{
        x: 'Deutschland: Julian Nagelsmann',
        y: 36
      }, {
        x: 'Belgian: Domenico Tedesco',
        y: 38
        }, {
        x: 'Rumänien: Edward Iordanescu',
        y: 45
        }, {
        x: 'Spanien: Luis de la Fuente',
        y: 62
        }, {
        x: 'Italien: Luciano Spalletti',
        y: 37
      }, {
        x: 'Österreich: Ralf Ranigick',
         y: 65
        }]
    }],
    colors: ['#f2bd17'], // Farbe der Balken
    dataLabels: {
        enabled: true,
        style: {
            colors: ['white'] // Farbe der Datenbeschriftungen
        }
    },
    xaxis: {
        labels: {
            style: {
                colors: Array(7).fill('white'), // Farbe der x-Achsen-Beschriftungen
                fontSize: '12px'
            }
        }
    },
    yaxis: {
        labels: {
            style: {
                colors: ['white'], // Farbe der y-Achsen-Beschriftungen
                fontSize: '12px'
           }
        }
    },
    tooltip: {
     enabled: false,

        theme: 'dark', // Theme des Tooltips
        style: {
            fontSize: '12px',
            fontWeight: 'bold',
            color: 'white'
        }
    }
};


const marktwert = new ApexCharts(document.querySelector("#marktwert"), marktwert_options);
marktwert.render();

});


