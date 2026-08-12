window.addEventListener('load', function () {

 // CHART Kapazität Stadien


const kapa_options = {
  chart: {
    height: 500,
    width: 600,
    type: 'bar'
  },
  plotOptions: {
    bar: {
      horizontal: true
    }
  },
  title: {
    text: "Kapazität der Stadien",
    align: "center",
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#fff" // Farbe des Titels
    }
  },
  series: [{
    data: [{
      x: 'Berlin: 6 Spiele',
      y: 70.033
    }, {
      x: 'München: 6 Spiele',
      y: 66.026
    }, {
      x: 'Dortmund: 6 Spiele',
      y: 61.524
    }, {
      x: 'Stuttgart: 5 Spiele',
      y: 50.998
    }, {
      x: 'Hamburg: 5 Spiele',
      y: 50.215
    }, {
      x: 'Gelsenkirchen: 4 Spiele',
      y: 49.471
    }, {
      x: 'Frankfurt: 5 Spiele',
      y: 48.387
    }, {
      x: 'Köln: 5 Spiele',
      y: 46.922
    }, {
      x: 'Leipzig: 4 Spiele',
      y: 46.635
    }, {
      x: 'Düsseldorf: 5 Spiele',
      y: 46.524
    }]
  }],
  colors: ['#f2bd17', '#f05454', '#30475e', '#2b908f', '#77c04b', '#f4a261', '#e76f51', '#2a9d8f', '#264653', '#6a0572'], // Farben der Balken
  tooltip: {
  enabled: false,
    y: {
      formatter: function (val) {
        return val.toLocaleString(); // Formatierung der Zahlen
      },
      style: {
        fontSize: '12px',
        fontWeight: 'bold',
        color: '#fff'
      }
    }
  },
  xaxis: {
    labels: {
      style: {
        colors: '#fff', // Farbe der x-Achsen-Beschriftungen
        fontSize: '12px'
      }
    }
  },
  yaxis: {
    labels: {
      style: {
        colors: '#fff', // Farbe der y-Achsen-Beschriftungen
        fontSize: '12px'
      }
    }
  },
  dataLabels: {
    enabled: true,
    style: {
      colors: ['#fff'], // Farbe der Datenbeschriftungen
      fontSize: '12px'
    }
  }
};

const kapa = new ApexCharts(document.querySelector("#kapa"), kapa_options);
kapa.render();

// CHART Wo

 const wo_options = {
  series: [74, 32, 22, 16, 13],
  chart: {
    height: 500,
    type: 'radialBar',
    width: '100%'  // Breite auf 100% setzen
  },
  plotOptions: {
    radialBar: {
      offsetY: 0,
      startAngle: 0,
      endAngle: 270,
      hollow: {
        margin: 5,
        size: '30%',
        background: 'transparent',
        image: undefined
      },
      dataLabels: {
        name: {
          show: true,
          offsetY: -10
        },
        value: {
          show: true,
          offsetY: 10,
          formatter: function(val) {
            return val + "%";
          }
        },
        total: {
          show: true,
          label: 'Total',
          formatter: function (w) {
            return w.globals.seriesTotals.reduce((a, b) => a + b, 0) + "%";
          }
        }
      }
    }
  },
  colors: ['#f2bd17', '#f05454', '#f2bd17', '#f05454', '#6c757d'],
  labels: ['Free-TV', 'Radio', 'Pay-TV', 'Sport-und Fußball-Apps', 'Sonstige'],
  responsive: [{
    breakpoint: 480,
    options: {
      chart: {
        height: 300,
        width: '100%'  // Breite auf 100% für kleine Bildschirme setzen
      }
    }
  }],
  legend: {
    show: true,
    floating: false,
    fontSize: '16px',
    position: 'right', 
    offsetX: 300, // Offset X auf 0 setzen
    offsetY: 0, // Offset Y auf 0 setzen
    labels: {
      useSeriesColors: true,
      formatter: function(seriesName, opts) {
        return seriesName + ": " + opts.w.globals.series[opts.seriesIndex] + "%";
      }
    },
    itemMargin: {
      vertical: 1
    }
  },
  title: {
    text: "Wo guckt Deutschland?",
    align: "center",
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#fff" // Farbe des Titels
      }
     }
};

const wo = new ApexCharts(document.querySelector("#wo_options"), wo_options);
wo.render();

});




