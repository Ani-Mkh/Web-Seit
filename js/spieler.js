window.addEventListener('load', function () {


// CHART: Marktwert Spieler
  const dtmarktwert_options = {
    series: [{
      name: "Tore",
      data: [130, 120, 70, 70, 50, 40, 30, 30, 28,28,25,25,20,20,20,18,17,17,8]
    }],
    chart: {
      height: 350,
      width: 1000,
      type: "line",
      zoom: {
        enabled: false
      }
    },
    dataLabels: {
      enabled: false,
      style: {
        colors: ["#FFD700"] // Farbe der Datenbeschriftungen
      }
    },
    stroke: {
      curve: 'smooth',
      colors:  ["#FFD700"] // Farbe der Linie
    },
    markers: {
      size: 5,
      colors: ['#FFD700'], // Standardfarbe der Marker (Punkte auf der Linie)
      hover: {
        size: 7,
        colors: ['#000'] // Farbe der Marker beim Hover
      }
    },
    title: {
      text: 'Marktwert der deutschen Spieler für die Fußball-Europameisterschaft 2024 (in Millionen)',
      align: 'center',
      style: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#263238' // Farbe des Titels
      }
     },
    grid: {
      row: {
        colors: ['white'], // Hintergrundfarbe der Reihen im Raster
        opacity: 0.9
      }
    },
    xaxis: {
      categories: ['Florian Wirtz', 'Jamal Musiala', 'Leroy Sane', 'Kai Havertz', 'Joshua Kimmich', 'Nico Schlotterbek', 'Jonathan Tah', 'Maximilian Beier', 'Marc-Andre ter Stegen','Chris Führich','Antonio Rüdiger','Deniz Undav','Waldemar Anton','Benjamin Henrichs','David Raum','Robin Koch','Robert Andrich','Maximilian Mittelstädt','Thomas Müller'],
      labels: {
        style: {
          colors: ['#000000'], // Farbe der x-Achsen-Beschriftungen
          fontSize: '12px'
        }
       }
  },
  yaxis: {
    labels: {
      style: {
        colors: ['#000000'], // Farbe der y-Achsen-Beschriftungen
        fontSize: '12px'
      }
    }
  },
  tooltip: {
    theme: 'dark',
    y: {
      formatter: function (val) {
        return val + " Tore";
      },
      title: {
        formatter: function (seriesName) {
          return seriesName + ": ";
        }
      }
    },
    marker: {
      show: true,
      fillColors: ['#FFD700'] // Farbe des Markers im Tooltip
    }
  }
};



  const dtmarktwert = new ApexCharts(document.querySelector("#dtmarktwert"), dtmarktwert_options);
  dtmarktwert.render();
  
  
 
//CHART: Gesamtmarktwert


  const gesmarktwert_options = {
    chart: {
      height: 700,
      width: 1000,
      type: 'bar'
    },
    plotOptions: {
      bar: {
        horizontal: true,
        dataLabels: {
                position: 'top' // Position der Datenbeschriftungen
            }
      }
    },
    title: {
        text: "Gesamter Marktwert der Mannschaften bei der Fußball-Europameisterschaft 2024 (in Millionen)",
        align: "center",
         style: {
            fontSize: "20px",
            fontWeight: "bold",
            color: "white" // Farbe des Titels
        }
    },
    series: [{
      data: [{
        x: 'England',
        y: 1780
      }, {
        x: 'Frankreich',
        y: 1220
      }, {
      x: 'Portugal',
        y: 1040
      }, {
      x: 'Spanien',
        y: 1000
      }, {
      x: 'Deutschland',
        y: 898
      }, {
      x: 'Niederlande',
        y: 834
      }, {
      x: 'Italien',
        y: 727
      }, {
      x: 'Belgian',
        y: 611
         }, {
      x: 'Dänemark',
        y: 423
         }, {
      x: 'Türkei',
        y: 347.9
      }, {
      x: 'Kroatien',
        y: 332.7
        }, {
      x: 'Serbien',
        y: 312.8
        }, {
      x: 'Schweiz',
        y: 301
        }, {
      x: 'Österreich',
        y: 244.5
        }, {
      x: 'Polen',
        y: 225.9
        }, {
      x: 'Schottland',
        y: 212.55
        }, {
      x: 'Tschechien',
        y: 175.8
        }, {
      x: 'Ungarn',
        y: 164.65
        }, {
      x: 'Georgien',
        y: 159.3
        }, {
      x: 'Slowakei',
        y: 158.5
        }, {
      x: 'Slowenien',
        y: 140.9
        }, {
      x: 'Albanien',
        y: 114.3
      }, {
        x: 'Rumänien',
        y: 92.93
        }]
    }],
    colors: ['#f2bd17'], // Farbe der Balken
    dataLabels: {
        enabled: true,
        style: {
            colors: ['white'], // Farbe der Datenbeschriftungen
            fontSize: '12px'
        }
    },
    xaxis: {
        labels: {
            style: {
                colors: ['white'], // Farbe der x-Achsen-Beschriftungen
                fontSize: '12px'
            }
        }
    },
    yaxis: {
        labels: {
            style: {
                colors: Array(24).fill('white'), // Farbe der y-Achsen-Beschriftungen für jeden Eintrag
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



const gesmarktwert = new ApexCharts(document.querySelector("#gesmarktwert"), gesmarktwert_options);
gesmarktwert.render();

});


