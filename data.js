window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "11/12/2026 10:20 hs",
  "lastSyncMoment": "11/12/2026 12:18 hs",
  "lastUpdate": "11/12/2026 10:20 hs",
  "pureDayLabel": "Día Hábil Anterior (30/10/2026)",
  "monthLabel": "Mes en Curso Acumulado (Octubre 2026)",
  "targets": {
    "sla_paqar": 95,
    "fv_paqar": 90,
    "sla_pas": 95,
    "fv_pas": 90,
    "sla_expreso": 95,
    "fv_expreso": 90
  },
  "regionalKpis": {
    "mes_anterior": {
      "periodName": "Mes en Curso",
      "periodCode": "mes_anterior",
      "periodDetail": "Acumulado Octubre 2026",
      "totalVolume": 707107,
      "vencidos": 707107,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 707107,
        "paq_ar": 427949,
        "pas": 279158,
        "expreso": 26351
      },
      "sla_paqar": {
        "value": 97.23,
        "target": 95,
        "volume": 427949,
        "status": "ok",
        "delta": 2.23,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 98.41,
        "target": 95,
        "delta": 3.41,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 79.22,
        "target": 95,
        "volume": 26351,
        "status": "danger",
        "delta": -15.78
      },
      "fv_expreso": {
        "value": 89.09,
        "target": 90,
        "volume": 26351,
        "status": "warning",
        "delta": -0.91
      },
      "fv_paqar": {
        "value": 88.47,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -1.53
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 279158,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 279158,
        "status": "danger",
        "delta": -26.06
      },
      "fv_pas_final": {
        "value": 68.27,
        "target": 95,
        "status": "danger",
        "delta": -26.73
      }
    },
    "dia_puro": {
      "periodName": "Día Hábil Anterior",
      "periodCode": "dia_puro",
      "periodDetail": "30/10/2026 (Última jornada cerrada)",
      "totalVolume": 23138,
      "vencidos": 23138,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 23138,
        "paq_ar": 17311,
        "pas": 5827,
        "expreso": 1049
      },
      "sla_paqar": {
        "value": 97.48,
        "target": 95,
        "volume": 17311,
        "status": "ok",
        "delta": 2.48,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 98.65,
        "target": 95,
        "delta": 3.65,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 80.46,
        "target": 95,
        "volume": 1049,
        "status": "danger",
        "delta": -14.54
      },
      "fv_expreso": {
        "value": 91.67,
        "target": 90,
        "volume": 1049,
        "status": "ok",
        "delta": 1.67
      },
      "fv_paqar": {
        "value": 91.12,
        "target": 90,
        "volume": 24295,
        "status": "ok",
        "delta": 1.12
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 5827,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 5827,
        "status": "danger",
        "delta": -25.92
      },
      "fv_pas_final": {
        "value": 50.69,
        "target": 95,
        "status": "danger",
        "delta": -44.31
      }
    }
  },
  "nodes": [
    {
      "id": "NODO_BHI",
      "code": "BHI",
      "name": "Bahía Blanca",
      "city": "Bahía Blanca",
      "mes_anterior": {
        "sla_paqar": {
          "value": 95.96,
          "target": 95,
          "delta": 0.96,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 95.15,
              "target": 95,
              "volume": 70078
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.02,
              "target": 95,
              "volume": 63766
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.46,
              "target": 95,
              "volume": 72144
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 92.29,
              "target": 95,
              "volume": 73579
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 94.68,
              "target": 95,
              "volume": 73822
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.51,
              "target": 95,
              "volume": 75598
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.74,
              "target": 95,
              "volume": 75600
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.24,
              "target": 95,
              "volume": 71195
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 95.3,
              "target": 95,
              "volume": 71429
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.96,
              "target": 95,
              "volume": 69386
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.06,
              "target": 95,
              "volume": 27532
            }
          ],
          "volume": 69386
        },
        "fv_paqar": {
          "value": 89.34,
          "target": 90,
          "delta": -0.66,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.25,
              "target": 90,
              "volume": 37082
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 80.66,
              "target": 90,
              "volume": 33693
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 79.92,
              "target": 90,
              "volume": 36729
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 80.98,
              "target": 90,
              "volume": 38732
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 80.99,
              "target": 90,
              "volume": 39589
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 83,
              "target": 90,
              "volume": 40424
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 82.3,
              "target": 90,
              "volume": 41181
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 84.91,
              "target": 90,
              "volume": 39838
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 86.9,
              "target": 90,
              "volume": 40363
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 89.34,
              "target": 90,
              "volume": 39188
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 90.63,
              "target": 90,
              "volume": 15248
            }
          ],
          "volume": 69386
        },
        "sla_pas": {
          "value": 86.74,
          "target": 95,
          "delta": -8.26,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 83.84,
              "target": 95,
              "volume": 13478
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 74.39,
              "target": 95,
              "volume": 27662
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 82.24,
              "target": 95,
              "volume": 29093
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 68.37,
              "target": 95,
              "volume": 27836
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 77.62,
              "target": 95,
              "volume": 37300
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 84.31,
              "target": 95,
              "volume": 24604
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 84.35,
              "target": 95,
              "volume": 23319
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 86.92,
              "target": 95,
              "volume": 27440
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 88.17,
              "target": 95,
              "volume": 22586
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 80.66,
              "target": 95,
              "volume": 5717
            }
          ],
          "volume": 43157
        },
        "fv_pas": {
          "value": 67.04,
          "target": 90,
          "delta": -22.96,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 62.04,
              "target": 90,
              "volume": 13478
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 60.22,
              "target": 90,
              "volume": 27662
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 57.81,
              "target": 90,
              "volume": 29093
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 56.7,
              "target": 90,
              "volume": 27836
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 56.16,
              "target": 90,
              "volume": 37300
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 56.69,
              "target": 90,
              "volume": 24604
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 58.52,
              "target": 90,
              "volume": 23319
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 58.87,
              "target": 90,
              "volume": 27440
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 63.78,
              "target": 90,
              "volume": 22586
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 66.49,
              "target": 90,
              "volume": 5717
            }
          ],
          "volume": 43157
        },
        "sla_expreso": {
          "value": 59.29,
          "target": 95,
          "volume": 3193,
          "status": "danger",
          "delta": -35.71
        },
        "fv_expreso": {
          "value": 90.73,
          "target": 90,
          "volume": 3193,
          "status": "ok",
          "delta": 0.73
        },
        "volume": 112543,
        "q": {
          "total": 112543,
          "paq_ar": 69386,
          "pas": 43157,
          "expreso": 3193
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.19,
          "target": 95,
          "delta": 2.19,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 96.76,
              "target": 95,
              "volume": 3521
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 97.04,
              "target": 95,
              "volume": 4460
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 97.26,
              "target": 95,
              "volume": 4526
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 97.49,
              "target": 95,
              "volume": 3466
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 97.37,
              "target": 95,
              "volume": 3199
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 97.66,
              "target": 95,
              "volume": 3383
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 96.73,
              "target": 95,
              "volume": 3421
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 96.78,
              "target": 95,
              "volume": 2825
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 96.92,
              "target": 95,
              "volume": 2730
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 97.19,
              "target": 95,
              "volume": 2987
            }
          ],
          "volume": 2987
        },
        "fv_paqar": {
          "value": 92.91,
          "target": 90,
          "delta": 2.91,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 89.1,
              "target": 90,
              "volume": 3521
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 88.39,
              "target": 90,
              "volume": 4460
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 88.14,
              "target": 90,
              "volume": 4526
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 89.31,
              "target": 90,
              "volume": 3466
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 89.33,
              "target": 90,
              "volume": 3199
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 90.35,
              "target": 90,
              "volume": 3383
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 92.42,
              "target": 90,
              "volume": 3421
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 92.04,
              "target": 90,
              "volume": 2825
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 92.11,
              "target": 90,
              "volume": 2730
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 92.91,
              "target": 90,
              "volume": 2987
            }
          ],
          "volume": 2987
        },
        "sla_pas": {
          "value": 93.77,
          "target": 95,
          "delta": -1.23,
          "status": "warning",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 89.51,
              "target": 95,
              "volume": 810
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 75.19,
              "target": 95,
              "volume": 1085
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 84,
              "target": 95,
              "volume": 1064
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 86.84,
              "target": 95,
              "volume": 1090
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 73.84,
              "target": 95,
              "volume": 1075
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 79.86,
              "target": 95,
              "volume": 726
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 84.84,
              "target": 95,
              "volume": 772
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 79.77,
              "target": 95,
              "volume": 870
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 83.98,
              "target": 95,
              "volume": 1112
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 84.22,
              "target": 95,
              "volume": 1429
            }
          ],
          "volume": 1429
        },
        "fv_pas": {
          "value": 63.47,
          "target": 90,
          "delta": -26.53,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 67.69,
              "target": 90,
              "volume": 810
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 59.58,
              "target": 90,
              "volume": 1085
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 70.72,
              "target": 90,
              "volume": 1064
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 74.33,
              "target": 90,
              "volume": 1090
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 56.96,
              "target": 90,
              "volume": 1075
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 73.01,
              "target": 90,
              "volume": 726
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 74.76,
              "target": 90,
              "volume": 772
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 70.07,
              "target": 90,
              "volume": 870
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 75.3,
              "target": 90,
              "volume": 1112
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 68.77,
              "target": 90,
              "volume": 1429
            }
          ],
          "volume": 1429
        },
        "sla_expreso": {
          "value": 64.12,
          "target": 95,
          "volume": 131,
          "status": "danger",
          "delta": -30.88,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 72.96,
              "target": 95,
              "volume": 159
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 70,
              "target": 95,
              "volume": 110
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 58.65,
              "target": 95,
              "volume": 133
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 77.44,
              "target": 95,
              "volume": 164
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 74.34,
              "target": 95,
              "volume": 113
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 69.81,
              "target": 95,
              "volume": 106
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 69.92,
              "target": 95,
              "volume": 123
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 62.6,
              "target": 95,
              "volume": 131
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 73.01,
              "target": 95,
              "volume": 163
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 64.12,
              "target": 95,
              "volume": 131
            }
          ]
        },
        "fv_expreso": {
          "value": 91.21,
          "target": 90,
          "volume": 131,
          "status": "ok",
          "delta": 1.21,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 83.9,
              "target": 90,
              "volume": 159
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 72.88,
              "target": 90,
              "volume": 110
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 93.02,
              "target": 90,
              "volume": 133
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 89.47,
              "target": 90,
              "volume": 164
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 87.34,
              "target": 90,
              "volume": 113
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 93.85,
              "target": 90,
              "volume": 106
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 96.39,
              "target": 90,
              "volume": 123
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 89.16,
              "target": 90,
              "volume": 131
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 93.75,
              "target": 90,
              "volume": 163
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 91.21,
              "target": 90,
              "volume": 131
            }
          ]
        },
        "volume": 4416,
        "q": {
          "total": 4416,
          "paq_ar": 2987,
          "pas": 1429,
          "expreso": 131
        }
      }
    },
    {
      "id": "NODO_LPG",
      "code": "LPG",
      "name": "La Plata",
      "city": "La Plata",
      "mes_anterior": {
        "sla_paqar": {
          "value": 97.37,
          "target": 95,
          "delta": 2.37,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 96.46,
              "target": 95,
              "volume": 82461
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 95.85,
              "target": 95,
              "volume": 74197
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.15,
              "target": 95,
              "volume": 83466
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 90.08,
              "target": 95,
              "volume": 81715
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 95.99,
              "target": 95,
              "volume": 80758
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.22,
              "target": 95,
              "volume": 83953
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 97.17,
              "target": 95,
              "volume": 86097
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.44,
              "target": 95,
              "volume": 80773
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.2,
              "target": 95,
              "volume": 82730
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 97.37,
              "target": 95,
              "volume": 85428
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 96.95,
              "target": 95,
              "volume": 33660
            }
          ],
          "volume": 85428
        },
        "fv_paqar": {
          "value": 87.97,
          "target": 90,
          "delta": -2.03,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.91,
              "target": 90,
              "volume": 41857
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 81.89,
              "target": 90,
              "volume": 37312
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 81.48,
              "target": 90,
              "volume": 40756
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 77.5,
              "target": 90,
              "volume": 39350
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 79.57,
              "target": 90,
              "volume": 38893
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 81.81,
              "target": 90,
              "volume": 40357
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 81.8,
              "target": 90,
              "volume": 42126
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 81.89,
              "target": 90,
              "volume": 40273
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 85.9,
              "target": 90,
              "volume": 42326
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 87.97,
              "target": 90,
              "volume": 43599
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.36,
              "target": 90,
              "volume": 16372
            }
          ],
          "volume": 85428
        },
        "sla_pas": {
          "value": 95.85,
          "target": 95,
          "delta": 0.85,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 95.52,
              "target": 95,
              "volume": 28718
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 92.34,
              "target": 95,
              "volume": 48327
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 85.84,
              "target": 95,
              "volume": 52823
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 84.49,
              "target": 95,
              "volume": 50438
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 91.15,
              "target": 95,
              "volume": 58615
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 91.93,
              "target": 95,
              "volume": 38061
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 92.69,
              "target": 95,
              "volume": 37963
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 94.92,
              "target": 95,
              "volume": 44797
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.12,
              "target": 95,
              "volume": 34961
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 95.86,
              "target": 95,
              "volume": 9142
            }
          ],
          "volume": 70458
        },
        "fv_pas": {
          "value": 64.09,
          "target": 90,
          "delta": -25.91,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 58.97,
              "target": 90,
              "volume": 28718
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 56.97,
              "target": 90,
              "volume": 48327
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 53.44,
              "target": 90,
              "volume": 52823
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 54.41,
              "target": 90,
              "volume": 50438
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 52.97,
              "target": 90,
              "volume": 58615
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 53.7,
              "target": 90,
              "volume": 38061
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 54.79,
              "target": 90,
              "volume": 37963
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.36,
              "target": 90,
              "volume": 44797
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 62.76,
              "target": 90,
              "volume": 34961
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 63.98,
              "target": 90,
              "volume": 9142
            }
          ],
          "volume": 70458
        },
        "sla_expreso": {
          "value": 81.14,
          "target": 95,
          "volume": 5625,
          "status": "danger",
          "delta": -13.86
        },
        "fv_expreso": {
          "value": 90.94,
          "target": 90,
          "volume": 5625,
          "status": "ok",
          "delta": 0.94
        },
        "volume": 155886,
        "q": {
          "total": 155886,
          "paq_ar": 85428,
          "pas": 70458,
          "expreso": 5625
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.27,
          "target": 95,
          "delta": 2.27,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 96.13,
              "target": 95,
              "volume": 4186
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 97.8,
              "target": 95,
              "volume": 5769
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 97.64,
              "target": 95,
              "volume": 5941
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 97.59,
              "target": 95,
              "volume": 4355
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 97.41,
              "target": 95,
              "volume": 3898
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 98.05,
              "target": 95,
              "volume": 4312
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 98.01,
              "target": 95,
              "volume": 4275
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 97.52,
              "target": 95,
              "volume": 3473
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 96.83,
              "target": 95,
              "volume": 3528
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 97.27,
              "target": 95,
              "volume": 3264
            }
          ],
          "volume": 3264
        },
        "fv_paqar": {
          "value": 88.78,
          "target": 90,
          "delta": -1.22,
          "status": "warning",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 87.06,
              "target": 90,
              "volume": 4186
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 88.52,
              "target": 90,
              "volume": 5769
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 87.66,
              "target": 90,
              "volume": 5941
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 90.19,
              "target": 90,
              "volume": 4355
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 86.1,
              "target": 90,
              "volume": 3898
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 88.73,
              "target": 90,
              "volume": 4312
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 89.13,
              "target": 90,
              "volume": 4275
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 89.69,
              "target": 90,
              "volume": 3473
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 89.55,
              "target": 90,
              "volume": 3528
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 88.78,
              "target": 90,
              "volume": 3264
            }
          ],
          "volume": 3264
        },
        "sla_pas": {
          "value": 95.89,
          "target": 95,
          "delta": 0.89,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 93.94,
              "target": 95,
              "volume": 2271
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 91.86,
              "target": 95,
              "volume": 1931
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 90.95,
              "target": 95,
              "volume": 1620
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 88.77,
              "target": 95,
              "volume": 1712
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 90.14,
              "target": 95,
              "volume": 1250
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 86.35,
              "target": 95,
              "volume": 956
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 88.21,
              "target": 95,
              "volume": 890
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 86.99,
              "target": 95,
              "volume": 1581
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 90.88,
              "target": 95,
              "volume": 1885
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 93.08,
              "target": 95,
              "volume": 681
            }
          ],
          "volume": 681
        },
        "fv_pas": {
          "value": 56.53,
          "target": 90,
          "delta": -33.47,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 72.88,
              "target": 90,
              "volume": 2271
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 66.23,
              "target": 90,
              "volume": 1931
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 70.13,
              "target": 90,
              "volume": 1620
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 62.98,
              "target": 90,
              "volume": 1712
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 69.57,
              "target": 90,
              "volume": 1250
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 59.4,
              "target": 90,
              "volume": 956
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 73.21,
              "target": 90,
              "volume": 890
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 64.5,
              "target": 90,
              "volume": 1581
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 64.44,
              "target": 90,
              "volume": 1885
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 56.74,
              "target": 90,
              "volume": 681
            }
          ],
          "volume": 681
        },
        "sla_expreso": {
          "value": 83.69,
          "target": 95,
          "volume": 233,
          "status": "danger",
          "delta": -11.31,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 86.81,
              "target": 95,
              "volume": 364
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 83.27,
              "target": 95,
              "volume": 257
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 79.17,
              "target": 95,
              "volume": 264
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 82.75,
              "target": 95,
              "volume": 284
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 76.85,
              "target": 95,
              "volume": 216
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 87.39,
              "target": 95,
              "volume": 238
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 79.6,
              "target": 95,
              "volume": 201
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 81.82,
              "target": 95,
              "volume": 209
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 82.62,
              "target": 95,
              "volume": 305
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 83.69,
              "target": 95,
              "volume": 233
            }
          ]
        },
        "fv_expreso": {
          "value": 94.08,
          "target": 90,
          "volume": 233,
          "status": "ok",
          "delta": 4.08,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 91.63,
              "target": 90,
              "volume": 364
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 88.03,
              "target": 90,
              "volume": 257
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 92.59,
              "target": 90,
              "volume": 264
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 90.76,
              "target": 90,
              "volume": 284
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 85.12,
              "target": 90,
              "volume": 216
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 87.67,
              "target": 90,
              "volume": 238
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 90.71,
              "target": 90,
              "volume": 201
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 97.18,
              "target": 90,
              "volume": 209
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 92.38,
              "target": 90,
              "volume": 305
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 94.08,
              "target": 90,
              "volume": 233
            }
          ]
        },
        "volume": 3945,
        "q": {
          "total": 3945,
          "paq_ar": 3264,
          "pas": 681,
          "expreso": 233
        }
      }
    },
    {
      "id": "NODO_MDQ",
      "code": "MDQ",
      "name": "Mar del Plata",
      "city": "Mar del Plata",
      "mes_anterior": {
        "sla_paqar": {
          "value": 96.58,
          "target": 95,
          "delta": 1.58,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 94.84,
              "target": 95,
              "volume": 86454
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.13,
              "target": 95,
              "volume": 76300
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.36,
              "target": 95,
              "volume": 79685
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 95.28,
              "target": 95,
              "volume": 75540
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 95.68,
              "target": 95,
              "volume": 74998
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 96.73,
              "target": 95,
              "volume": 76436
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.92,
              "target": 95,
              "volume": 77506
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 97.15,
              "target": 95,
              "volume": 73811
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 96.6,
              "target": 95,
              "volume": 75153
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 96.58,
              "target": 95,
              "volume": 75025
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.45,
              "target": 95,
              "volume": 29144
            }
          ],
          "volume": 75025
        },
        "fv_paqar": {
          "value": 91.17,
          "target": 90,
          "delta": 1.17,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.52,
              "target": 90,
              "volume": 50785
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 81.55,
              "target": 90,
              "volume": 44561
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 80.47,
              "target": 90,
              "volume": 45545
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.95,
              "target": 90,
              "volume": 43427
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 82.08,
              "target": 90,
              "volume": 43578
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 84.09,
              "target": 90,
              "volume": 44326
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 84.12,
              "target": 90,
              "volume": 45418
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 85.86,
              "target": 90,
              "volume": 43806
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 90.8,
              "target": 90,
              "volume": 44866
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 91.17,
              "target": 90,
              "volume": 44875
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 88.56,
              "target": 90,
              "volume": 16768
            }
          ],
          "volume": 75025
        },
        "sla_pas": {
          "value": 89.18,
          "target": 95,
          "delta": -5.82,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 89.17,
              "target": 95,
              "volume": 19361
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 66.55,
              "target": 95,
              "volume": 49739
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 88.87,
              "target": 95,
              "volume": 49113
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 82.45,
              "target": 95,
              "volume": 45027
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 75.95,
              "target": 95,
              "volume": 52845
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 85.77,
              "target": 95,
              "volume": 34613
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 94.18,
              "target": 95,
              "volume": 31832
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 95.86,
              "target": 95,
              "volume": 38202
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 93.68,
              "target": 95,
              "volume": 30964
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 79.54,
              "target": 95,
              "volume": 8168
            }
          ],
          "volume": 59500
        },
        "fv_pas": {
          "value": 57.98,
          "target": 90,
          "delta": -32.02,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 60.55,
              "target": 90,
              "volume": 19361
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 52.05,
              "target": 90,
              "volume": 49739
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 44.92,
              "target": 90,
              "volume": 49113
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 49.07,
              "target": 90,
              "volume": 45027
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 48.33,
              "target": 90,
              "volume": 52845
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 48.14,
              "target": 90,
              "volume": 34613
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 48.86,
              "target": 90,
              "volume": 31832
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 49.5,
              "target": 90,
              "volume": 38202
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 55.59,
              "target": 90,
              "volume": 30964
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 59.12,
              "target": 90,
              "volume": 8168
            }
          ],
          "volume": 59500
        },
        "sla_expreso": {
          "value": 69.51,
          "target": 95,
          "volume": 4254,
          "status": "danger",
          "delta": -25.49
        },
        "fv_expreso": {
          "value": 88.7,
          "target": 90,
          "volume": 4254,
          "status": "warning",
          "delta": -1.3
        },
        "volume": 134525,
        "q": {
          "total": 134525,
          "paq_ar": 75025,
          "pas": 59500,
          "expreso": 4254
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.99,
          "target": 95,
          "delta": 1.99,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 95.86,
              "target": 95,
              "volume": 4247
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 96.06,
              "target": 95,
              "volume": 4699
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 97.07,
              "target": 95,
              "volume": 4922
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 97.41,
              "target": 95,
              "volume": 3663
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 98.19,
              "target": 95,
              "volume": 3545
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 97.61,
              "target": 95,
              "volume": 3723
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 96.81,
              "target": 95,
              "volume": 3578
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 97.19,
              "target": 95,
              "volume": 3064
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 97.11,
              "target": 95,
              "volume": 2874
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 96.99,
              "target": 95,
              "volume": 3224
            }
          ],
          "volume": 3224
        },
        "fv_paqar": {
          "value": 90.42,
          "target": 90,
          "delta": 0.42,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 91.71,
              "target": 90,
              "volume": 4247
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 90.8,
              "target": 90,
              "volume": 4699
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 90.62,
              "target": 90,
              "volume": 4922
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 91.77,
              "target": 90,
              "volume": 3663
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 92.65,
              "target": 90,
              "volume": 3545
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 91.33,
              "target": 90,
              "volume": 3723
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 91.24,
              "target": 90,
              "volume": 3578
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 93.2,
              "target": 90,
              "volume": 3064
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 91.25,
              "target": 90,
              "volume": 2874
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 90.42,
              "target": 90,
              "volume": 3224
            }
          ],
          "volume": 3224
        },
        "sla_pas": {
          "value": 94.99,
          "target": 95,
          "delta": -0.01,
          "status": "warning",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 86.9,
              "target": 95,
              "volume": 1743
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 93.75,
              "target": 95,
              "volume": 1989
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 84.95,
              "target": 95,
              "volume": 1648
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 92.25,
              "target": 95,
              "volume": 1527
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 90.02,
              "target": 95,
              "volume": 1359
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 89.38,
              "target": 95,
              "volume": 1076
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 87.03,
              "target": 95,
              "volume": 905
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 86.85,
              "target": 95,
              "volume": 753
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 84.89,
              "target": 95,
              "volume": 883
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 86.44,
              "target": 95,
              "volume": 1376
            }
          ],
          "volume": 1376
        },
        "fv_pas": {
          "value": 59.38,
          "target": 90,
          "delta": -30.62,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 63.52,
              "target": 90,
              "volume": 1743
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 70.53,
              "target": 90,
              "volume": 1989
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 60.02,
              "target": 90,
              "volume": 1648
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 60.04,
              "target": 90,
              "volume": 1527
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 64.1,
              "target": 90,
              "volume": 1359
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 60.36,
              "target": 90,
              "volume": 1076
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 63.38,
              "target": 90,
              "volume": 905
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 65.97,
              "target": 90,
              "volume": 753
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 58.16,
              "target": 90,
              "volume": 883
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 72.79,
              "target": 90,
              "volume": 1376
            }
          ],
          "volume": 1376
        },
        "sla_expreso": {
          "value": 69.23,
          "target": 95,
          "volume": 169,
          "status": "danger",
          "delta": -25.77,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 67.8,
              "target": 95,
              "volume": 236
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 75,
              "target": 95,
              "volume": 192
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 76.57,
              "target": 95,
              "volume": 175
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 80.08,
              "target": 95,
              "volume": 246
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 81.93,
              "target": 95,
              "volume": 166
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 78.44,
              "target": 95,
              "volume": 167
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 71.59,
              "target": 95,
              "volume": 176
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 72.62,
              "target": 95,
              "volume": 168
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 74.46,
              "target": 95,
              "volume": 231
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 69.23,
              "target": 95,
              "volume": 169
            }
          ]
        },
        "fv_expreso": {
          "value": 84.4,
          "target": 90,
          "volume": 169,
          "status": "danger",
          "delta": -5.6,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 87.67,
              "target": 90,
              "volume": 236
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 85,
              "target": 90,
              "volume": 192
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 86.89,
              "target": 90,
              "volume": 175
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 85.8,
              "target": 90,
              "volume": 246
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 87.83,
              "target": 90,
              "volume": 166
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 85.96,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 85.48,
              "target": 90,
              "volume": 176
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 85.59,
              "target": 90,
              "volume": 168
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 89.31,
              "target": 90,
              "volume": 231
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 84.4,
              "target": 90,
              "volume": 169
            }
          ]
        },
        "volume": 4600,
        "q": {
          "total": 4600,
          "paq_ar": 3224,
          "pas": 1376,
          "expreso": 169
        }
      }
    },
    {
      "id": "NODO_MER",
      "code": "MER",
      "name": "Mercedes",
      "city": "Mercedes",
      "mes_anterior": {
        "sla_paqar": {
          "value": 97.77,
          "target": 95,
          "delta": 2.77,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 95.8,
              "target": 95,
              "volume": 73117
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 97.29,
              "target": 95,
              "volume": 63166
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.99,
              "target": 95,
              "volume": 72545
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 97.59,
              "target": 95,
              "volume": 73657
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 97.63,
              "target": 95,
              "volume": 72489
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 98.02,
              "target": 95,
              "volume": 78437
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 98.09,
              "target": 95,
              "volume": 77541
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 98.38,
              "target": 95,
              "volume": 73128
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.8,
              "target": 95,
              "volume": 74260
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 97.77,
              "target": 95,
              "volume": 74312
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 97.78,
              "target": 95,
              "volume": 29676
            }
          ],
          "volume": 74312
        },
        "fv_paqar": {
          "value": 86.9,
          "target": 90,
          "delta": -3.1,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 80.25,
              "target": 90,
              "volume": 44335
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 82.04,
              "target": 90,
              "volume": 37469
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 81.07,
              "target": 90,
              "volume": 41694
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.56,
              "target": 90,
              "volume": 43359
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 80.54,
              "target": 90,
              "volume": 43639
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 80.45,
              "target": 90,
              "volume": 47178
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 81.87,
              "target": 90,
              "volume": 47241
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 83.35,
              "target": 90,
              "volume": 45784
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 85.7,
              "target": 90,
              "volume": 46657
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 86.9,
              "target": 90,
              "volume": 46992
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.91,
              "target": 90,
              "volume": 18495
            }
          ],
          "volume": 74312
        },
        "sla_pas": {
          "value": 93.59,
          "target": 95,
          "delta": -1.41,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 89.53,
              "target": 95,
              "volume": 17965
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 83.74,
              "target": 95,
              "volume": 32983
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 82.6,
              "target": 95,
              "volume": 36077
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 84.61,
              "target": 95,
              "volume": 34641
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 87.35,
              "target": 95,
              "volume": 38973
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 87.94,
              "target": 95,
              "volume": 25682
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 88.88,
              "target": 95,
              "volume": 26959
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 92.62,
              "target": 95,
              "volume": 32441
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 94.75,
              "target": 95,
              "volume": 25164
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 91.64,
              "target": 95,
              "volume": 6541
            }
          ],
          "volume": 48986
        },
        "fv_pas": {
          "value": 66.28,
          "target": 90,
          "delta": -23.72,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 59.05,
              "target": 90,
              "volume": 17965
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 57.27,
              "target": 90,
              "volume": 32983
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 55.24,
              "target": 90,
              "volume": 36077
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 55.86,
              "target": 90,
              "volume": 34641
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 55.72,
              "target": 90,
              "volume": 38973
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 56.88,
              "target": 90,
              "volume": 25682
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 58.94,
              "target": 90,
              "volume": 26959
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.72,
              "target": 90,
              "volume": 32441
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 62.02,
              "target": 90,
              "volume": 25164
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 69.97,
              "target": 90,
              "volume": 6541
            }
          ],
          "volume": 48986
        },
        "sla_expreso": {
          "value": 85.1,
          "target": 95,
          "volume": 4663,
          "status": "danger",
          "delta": -9.9
        },
        "fv_expreso": {
          "value": 88.17,
          "target": 90,
          "volume": 4663,
          "status": "warning",
          "delta": -1.83
        },
        "volume": 123298,
        "q": {
          "total": 123298,
          "paq_ar": 74312,
          "pas": 48986,
          "expreso": 4663
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.6,
          "target": 95,
          "delta": 2.6,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 95.44,
              "target": 95,
              "volume": 3687
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 98.06,
              "target": 95,
              "volume": 4791
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 98.86,
              "target": 95,
              "volume": 4898
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 97.33,
              "target": 95,
              "volume": 3705
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 98.42,
              "target": 95,
              "volume": 3351
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 98.7,
              "target": 95,
              "volume": 3690
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 98.69,
              "target": 95,
              "volume": 3746
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 98.3,
              "target": 95,
              "volume": 3119
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 97.75,
              "target": 95,
              "volume": 3112
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 97.6,
              "target": 95,
              "volume": 2878
            }
          ],
          "volume": 2878
        },
        "fv_paqar": {
          "value": 93.45,
          "target": 90,
          "delta": 3.45,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 85.6,
              "target": 90,
              "volume": 3687
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 85.78,
              "target": 90,
              "volume": 4791
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 87.71,
              "target": 90,
              "volume": 4898
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 87.58,
              "target": 90,
              "volume": 3705
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 89.3,
              "target": 90,
              "volume": 3351
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 89.41,
              "target": 90,
              "volume": 3690
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 90.37,
              "target": 90,
              "volume": 3746
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 90.28,
              "target": 90,
              "volume": 3119
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 90.79,
              "target": 90,
              "volume": 3112
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 93.45,
              "target": 90,
              "volume": 2878
            }
          ],
          "volume": 2878
        },
        "sla_pas": {
          "value": 98.54,
          "target": 95,
          "delta": 3.54,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 86.39,
              "target": 95,
              "volume": 1330
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 92.04,
              "target": 95,
              "volume": 1308
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 92.74,
              "target": 95,
              "volume": 1125
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 93.68,
              "target": 95,
              "volume": 1073
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 87.25,
              "target": 95,
              "volume": 1046
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 86.14,
              "target": 95,
              "volume": 900
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 87.5,
              "target": 95,
              "volume": 693
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 96.15,
              "target": 95,
              "volume": 731
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 97.13,
              "target": 95,
              "volume": 929
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 98.01,
              "target": 95,
              "volume": 1232
            }
          ],
          "volume": 1232
        },
        "fv_pas": {
          "value": 68.91,
          "target": 90,
          "delta": -21.09,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 69.96,
              "target": 90,
              "volume": 1330
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 64.86,
              "target": 90,
              "volume": 1308
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 73.83,
              "target": 90,
              "volume": 1125
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 69.57,
              "target": 90,
              "volume": 1073
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 71.84,
              "target": 90,
              "volume": 1046
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 75.64,
              "target": 90,
              "volume": 900
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 63.31,
              "target": 90,
              "volume": 693
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 75.7,
              "target": 90,
              "volume": 731
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 63.85,
              "target": 90,
              "volume": 929
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 66.99,
              "target": 90,
              "volume": 1232
            }
          ],
          "volume": 1232
        },
        "sla_expreso": {
          "value": 85.03,
          "target": 95,
          "volume": 167,
          "status": "danger",
          "delta": -9.97,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 83.82,
              "target": 95,
              "volume": 272
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 87.68,
              "target": 95,
              "volume": 203
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 88.76,
              "target": 95,
              "volume": 178
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 91.14,
              "target": 95,
              "volume": 271
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 83.23,
              "target": 95,
              "volume": 167
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 91.28,
              "target": 95,
              "volume": 195
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 94.3,
              "target": 95,
              "volume": 193
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 89.53,
              "target": 95,
              "volume": 172
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 88.64,
              "target": 95,
              "volume": 273
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 85.03,
              "target": 95,
              "volume": 167
            }
          ]
        },
        "fv_expreso": {
          "value": 93.22,
          "target": 90,
          "volume": 167,
          "status": "ok",
          "delta": 3.22,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 87.5,
              "target": 90,
              "volume": 272
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 80.3,
              "target": 90,
              "volume": 203
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 92.11,
              "target": 90,
              "volume": 178
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 89.69,
              "target": 90,
              "volume": 271
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 88.33,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 92.2,
              "target": 90,
              "volume": 195
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 91.67,
              "target": 90,
              "volume": 193
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 95.87,
              "target": 90,
              "volume": 172
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 92.39,
              "target": 90,
              "volume": 273
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 93.22,
              "target": 90,
              "volume": 167
            }
          ]
        },
        "volume": 4110,
        "q": {
          "total": 4110,
          "paq_ar": 2878,
          "pas": 1232,
          "expreso": 167
        }
      }
    },
    {
      "id": "NODO_PER",
      "code": "PER",
      "name": "Pergamino",
      "city": "Pergamino",
      "mes_anterior": {
        "sla_paqar": {
          "value": 98.31,
          "target": 95,
          "delta": 3.31,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 94.31,
              "target": 95,
              "volume": 79043
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 97.31,
              "target": 95,
              "volume": 71127
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 97.76,
              "target": 95,
              "volume": 80807
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 97.6,
              "target": 95,
              "volume": 81807
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 97.7,
              "target": 95,
              "volume": 83557
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 98.18,
              "target": 95,
              "volume": 88394
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 98.04,
              "target": 95,
              "volume": 84967
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 98.47,
              "target": 95,
              "volume": 84234
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 98.5,
              "target": 95,
              "volume": 88340
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 98.31,
              "target": 95,
              "volume": 90547
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 98,
              "target": 95,
              "volume": 34843
            }
          ],
          "volume": 90547
        },
        "fv_paqar": {
          "value": 89.28,
          "target": 90,
          "delta": -0.72,
          "status": "warning",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 74.85,
              "target": 90,
              "volume": 53260
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 80.92,
              "target": 90,
              "volume": 47614
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 79.58,
              "target": 90,
              "volume": 54241
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 81.18,
              "target": 90,
              "volume": 54133
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 86.21,
              "target": 90,
              "volume": 55284
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 86.41,
              "target": 90,
              "volume": 58303
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 86.35,
              "target": 90,
              "volume": 55886
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 86.46,
              "target": 90,
              "volume": 57251
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 87.4,
              "target": 90,
              "volume": 60287
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 89.28,
              "target": 90,
              "volume": 61938
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 89.61,
              "target": 90,
              "volume": 23390
            }
          ],
          "volume": 90547
        },
        "sla_pas": {
          "value": 95.98,
          "target": 95,
          "delta": 0.98,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 92.41,
              "target": 95,
              "volume": 20292
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 87.19,
              "target": 95,
              "volume": 35806
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 91.3,
              "target": 95,
              "volume": 40976
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 90.68,
              "target": 95,
              "volume": 38936
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 91.54,
              "target": 95,
              "volume": 42446
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 94.72,
              "target": 95,
              "volume": 29162
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 94.88,
              "target": 95,
              "volume": 25961
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 92.62,
              "target": 95,
              "volume": 34632
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 95.73,
              "target": 95,
              "volume": 28969
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 95.34,
              "target": 95,
              "volume": 6517
            }
          ],
          "volume": 54625
        },
        "fv_pas": {
          "value": 63.97,
          "target": 90,
          "delta": -26.03,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 60.37,
              "target": 90,
              "volume": 20292
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 58.42,
              "target": 90,
              "volume": 35806
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 57.59,
              "target": 90,
              "volume": 40976
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 59.79,
              "target": 90,
              "volume": 38936
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 57.71,
              "target": 90,
              "volume": 42446
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 59.56,
              "target": 90,
              "volume": 29162
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 59.69,
              "target": 90,
              "volume": 25961
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 60.63,
              "target": 90,
              "volume": 34632
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 63.14,
              "target": 90,
              "volume": 28969
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 61.29,
              "target": 90,
              "volume": 6517
            }
          ],
          "volume": 54625
        },
        "sla_expreso": {
          "value": 90.66,
          "target": 95,
          "volume": 7556,
          "status": "danger",
          "delta": -4.34
        },
        "fv_expreso": {
          "value": 88.61,
          "target": 90,
          "volume": 7556,
          "status": "warning",
          "delta": -1.39
        },
        "volume": 145172,
        "q": {
          "total": 145172,
          "paq_ar": 90547,
          "pas": 54625,
          "expreso": 7556
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 98.41,
          "target": 95,
          "delta": 3.41,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 97.23,
              "target": 95,
              "volume": 4729
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 96.78,
              "target": 95,
              "volume": 5723
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 97.13,
              "target": 95,
              "volume": 5812
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 97.89,
              "target": 95,
              "volume": 4590
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 98.53,
              "target": 95,
              "volume": 4148
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 98.53,
              "target": 95,
              "volume": 4546
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 98.16,
              "target": 95,
              "volume": 4519
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 98.28,
              "target": 95,
              "volume": 3833
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 98.17,
              "target": 95,
              "volume": 3830
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 98.41,
              "target": 95,
              "volume": 3588
            }
          ],
          "volume": 3588
        },
        "fv_paqar": {
          "value": 91.86,
          "target": 90,
          "delta": 1.86,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 89.59,
              "target": 90,
              "volume": 4729
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 88.54,
              "target": 90,
              "volume": 5723
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 86.78,
              "target": 90,
              "volume": 5812
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 88.82,
              "target": 90,
              "volume": 4590
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 88.88,
              "target": 90,
              "volume": 4148
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 90.27,
              "target": 90,
              "volume": 4546
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 90.85,
              "target": 90,
              "volume": 4519
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 91.38,
              "target": 90,
              "volume": 3833
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 92.36,
              "target": 90,
              "volume": 3830
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 91.86,
              "target": 90,
              "volume": 3588
            }
          ],
          "volume": 3588
        },
        "sla_pas": {
          "value": 98.59,
          "target": 95,
          "delta": 3.59,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 93.17,
              "target": 95,
              "volume": 1699
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 92.2,
              "target": 95,
              "volume": 1521
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 95.15,
              "target": 95,
              "volume": 1189
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 92.79,
              "target": 95,
              "volume": 1145
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 88.35,
              "target": 95,
              "volume": 984
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 88.73,
              "target": 95,
              "volume": 639
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 92.97,
              "target": 95,
              "volume": 778
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 95.14,
              "target": 95,
              "volume": 733
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 95.81,
              "target": 95,
              "volume": 1108
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 96.13,
              "target": 95,
              "volume": 1070
            }
          ],
          "volume": 1070
        },
        "fv_pas": {
          "value": 66.54,
          "target": 90,
          "delta": -23.46,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 73.67,
              "target": 90,
              "volume": 1699
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 72.89,
              "target": 90,
              "volume": 1521
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 70.55,
              "target": 90,
              "volume": 1189
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 64.81,
              "target": 90,
              "volume": 1145
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 71.04,
              "target": 90,
              "volume": 984
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 72.88,
              "target": 90,
              "volume": 639
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 68.33,
              "target": 90,
              "volume": 778
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 73.91,
              "target": 90,
              "volume": 733
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 70.46,
              "target": 90,
              "volume": 1108
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 76.14,
              "target": 90,
              "volume": 1070
            }
          ],
          "volume": 1070
        },
        "sla_expreso": {
          "value": 91.45,
          "target": 95,
          "volume": 304,
          "status": "danger",
          "delta": -3.55,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 89.8,
              "target": 95,
              "volume": 490
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 89.42,
              "target": 95,
              "volume": 359
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 87.5,
              "target": 95,
              "volume": 304
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 89.15,
              "target": 95,
              "volume": 433
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 94.29,
              "target": 95,
              "volume": 315
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 92.63,
              "target": 95,
              "volume": 312
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 94.33,
              "target": 95,
              "volume": 300
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 91.01,
              "target": 95,
              "volume": 278
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 91.61,
              "target": 95,
              "volume": 429
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 91.45,
              "target": 95,
              "volume": 304
            }
          ]
        },
        "fv_expreso": {
          "value": 91.96,
          "target": 90,
          "volume": 304,
          "status": "ok",
          "delta": 1.96,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 87.1,
              "target": 90,
              "volume": 490
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 89.08,
              "target": 90,
              "volume": 359
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 86.36,
              "target": 90,
              "volume": 304
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 91.64,
              "target": 90,
              "volume": 433
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 85.57,
              "target": 90,
              "volume": 315
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 88.74,
              "target": 90,
              "volume": 312
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 89.29,
              "target": 90,
              "volume": 300
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 90.81,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 91.5,
              "target": 90,
              "volume": 429
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 91.96,
              "target": 90,
              "volume": 304
            }
          ]
        },
        "volume": 4658,
        "q": {
          "total": 4658,
          "paq_ar": 3588,
          "pas": 1070,
          "expreso": 304
        }
      }
    },
    {
      "id": "NODO_RSA",
      "code": "RSA",
      "name": "Santa Rosa",
      "city": "Santa Rosa",
      "mes_anterior": {
        "sla_paqar": {
          "value": 96.75,
          "target": 95,
          "delta": 1.75,
          "status": "ok",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 96.88,
              "target": 95,
              "volume": 32797
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 96.94,
              "target": 95,
              "volume": 30089
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 96.95,
              "target": 95,
              "volume": 35374
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 96.69,
              "target": 95,
              "volume": 34410
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 96.79,
              "target": 95,
              "volume": 34903
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 97.24,
              "target": 95,
              "volume": 37580
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 96.86,
              "target": 95,
              "volume": 37351
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 96.84,
              "target": 95,
              "volume": 33782
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 97.1,
              "target": 95,
              "volume": 33721
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 96.75,
              "target": 95,
              "volume": 33251
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 96.81,
              "target": 95,
              "volume": 15040
            }
          ],
          "volume": 33251
        },
        "fv_paqar": {
          "value": 83.14,
          "target": 90,
          "delta": -6.86,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": 72.99,
              "target": 90,
              "volume": 18286
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 71.9,
              "target": 90,
              "volume": 16079
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 60.69,
              "target": 90,
              "volume": 18268
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 71.94,
              "target": 90,
              "volume": 18397
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 71.03,
              "target": 90,
              "volume": 18946
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 79.99,
              "target": 90,
              "volume": 20767
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 79.43,
              "target": 90,
              "volume": 21389
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 80.87,
              "target": 90,
              "volume": 20029
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 82.7,
              "target": 90,
              "volume": 20678
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 83.14,
              "target": 90,
              "volume": 20420
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 86.32,
              "target": 90,
              "volume": 8978
            }
          ],
          "volume": 33251
        },
        "sla_pas": {
          "value": 78.45,
          "target": 95,
          "delta": -16.55,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 95,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 75.54,
              "target": 95,
              "volume": 827
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 55.1,
              "target": 95,
              "volume": 1942
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 73.42,
              "target": 95,
              "volume": 1411
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 70.74,
              "target": 95,
              "volume": 1604
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 80.46,
              "target": 95,
              "volume": 1605
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 67.88,
              "target": 95,
              "volume": 1455
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 76.2,
              "target": 95,
              "volume": 1548
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 74.67,
              "target": 95,
              "volume": 1350
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 78.21,
              "target": 95,
              "volume": 1455
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 70,
              "target": 95,
              "volume": 360
            }
          ],
          "volume": 2432
        },
        "fv_pas": {
          "value": 63.32,
          "target": 90,
          "delta": -26.68,
          "status": "danger",
          "series": [
            {
              "dateLabel": "Ene",
              "isoDate": "2026-01-01",
              "value": null,
              "target": 90,
              "volume": 0
            },
            {
              "dateLabel": "Feb",
              "isoDate": "2026-02-01",
              "value": 58.77,
              "target": 90,
              "volume": 827
            },
            {
              "dateLabel": "Mar",
              "isoDate": "2026-03-01",
              "value": 51.54,
              "target": 90,
              "volume": 1942
            },
            {
              "dateLabel": "Abr",
              "isoDate": "2026-04-01",
              "value": 59.46,
              "target": 90,
              "volume": 1411
            },
            {
              "dateLabel": "May",
              "isoDate": "2026-05-01",
              "value": 62.16,
              "target": 90,
              "volume": 1604
            },
            {
              "dateLabel": "Jun",
              "isoDate": "2026-06-01",
              "value": 59.88,
              "target": 90,
              "volume": 1605
            },
            {
              "dateLabel": "Jul",
              "isoDate": "2026-07-01",
              "value": 61.44,
              "target": 90,
              "volume": 1455
            },
            {
              "dateLabel": "Ago",
              "isoDate": "2026-08-01",
              "value": 62.92,
              "target": 90,
              "volume": 1548
            },
            {
              "dateLabel": "Sep",
              "isoDate": "2026-09-01",
              "value": 56.89,
              "target": 90,
              "volume": 1350
            },
            {
              "dateLabel": "Oct",
              "isoDate": "2026-10-01",
              "value": 60.55,
              "target": 90,
              "volume": 1455
            },
            {
              "dateLabel": "Nov",
              "isoDate": "2026-11-01",
              "value": 70.56,
              "target": 90,
              "volume": 360
            }
          ],
          "volume": 2432
        },
        "sla_expreso": {
          "value": 60.75,
          "target": 95,
          "volume": 1060,
          "status": "danger",
          "delta": -34.25
        },
        "fv_expreso": {
          "value": 83.44,
          "target": 90,
          "volume": 1060,
          "status": "danger",
          "delta": -6.56
        },
        "volume": 35683,
        "q": {
          "total": 35683,
          "paq_ar": 33251,
          "pas": 2432,
          "expreso": 1060
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.08,
          "target": 95,
          "delta": 2.08,
          "status": "ok",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 96.14,
              "target": 95,
              "volume": 1608
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 97.15,
              "target": 95,
              "volume": 2144
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 96.5,
              "target": 95,
              "volume": 2083
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 95.93,
              "target": 95,
              "volume": 1547
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 96.37,
              "target": 95,
              "volume": 1489
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 97.07,
              "target": 95,
              "volume": 1671
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 97.61,
              "target": 95,
              "volume": 1755
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 96.85,
              "target": 95,
              "volume": 1493
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 96.18,
              "target": 95,
              "volume": 1310
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 97.08,
              "target": 95,
              "volume": 1370
            }
          ],
          "volume": 1370
        },
        "fv_paqar": {
          "value": 86.22,
          "target": 90,
          "delta": -3.78,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 85.75,
              "target": 90,
              "volume": 1608
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 84.29,
              "target": 90,
              "volume": 2144
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 81.16,
              "target": 90,
              "volume": 2083
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 82.81,
              "target": 90,
              "volume": 1547
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 84.8,
              "target": 90,
              "volume": 1489
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 84.4,
              "target": 90,
              "volume": 1671
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 83.59,
              "target": 90,
              "volume": 1755
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 86.65,
              "target": 90,
              "volume": 1493
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 89.15,
              "target": 90,
              "volume": 1310
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 86.22,
              "target": 90,
              "volume": 1370
            }
          ],
          "volume": 1370
        },
        "sla_pas": {
          "value": 82.05,
          "target": 95,
          "delta": -12.95,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 73.58,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 62.13,
              "target": 95,
              "volume": 31
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 82.39,
              "target": 95,
              "volume": 61
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 98.44,
              "target": 95,
              "volume": 69
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 91.32,
              "target": 95,
              "volume": 91
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 85.04,
              "target": 95,
              "volume": 84
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 87.33,
              "target": 95,
              "volume": 109
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 74.3,
              "target": 95,
              "volume": 183
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 55.15,
              "target": 95,
              "volume": 52
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 90.25,
              "target": 95,
              "volume": 39
            }
          ],
          "volume": 39
        },
        "fv_pas": {
          "value": 56.41,
          "target": 90,
          "delta": -33.59,
          "status": "danger",
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 63.8,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 55.93,
              "target": 90,
              "volume": 31
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 58.72,
              "target": 90,
              "volume": 61
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 73.06,
              "target": 90,
              "volume": 69
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 54.42,
              "target": 90,
              "volume": 91
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 80.71,
              "target": 90,
              "volume": 84
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 64.4,
              "target": 90,
              "volume": 109
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 69.58,
              "target": 90,
              "volume": 183
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 46.44,
              "target": 90,
              "volume": 52
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 54.12,
              "target": 90,
              "volume": 39
            }
          ],
          "volume": 39
        },
        "sla_expreso": {
          "value": 62.22,
          "target": 95,
          "volume": 45,
          "status": "danger",
          "delta": -32.78,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 66.1,
              "target": 95,
              "volume": 59
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 68.89,
              "target": 95,
              "volume": 45
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 54.17,
              "target": 95,
              "volume": 48
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 63.46,
              "target": 95,
              "volume": 52
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 58.97,
              "target": 95,
              "volume": 39
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 70,
              "target": 95,
              "volume": 40
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 48.57,
              "target": 95,
              "volume": 35
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 59.52,
              "target": 95,
              "volume": 42
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 75.36,
              "target": 95,
              "volume": 69
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 62.22,
              "target": 95,
              "volume": 45
            }
          ]
        },
        "fv_expreso": {
          "value": 100,
          "target": 90,
          "volume": 45,
          "status": "ok",
          "delta": 10,
          "series": [
            {
              "dateLabel": "19 Oct",
              "isoDate": "2026-10-19",
              "value": 92.59,
              "target": 90,
              "volume": 59
            },
            {
              "dateLabel": "20 Oct",
              "isoDate": "2026-10-20",
              "value": 72.73,
              "target": 90,
              "volume": 45
            },
            {
              "dateLabel": "21 Oct",
              "isoDate": "2026-10-21",
              "value": 78.57,
              "target": 90,
              "volume": 48
            },
            {
              "dateLabel": "22 Oct",
              "isoDate": "2026-10-22",
              "value": 87.88,
              "target": 90,
              "volume": 52
            },
            {
              "dateLabel": "23 Oct",
              "isoDate": "2026-10-23",
              "value": 94.44,
              "target": 90,
              "volume": 39
            },
            {
              "dateLabel": "26 Oct",
              "isoDate": "2026-10-26",
              "value": 72.73,
              "target": 90,
              "volume": 40
            },
            {
              "dateLabel": "27 Oct",
              "isoDate": "2026-10-27",
              "value": 80.95,
              "target": 90,
              "volume": 35
            },
            {
              "dateLabel": "28 Oct",
              "isoDate": "2026-10-28",
              "value": 82.61,
              "target": 90,
              "volume": 42
            },
            {
              "dateLabel": "29 Oct",
              "isoDate": "2026-10-29",
              "value": 83.72,
              "target": 90,
              "volume": 69
            },
            {
              "dateLabel": "30 Oct",
              "isoDate": "2026-10-30",
              "value": 100,
              "target": 90,
              "volume": 45
            }
          ]
        },
        "volume": 1409,
        "q": {
          "total": 1409,
          "paq_ar": 1370,
          "pas": 39,
          "expreso": 45
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "19 Oct",
          96.3,
          21978
        ],
        [
          "20 Oct",
          97.17,
          27586
        ],
        [
          "21 Oct",
          97.5,
          28182
        ],
        [
          "22 Oct",
          97.44,
          21326
        ],
        [
          "23 Oct",
          97.88,
          19630
        ],
        [
          "26 Oct",
          98.05,
          21325
        ],
        [
          "27 Oct",
          97.72,
          21294
        ],
        [
          "28 Oct",
          97.59,
          17807
        ],
        [
          "29 Oct",
          97.3,
          17384
        ],
        [
          "30 Oct",
          97.48,
          17311
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          95.43,
          423950
        ],
        [
          "Feb",
          96.54,
          378645
        ],
        [
          "Mar",
          97.13,
          424021
        ],
        [
          "Abr",
          94.72,
          420708
        ],
        [
          "May",
          96.39,
          420527
        ],
        [
          "Jun",
          97.52,
          440398
        ],
        [
          "Jul",
          97.36,
          439062
        ],
        [
          "Ago",
          97.68,
          416923
        ],
        [
          "Sep",
          97.1,
          425633
        ],
        [
          "Oct",
          97.23,
          427949
        ],
        [
          "Nov",
          97.4,
          169895
        ]
      ]
    },
    "fvPaq": {
      "Último día operativo": [
        [
          "19 Oct",
          88.54,
          21978
        ],
        [
          "20 Oct",
          88.03,
          27586
        ],
        [
          "21 Oct",
          87.57,
          28182
        ],
        [
          "22 Oct",
          88.95,
          21326
        ],
        [
          "23 Oct",
          88.94,
          19630
        ],
        [
          "26 Oct",
          89.58,
          21325
        ],
        [
          "27 Oct",
          90.14,
          21294
        ],
        [
          "28 Oct",
          90.91,
          17807
        ],
        [
          "29 Oct",
          91.11,
          17384
        ],
        [
          "30 Oct",
          91.12,
          17311
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          78.71,
          245605
        ],
        [
          "Feb",
          80.7,
          216728
        ],
        [
          "Mar",
          78.94,
          237233
        ],
        [
          "Abr",
          80.03,
          237398
        ],
        [
          "May",
          81.29,
          239929
        ],
        [
          "Jun",
          83.07,
          251355
        ],
        [
          "Jul",
          83.11,
          253241
        ],
        [
          "Ago",
          84.33,
          246981
        ],
        [
          "Sep",
          87,
          255177
        ],
        [
          "Oct",
          88.47,
          257012
        ],
        [
          "Nov",
          89.31,
          99251
        ]
      ]
    },
    "slaPas": {
      "Último día operativo": [
        [
          "19 Oct",
          93.9,
          7906
        ],
        [
          "20 Oct",
          92.65,
          7865
        ],
        [
          "21 Oct",
          93.71,
          6707
        ],
        [
          "22 Oct",
          93.57,
          6616
        ],
        [
          "23 Oct",
          91.75,
          5805
        ],
        [
          "26 Oct",
          91.78,
          4381
        ],
        [
          "27 Oct",
          92.65,
          4147
        ],
        [
          "28 Oct",
          91.58,
          4851
        ],
        [
          "29 Oct",
          95.36,
          5969
        ],
        [
          "30 Oct",
          96.12,
          5827
        ]
      ],
      "Mes en curso": [
        [
          "Feb",
          90.87,
          100641
        ],
        [
          "Mar",
          80.52,
          196459
        ],
        [
          "Abr",
          86.48,
          209493
        ],
        [
          "May",
          82.89,
          198482
        ],
        [
          "Jun",
          84.86,
          231784
        ],
        [
          "Jul",
          88.95,
          153577
        ],
        [
          "Ago",
          91.21,
          147582
        ],
        [
          "Sep",
          92.88,
          178862
        ],
        [
          "Oct",
          93.61,
          144099
        ],
        [
          "Nov",
          88.7,
          36445
        ]
      ]
    },
    "fvPas": {
      "Último día operativo": [
        [
          "19 Oct",
          63.14,
          7906
        ],
        [
          "20 Oct",
          63.33,
          7865
        ],
        [
          "21 Oct",
          66.72,
          6707
        ],
        [
          "22 Oct",
          65.92,
          6616
        ],
        [
          "23 Oct",
          63.86,
          5805
        ],
        [
          "26 Oct",
          61.9,
          4381
        ],
        [
          "27 Oct",
          63.35,
          4147
        ],
        [
          "28 Oct",
          64.15,
          4851
        ],
        [
          "29 Oct",
          64.05,
          5969
        ],
        [
          "30 Oct",
          63.36,
          5827
        ]
      ],
      "Mes en curso": [
        [
          "Feb",
          59.98,
          100641
        ],
        [
          "Mar",
          56.44,
          196459
        ],
        [
          "Abr",
          53.21,
          209493
        ],
        [
          "May",
          54.89,
          198482
        ],
        [
          "Jun",
          53.8,
          231784
        ],
        [
          "Jul",
          54.64,
          153577
        ],
        [
          "Ago",
          55.8,
          147582
        ],
        [
          "Sep",
          56.18,
          178862
        ],
        [
          "Oct",
          61.3,
          144099
        ],
        [
          "Nov",
          63.94,
          36445
        ]
      ]
    },
    "slaExpreso": {
      "Último día operativo": [
        [
          "19 Oct",
          82.22,
          1580
        ],
        [
          "20 Oct",
          82.76,
          1166
        ],
        [
          "21 Oct",
          79.04,
          1102
        ],
        [
          "22 Oct",
          84.48,
          1450
        ],
        [
          "23 Oct",
          83.17,
          1016
        ],
        [
          "26 Oct",
          85.82,
          1058
        ],
        [
          "27 Oct",
          83.07,
          1028
        ],
        [
          "28 Oct",
          80.7,
          1000
        ],
        [
          "29 Oct",
          83.67,
          1470
        ],
        [
          "30 Oct",
          80.46,
          1049
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          68.42,
          22762
        ],
        [
          "Feb",
          76.05,
          20709
        ],
        [
          "Mar",
          78.25,
          22013
        ],
        [
          "Abr",
          69.36,
          20097
        ],
        [
          "May",
          75.01,
          21991
        ],
        [
          "Jun",
          78.55,
          24223
        ],
        [
          "Jul",
          78.36,
          24184
        ],
        [
          "Ago",
          79.37,
          22767
        ],
        [
          "Sep",
          76.26,
          23169
        ],
        [
          "Oct",
          79.22,
          26351
        ],
        [
          "Nov",
          78.99,
          9242
        ]
      ]
    },
    "fvExpreso": {
      "Último día operativo": [
        [
          "19 Oct",
          88.04,
          1580
        ],
        [
          "20 Oct",
          84.66,
          1166
        ],
        [
          "21 Oct",
          89.3,
          1102
        ],
        [
          "22 Oct",
          89.75,
          1450
        ],
        [
          "23 Oct",
          86.86,
          1016
        ],
        [
          "26 Oct",
          88.73,
          1058
        ],
        [
          "27 Oct",
          89.97,
          1028
        ],
        [
          "28 Oct",
          91.67,
          1000
        ],
        [
          "29 Oct",
          91.46,
          1470
        ],
        [
          "30 Oct",
          91.67,
          1049
        ]
      ],
      "Mes en curso": [
        [
          "Ene",
          82.25,
          16149
        ],
        [
          "Feb",
          82.81,
          14704
        ],
        [
          "Mar",
          81.31,
          15080
        ],
        [
          "Abr",
          81.63,
          13329
        ],
        [
          "May",
          82.33,
          14459
        ],
        [
          "Jun",
          84.92,
          16417
        ],
        [
          "Jul",
          85.36,
          16370
        ],
        [
          "Ago",
          85.79,
          15352
        ],
        [
          "Sep",
          88.54,
          15575
        ],
        [
          "Oct",
          89.09,
          17520
        ],
        [
          "Nov",
          87.25,
          5562
        ]
      ]
    }
  },
  "extraKpis": {
    "lt_clasico": {
      "latest": 2.97,
      "prev": 2.86,
      "delta": 0.11,
      "series": [
        [
          "Ago",
          2.65
        ],
        [
          "Sep",
          2.91
        ],
        [
          "Oct",
          2.89
        ],
        [
          "Nov",
          2.86
        ],
        [
          "Dic",
          2.97
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.2,
      "prev": 2.21,
      "delta": -0.01,
      "series": [
        [
          "Ago",
          2.3
        ],
        [
          "Sep",
          2.32
        ],
        [
          "Oct",
          2.26
        ],
        [
          "Nov",
          2.21
        ],
        [
          "Dic",
          2.2
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 913957,
      "mes_prev": 2419975,
      "mes_delta_pct": -62.2,
      "mes_clasico": 847577,
      "mes_expreso": 42470,
      "mes_nd": 23910,
      "mes_series": [
        [
          "Ene",
          2237403
        ],
        [
          "Feb",
          1999883
        ],
        [
          "Mar",
          2247458
        ],
        [
          "Abr",
          2134009
        ],
        [
          "May",
          2264757
        ],
        [
          "Jun",
          2311421
        ],
        [
          "Jul",
          2279349
        ],
        [
          "Ago",
          2223242
        ],
        [
          "Sep",
          2227372
        ],
        [
          "Oct",
          2351472
        ],
        [
          "Nov",
          2419975
        ],
        [
          "Dic",
          913957
        ]
      ],
      "dia_op_nro": 6,
      "dia_total": 143822,
      "dia_prev": 301555,
      "dia_delta_pct": -52.3,
      "dia_clasico": 134087,
      "dia_expreso": 6394,
      "dia_nd": 3341,
      "dia_series": [
        [
          "Día 16",
          119959
        ],
        [
          "Día 17",
          102573
        ],
        [
          "Día 18",
          106137
        ],
        [
          "Día 19",
          172794
        ],
        [
          "Día 1",
          128662
        ],
        [
          "Día 2",
          118022
        ],
        [
          "Día 3",
          106615
        ],
        [
          "Día 4",
          115281
        ],
        [
          "Día 5",
          301555
        ],
        [
          "Día 6",
          143822
        ]
      ]
    }
  }
};