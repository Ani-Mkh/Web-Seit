window.addEventListener('load', function () {


//CHART Terror

 const terror_options = {
  chart: {
    height: 350,
    width: 1000,
    type: 'bar'
  },
      title: {
        text: "Sind sie besorgt, dass es im Rahmen der EM 2024 zu Terroranschlägen kommen könnte?",
        align: "center",
        style: {
            fontSize: "20px",
            fontWeight: "bold",
            color: "#FFF" // Farbe des Titels
         }
    },
  series: [{
    data: [{
      x: 'Besorgt',
      y: 47
    }, {
      x: 'Nicht besorgt',
      y: 37
    }, {
      x: 'Weiss nicht/Keine Angabe',
      y: 16
    }]
  }],
  colors: ['#f2bd17', '#f05454', '#30475e'], // Farben der Balken
  tooltip: {
  enabled: false,
    y: {
      formatter: function (val) {
        return val + "%";
      },
      style: {
        fontSize: '12px',
        fontWeight: 'bold',
        color: 'white'
      }
    },
    theme: 'dark' // Theme des Tooltips
  },
  yaxis: {
    labels: {
      formatter: function (val) {
        return val + "%";
      },
      style: {
        colors: ['white'], // Farbe der y-Achsen-Beschriftungen
        fontSize: '12px'
      }
    }
  },
  xaxis: {
    labels: {
      style: {
        colors: 'white', // Farbe der x-Achsen-Beschriftungen
        fontSize: '12px'
      }
    }
  },
  dataLabels: {
    enabled: true,
    style: {
      colors: ['white'], // Farbe der Datenbeschriftungen
      fontSize: '12px'
    }
  }
};

const terror = new ApexCharts(document.querySelector("#terror"), terror_options);
terror.render();




//CHART Denken über EM

 const denken_options = {
  chart: {
    height: 350,
    width: 1000,
    type: 'bar'
  },
        title: {
        text: "Wird die EM Live verfolgt?",
        align: "center",
        style: {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#000" // Farbe des Titels
     }
    },
  series: [{
  name: "",
    data: [{
      x: 'ja, auf jeden Fall',
      y: 22
    }, {
      x: 'Eher ja',
      y: 24
    }, {
      x: 'Eher nein',
      y: 14
    }, {
      x: 'Nein, überhaupt nicht',
      y: 32
    }, {
      x: 'Weiss nicht/Keine Angabe',
      y: 7
    }]
  }],
  colors: ['#f2bd17', '#f05454', '#30475e', '#2b908f', '#77c04b'], // Farben der Balken
  tooltip: {
  theme: 'dark', // Theme des Tooltips
    y: {
      formatter: function (val) {
        return val + "%";
      },
      style: {
        fontSize: '12px',
        fontWeight: 'bold',
        color: 'white'
      }
    }
  },
  yaxis: {
    labels: {
      formatter: function (val) {
        return val + "%";
      },
    style: {
        colors: ['#000'], // Farbe der y-Achsen-Beschriftungen
        fontSize: '12px'
      }
    }
  }
};

const denken = new ApexCharts(document.querySelector("#denken"), denken_options);
denken.render();




//CHART Stehen zu EM

const stehen_options = {
  chart: {
    height: 380,
    width: 600,
    type: "line"
  },
  series: [
    {
      name: "Gesamt",
      type: "column",
      data: [32, 46, 11, 11]
    },
    {
      name: "Fußball-Interessierte",
      type: "column",
      data: [61, 30, 4, 6]
    }
  ],
  stroke: {
    width: [0, 4],
    curve: 'smooth',
    colors: ['#f2bd17', '#f05454'] // Farbe der Linien
  },
  title: {
    text: "Wie oft wird an die EM24 gedacht? (Am Tag)",
    align: "center",
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "white" // Farbe des Titels
    }
  },
  labels: [
    "01 Jan 2001",
    "02 Jan 2001",
    "03 Jan 2001",
    "04 Jan 2001"
  ],
  xaxis: {
    type: "datetime",
    labels: {
      style: {
        colors: ('white'), // Farbe der x-Achsen-Beschriftungen
        fontSize: '12px'
         }
    }
  },
  yaxis: [
    {
      title: {
        text: "Anteil der Befragten",
        style: {
          color: 'white' // Farbe des y-Achsen-Titels
        }
      },
      labels: {
        formatter: function (val) {
          return val + "%";
        },
        style: {
          colors: ['white'], // Farbe der y-Achsen-Beschriftungen
          fontSize: '12px'
        }
      }
    },
    {
      opposite: true,
      labels: {
        formatter: function (val) {
          return val + "%";
        },
        style: {
          colors: ['white'], // Farbe der y-Achsen-Beschriftungen (rechte Seite)
          fontSize: '12px'
        }
      }
    }
  ],
  tooltip: {
  enabled: false,
    theme: 'dark', // Theme des Tooltips
    y: {
      formatter: function (val) {
        return val + "%";
      },
      style: {
        fontSize: '12px',
        fontWeight: 'bold',
        color: 'white'
      }
    }
  },
  colors: ['#f2bd17', '#f05454'], // Farben der Balken
  dataLabels: {
    enabled: true,
    style: {
      colors: ['#000'], // Farbe der Datenbeschriftungen
      fontSize: '12px'
    }
  },
  legend: {
    labels: {
      colors: ['white'], // Farbe der Legendenbeschriftungen
      useSeriesColors: false
    }
  }
};

const stehen = new ApexCharts(document.querySelector("#stehen"), stehen_options);

stehen.render();

// CHART KLOKURVE

const klokurve_options = {
  series: [
    {
      name: 'Mit EM Spiel',
      data: [
        { x: new Date('2024-06-14T18:00:00').getTime(), y: 75 },  // Vor dem Spiel
        { x: new Date('2024-06-14T19:00:00').getTime(), y: 15 },  // Erste Halbzeit
        { x: new Date('2024-06-14T19:45:00').getTime(), y: 70 },  // Halbzeitpause
        { x: new Date('2024-06-14T20:30:00').getTime(), y: 8.5 }   // Zweite Halbzeit
      ],
      color: '#f2bd17' // Gelbe Farbe für "Mit EM Spiel"
    },
    {
      name: 'Ohne Spiel',
      data: [
        { x: new Date('2024-06-14T18:00:00').getTime(), y: 15 },  // Vor dem Spiel
        { x: new Date('2024-06-14T19:00:00').getTime(), y: 7.5 }, // Erste Halbzeit
        { x: new Date('2024-06-14T19:45:00').getTime(), y: 12.5 },// Halbzeitpause
        { x: new Date('2024-06-14T20:30:00').getTime(), y: 7.5 }   // Zweite Halbzeit
      ],
       color: '#ffffff' // Weiße Farbe für "Ohne Spiel"
    }
  ],
  chart: {
    id: 'realtime',
    height: 350,
    width: 600,
    type: 'line',
    animations: {
      enabled: false
    },
    toolbar: {
      show: false
    },
    zoom: {
      enabled: false
    }
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: 'smooth'
  },
  title: {
    text: 'Toilettennutzung Vergleich: Mit und ohne EM Spiel',
    align: 'center', // Titel mittig ausrichten
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "white" // Farbe des Titels
    }
  },
  markers: {
    size: 0
  },
  xaxis: {
    type: 'datetime',
    labels: {
      formatter: function(value, timestamp) {
        const date = new Date(timestamp);
        return `${date.getHours()}:${date.getMinutes().toString().padStart(2, '0')}`;
      },
      style: {
        colors: '#ffffff' // Weiße Textfarbe für die X-Achsenbeschriftungen
      }
    }
  },
  yaxis: {
    max: 100,
    labels: {
      style: {
        colors: '#ffffff' // Weiße Textfarbe für die Y-Achsenbeschriftungen
      }
    }
  },
  legend: {
    show: true,
    labels: {
      colors: '#ffffff' // Weiße Textfarbe für die Legende
    }
  },
  tooltip: {
    enabled: false
  }
};

const klokurve = new ApexCharts(document.querySelector("#klokurve"), klokurve_options);
klokurve.render();

// CHART verfolgen

 const verfolgen_options = {
  series: [10, 29, 30, 31],
  chart: {
    width: 380,
    type: 'donut'
  },
  colors: ['#f2bd17', '#f05454', '#6c757d', '#e76f51'],  // Farben hinzufügen
  labels: ['weiß nicht', 'nein', 'ja,wahrscheinlich', 'ja,sicher'],  // Labels hinzufügen
  dataLabels: {
    enabled: false
  },
  responsive: [{
    breakpoint: 480,
    options: {
      chart: {
        width: 300
      },
      legend: {
        show: false
      }
    }
  }],
  legend: {
    show: false,
    floating: false,
    fontSize: '7px',
    position: 'right', 
    offsetX: 0, // Offset X auf 0 setzen
    offsetY: 0, // Offset Y auf 0 setzen
    itemMargin: {
      vertical: 1  // Reduziert den vertikalen Abstand zwischen den Elementen in der Legende
    },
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
    text: "Wird Fußball im Fernsehen verfolgt?",
    align: "center",
    style: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#fff", // Farbe des Titels
      paddingTop: '0px',  // Padding-top auf 0 setzen
      marginTop: '0px'    // Margin-top auf 0 setzen
      }
     }
};

const verfolgen = new ApexCharts(document.querySelector("#verfolgen"), verfolgen_options);
verfolgen.render();




});


