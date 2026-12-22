window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "22/12/2026 13:21 hs",
  "lastSyncMoment": "22/12/2026 17:36 hs",
  "lastUpdate": "22/12/2026 13:21 hs",
  "pureDayLabel": "Día Hábil Anterior (21/12/2026)",
  "monthLabel": "Mes en Curso Acumulado (Diciembre 2026)",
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
      "periodDetail": "Acumulado Diciembre 2026",
      "totalVolume": 452842,
      "vencidos": 452842,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 452842,
        "paq_ar": 367689,
        "pas": 85153,
        "expreso": 21079
      },
      "sla_paqar": {
        "value": 95.16,
        "target": 95,
        "volume": 367689,
        "status": "ok",
        "delta": 0.16,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 96.64,
        "target": 95,
        "delta": 1.64,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 70.88,
        "target": 95,
        "volume": 21079,
        "status": "danger",
        "delta": -24.12
      },
      "fv_expreso": {
        "value": 84.85,
        "target": 90,
        "volume": 21079,
        "status": "danger",
        "delta": -5.15
      },
      "fv_paqar": {
        "value": 87.85,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -2.15
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 85153,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 85153,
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
      "periodDetail": "21/12/2026 (Última jornada cerrada)",
      "totalVolume": 37918,
      "vencidos": 37918,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 37918,
        "paq_ar": 32735,
        "pas": 5183,
        "expreso": 2077
      },
      "sla_paqar": {
        "value": 91.96,
        "target": 95,
        "volume": 32735,
        "status": "danger",
        "delta": -3.04,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 93.72,
        "target": 95,
        "delta": -1.28,
        "status": "warning"
      },
      "sla_expreso": {
        "value": 65.96,
        "target": 95,
        "volume": 2077,
        "status": "danger",
        "delta": -29.04
      },
      "fv_expreso": {
        "value": 81.37,
        "target": 90,
        "volume": 2077,
        "status": "danger",
        "delta": -8.63
      },
      "fv_paqar": {
        "value": 86.18,
        "target": 90,
        "volume": 24295,
        "status": "danger",
        "delta": -3.82
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 5183,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 5183,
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
          "value": 95.88,
          "target": 95,
          "delta": 0.88,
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
          "volume": 61437
        },
        "fv_paqar": {
          "value": 90.11,
          "target": 90,
          "delta": 0.11,
          "status": "ok",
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
          "volume": 61437
        },
        "sla_pas": {
          "value": 79.4,
          "target": 95,
          "delta": -15.6,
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
          "volume": 13178
        },
        "fv_pas": {
          "value": 73.91,
          "target": 90,
          "delta": -16.09,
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
          "volume": 13178
        },
        "sla_expreso": {
          "value": 65.74,
          "target": 95,
          "volume": 2688,
          "status": "danger",
          "delta": -29.26
        },
        "fv_expreso": {
          "value": 86.7,
          "target": 90,
          "volume": 2688,
          "status": "danger",
          "delta": -3.3
        },
        "volume": 74615,
        "q": {
          "total": 74615,
          "paq_ar": 61437,
          "pas": 13178,
          "expreso": 2688
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.03,
          "target": 95,
          "delta": 0.03,
          "status": "ok",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.32,
              "target": 95,
              "volume": 3664
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.12,
              "target": 95,
              "volume": 4299
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.98,
              "target": 95,
              "volume": 4805
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 97.21,
              "target": 95,
              "volume": 4010
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 96.09,
              "target": 95,
              "volume": 3916
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 94.76,
              "target": 95,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.6,
              "target": 95,
              "volume": 6885
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.94,
              "target": 95,
              "volume": 6576
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 95.08,
              "target": 95,
              "volume": 4955
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 95.03,
              "target": 95,
              "volume": 5530
            }
          ],
          "volume": 5530
        },
        "fv_paqar": {
          "value": 87.54,
          "target": 90,
          "delta": -2.46,
          "status": "warning",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 91.23,
              "target": 90,
              "volume": 3664
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 91.07,
              "target": 90,
              "volume": 4299
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 90.67,
              "target": 90,
              "volume": 4805
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 91.09,
              "target": 90,
              "volume": 4010
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90.34,
              "target": 90,
              "volume": 3916
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.1,
              "target": 90,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.88,
              "target": 90,
              "volume": 6885
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 89.08,
              "target": 90,
              "volume": 6576
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.64,
              "target": 90,
              "volume": 4955
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.54,
              "target": 90,
              "volume": 5530
            }
          ],
          "volume": 5530
        },
        "sla_pas": {
          "value": 74.92,
          "target": 95,
          "delta": -20.08,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.18,
              "target": 95,
              "volume": 950
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 80.62,
              "target": 95,
              "volume": 699
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 75.58,
              "target": 95,
              "volume": 1041
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 71.35,
              "target": 95,
              "volume": 893
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.69,
              "target": 95,
              "volume": 557
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 75.05,
              "target": 95,
              "volume": 1095
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 82.27,
              "target": 95,
              "volume": 1151
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.84,
              "target": 95,
              "volume": 1160
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 71.03,
              "target": 95,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 75.19,
              "target": 95,
              "volume": 953
            }
          ],
          "volume": 953
        },
        "fv_pas": {
          "value": 70.62,
          "target": 90,
          "delta": -19.38,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 78.58,
              "target": 90,
              "volume": 950
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 76,
              "target": 90,
              "volume": 699
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 81.4,
              "target": 90,
              "volume": 1041
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 69.64,
              "target": 90,
              "volume": 893
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.97,
              "target": 90,
              "volume": 557
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 80.12,
              "target": 90,
              "volume": 1095
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 82.08,
              "target": 90,
              "volume": 1151
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 70.93,
              "target": 90,
              "volume": 1160
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 76.82,
              "target": 90,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 79.52,
              "target": 90,
              "volume": 953
            }
          ],
          "volume": 953
        },
        "sla_expreso": {
          "value": 67.3,
          "target": 95,
          "volume": 263,
          "status": "danger",
          "delta": -27.7,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 75.9,
              "target": 95,
              "volume": 166
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.03,
              "target": 95,
              "volume": 144
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 63,
              "target": 95,
              "volume": 200
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 73.15,
              "target": 95,
              "volume": 149
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 74.17,
              "target": 95,
              "volume": 302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 56.68,
              "target": 95,
              "volume": 247
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 56.98,
              "target": 95,
              "volume": 179
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 60.19,
              "target": 95,
              "volume": 309
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 53.1,
              "target": 95,
              "volume": 226
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 67.3,
              "target": 95,
              "volume": 263
            }
          ]
        },
        "fv_expreso": {
          "value": 76.32,
          "target": 90,
          "volume": 263,
          "status": "danger",
          "delta": -13.68,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 93.58,
              "target": 90,
              "volume": 166
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.25,
              "target": 90,
              "volume": 144
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 89.26,
              "target": 90,
              "volume": 200
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 84.52,
              "target": 90,
              "volume": 149
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 83.17,
              "target": 90,
              "volume": 302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.73,
              "target": 90,
              "volume": 247
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.38,
              "target": 90,
              "volume": 179
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 84.41,
              "target": 90,
              "volume": 309
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.11,
              "target": 90,
              "volume": 226
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 76.32,
              "target": 90,
              "volume": 263
            }
          ]
        },
        "volume": 6483,
        "q": {
          "total": 6483,
          "paq_ar": 5530,
          "pas": 953,
          "expreso": 263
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
          "value": 93.31,
          "target": 95,
          "delta": -1.69,
          "status": "warning",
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
          "volume": 72237
        },
        "fv_paqar": {
          "value": 88.32,
          "target": 90,
          "delta": -1.68,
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
          "volume": 72237
        },
        "sla_pas": {
          "value": 95.13,
          "target": 95,
          "delta": 0.13,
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
          "volume": 21441
        },
        "fv_pas": {
          "value": 68.26,
          "target": 90,
          "delta": -21.74,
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
          "volume": 21441
        },
        "sla_expreso": {
          "value": 65.87,
          "target": 95,
          "volume": 4348,
          "status": "danger",
          "delta": -29.13
        },
        "fv_expreso": {
          "value": 89.56,
          "target": 90,
          "volume": 4348,
          "status": "warning",
          "delta": -0.44
        },
        "volume": 93678,
        "q": {
          "total": 93678,
          "paq_ar": 72237,
          "pas": 21441,
          "expreso": 4348
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 84.12,
          "target": 95,
          "delta": -10.88,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 95.87,
              "target": 95,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 95.64,
              "target": 95,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.04,
              "target": 95,
              "volume": 5474
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.89,
              "target": 95,
              "volume": 4881
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 93.01,
              "target": 95,
              "volume": 4722
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 93.37,
              "target": 95,
              "volume": 4752
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.14,
              "target": 95,
              "volume": 8006
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 90.61,
              "target": 95,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.81,
              "target": 95,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 84.12,
              "target": 95,
              "volume": 6448
            }
          ],
          "volume": 6448
        },
        "fv_paqar": {
          "value": 90.78,
          "target": 90,
          "delta": 0.78,
          "status": "ok",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.57,
              "target": 90,
              "volume": 4308
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.81,
              "target": 90,
              "volume": 5230
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 88.99,
              "target": 90,
              "volume": 5474
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.18,
              "target": 90,
              "volume": 4881
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.91,
              "target": 90,
              "volume": 4722
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 87.98,
              "target": 90,
              "volume": 4752
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 88.1,
              "target": 90,
              "volume": 8006
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.35,
              "target": 90,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.26,
              "target": 90,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 90.78,
              "target": 90,
              "volume": 6448
            }
          ],
          "volume": 6448
        },
        "sla_pas": {
          "value": 95.68,
          "target": 95,
          "delta": 0.68,
          "status": "ok",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 93.22,
              "target": 95,
              "volume": 1449
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.32,
              "target": 95,
              "volume": 1755
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 97.28,
              "target": 95,
              "volume": 1473
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.47,
              "target": 95,
              "volume": 1761
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.23,
              "target": 95,
              "volume": 2145
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.99,
              "target": 95,
              "volume": 1989
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 91.53,
              "target": 95,
              "volume": 1854
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 82.67,
              "target": 95,
              "volume": 1384
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.21,
              "target": 95,
              "volume": 1047
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.98,
              "target": 95,
              "volume": 972
            }
          ],
          "volume": 972
        },
        "fv_pas": {
          "value": 72.74,
          "target": 90,
          "delta": -17.26,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 76.17,
              "target": 90,
              "volume": 1449
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 68.45,
              "target": 90,
              "volume": 1755
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 63.76,
              "target": 90,
              "volume": 1473
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 70.49,
              "target": 90,
              "volume": 1761
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 72.07,
              "target": 90,
              "volume": 2145
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 70.74,
              "target": 90,
              "volume": 1989
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.75,
              "target": 90,
              "volume": 1854
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.79,
              "target": 90,
              "volume": 1384
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 64.64,
              "target": 90,
              "volume": 1047
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 68.54,
              "target": 90,
              "volume": 972
            }
          ],
          "volume": 972
        },
        "sla_expreso": {
          "value": 45.34,
          "target": 95,
          "volume": 461,
          "status": "danger",
          "delta": -49.66,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 82,
              "target": 95,
              "volume": 300
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 79.06,
              "target": 95,
              "volume": 277
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 62.46,
              "target": 95,
              "volume": 293
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 72.61,
              "target": 95,
              "volume": 241
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.22,
              "target": 95,
              "volume": 576
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 61.47,
              "target": 95,
              "volume": 340
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 51.94,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 56.33,
              "target": 95,
              "volume": 458
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 59.84,
              "target": 95,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 45.34,
              "target": 95,
              "volume": 461
            }
          ]
        },
        "fv_expreso": {
          "value": 92.13,
          "target": 90,
          "volume": 461,
          "status": "ok",
          "delta": 2.13,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.39,
              "target": 90,
              "volume": 300
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.68,
              "target": 90,
              "volume": 277
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 90.06,
              "target": 90,
              "volume": 293
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 89.23,
              "target": 90,
              "volume": 241
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 93.17,
              "target": 90,
              "volume": 576
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 91.02,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.16,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.43,
              "target": 90,
              "volume": 458
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 90.97,
              "target": 90,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 92.13,
              "target": 90,
              "volume": 461
            }
          ]
        },
        "volume": 7420,
        "q": {
          "total": 7420,
          "paq_ar": 6448,
          "pas": 972,
          "expreso": 461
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
          "value": 94.89,
          "target": 95,
          "delta": -0.11,
          "status": "warning",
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
          "volume": 67705
        },
        "fv_paqar": {
          "value": 87,
          "target": 90,
          "delta": -3,
          "status": "warning",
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
          "volume": 67705
        },
        "sla_pas": {
          "value": 84.77,
          "target": 95,
          "delta": -10.23,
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
          "volume": 17710
        },
        "fv_pas": {
          "value": 63.08,
          "target": 90,
          "delta": -26.92,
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
          "volume": 17710
        },
        "sla_expreso": {
          "value": 65.4,
          "target": 95,
          "volume": 3581,
          "status": "danger",
          "delta": -29.6
        },
        "fv_expreso": {
          "value": 81.06,
          "target": 90,
          "volume": 3581,
          "status": "danger",
          "delta": -8.94
        },
        "volume": 85415,
        "q": {
          "total": 85415,
          "paq_ar": 67705,
          "pas": 17710,
          "expreso": 3581
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 92.97,
          "target": 95,
          "delta": -2.03,
          "status": "warning",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.09,
              "target": 95,
              "volume": 4242
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 97.52,
              "target": 95,
              "volume": 4638
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.37,
              "target": 95,
              "volume": 5049
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.51,
              "target": 95,
              "volume": 4213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.7,
              "target": 95,
              "volume": 4278
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 94.59,
              "target": 95,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 94.66,
              "target": 95,
              "volume": 7059
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 93.59,
              "target": 95,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.7,
              "target": 95,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 92.97,
              "target": 95,
              "volume": 6088
            }
          ],
          "volume": 6088
        },
        "fv_paqar": {
          "value": 81.93,
          "target": 90,
          "delta": -8.07,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 89.57,
              "target": 90,
              "volume": 4242
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.22,
              "target": 90,
              "volume": 4638
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.31,
              "target": 90,
              "volume": 5049
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.66,
              "target": 90,
              "volume": 4213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.23,
              "target": 90,
              "volume": 4278
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.44,
              "target": 90,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.45,
              "target": 90,
              "volume": 7059
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.67,
              "target": 90,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.55,
              "target": 90,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 81.93,
              "target": 90,
              "volume": 6088
            }
          ],
          "volume": 6088
        },
        "sla_pas": {
          "value": 88.47,
          "target": 95,
          "delta": -6.53,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 87.81,
              "target": 95,
              "volume": 1648
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 82.2,
              "target": 95,
              "volume": 1340
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 95.93,
              "target": 95,
              "volume": 666
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 68.38,
              "target": 95,
              "volume": 1353
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 81.4,
              "target": 95,
              "volume": 1243
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 73.02,
              "target": 95,
              "volume": 1042
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 76.33,
              "target": 95,
              "volume": 1249
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 76.05,
              "target": 95,
              "volume": 1488
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.12,
              "target": 95,
              "volume": 1574
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 88.97,
              "target": 95,
              "volume": 711
            }
          ],
          "volume": 711
        },
        "fv_pas": {
          "value": 61.6,
          "target": 90,
          "delta": -28.4,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 62.83,
              "target": 90,
              "volume": 1648
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 55.67,
              "target": 90,
              "volume": 1340
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 66.42,
              "target": 90,
              "volume": 666
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 54.84,
              "target": 90,
              "volume": 1353
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 57.05,
              "target": 90,
              "volume": 1243
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 65.17,
              "target": 90,
              "volume": 1042
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 61.41,
              "target": 90,
              "volume": 1249
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 67.84,
              "target": 90,
              "volume": 1488
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 64.97,
              "target": 90,
              "volume": 1574
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 62.01,
              "target": 90,
              "volume": 711
            }
          ],
          "volume": 711
        },
        "sla_expreso": {
          "value": 62.46,
          "target": 95,
          "volume": 341,
          "status": "danger",
          "delta": -32.54,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 70.91,
              "target": 95,
              "volume": 220
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 78.57,
              "target": 95,
              "volume": 196
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 57.28,
              "target": 95,
              "volume": 309
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 58.69,
              "target": 95,
              "volume": 213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 76.58,
              "target": 95,
              "volume": 427
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 58.06,
              "target": 95,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 65.11,
              "target": 95,
              "volume": 278
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 57.54,
              "target": 95,
              "volume": 398
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 61.03,
              "target": 95,
              "volume": 272
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 62.46,
              "target": 95,
              "volume": 341
            }
          ]
        },
        "fv_expreso": {
          "value": 71.23,
          "target": 90,
          "volume": 341,
          "status": "danger",
          "delta": -18.77,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.21,
              "target": 90,
              "volume": 220
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 87.9,
              "target": 90,
              "volume": 196
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.67,
              "target": 90,
              "volume": 309
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 81.75,
              "target": 90,
              "volume": 213
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 84.3,
              "target": 90,
              "volume": 427
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 81.58,
              "target": 90,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 74.58,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.06,
              "target": 90,
              "volume": 398
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 74.56,
              "target": 90,
              "volume": 272
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 71.23,
              "target": 90,
              "volume": 341
            }
          ]
        },
        "volume": 6799,
        "q": {
          "total": 6799,
          "paq_ar": 6088,
          "pas": 711,
          "expreso": 341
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
          "value": 95.6,
          "target": 95,
          "delta": 0.6,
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
          "volume": 63097
        },
        "fv_paqar": {
          "value": 88.06,
          "target": 90,
          "delta": -1.94,
          "status": "warning",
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
          "volume": 63097
        },
        "sla_pas": {
          "value": 90.63,
          "target": 95,
          "delta": -4.37,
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
          "volume": 15254
        },
        "fv_pas": {
          "value": 72.87,
          "target": 90,
          "delta": -17.13,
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
          "volume": 15254
        },
        "sla_expreso": {
          "value": 76.83,
          "target": 95,
          "volume": 3435,
          "status": "danger",
          "delta": -18.17
        },
        "fv_expreso": {
          "value": 85.73,
          "target": 90,
          "volume": 3435,
          "status": "danger",
          "delta": -4.27
        },
        "volume": 78351,
        "q": {
          "total": 78351,
          "paq_ar": 63097,
          "pas": 15254,
          "expreso": 3435
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 93.26,
          "target": 95,
          "delta": -1.74,
          "status": "warning",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.75,
              "target": 95,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 96.34,
              "target": 95,
              "volume": 4673
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 97.21,
              "target": 95,
              "volume": 4624
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.86,
              "target": 95,
              "volume": 4205
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.12,
              "target": 95,
              "volume": 4159
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.18,
              "target": 95,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.74,
              "target": 95,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 92.83,
              "target": 95,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.14,
              "target": 95,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 93.26,
              "target": 95,
              "volume": 5757
            }
          ],
          "volume": 5757
        },
        "fv_paqar": {
          "value": 86.31,
          "target": 90,
          "delta": -3.69,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.15,
              "target": 90,
              "volume": 3722
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 89.38,
              "target": 90,
              "volume": 4673
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.5,
              "target": 90,
              "volume": 4624
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 89.27,
              "target": 90,
              "volume": 4205
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 89.78,
              "target": 90,
              "volume": 4159
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.89,
              "target": 90,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.05,
              "target": 90,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.2,
              "target": 90,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 85.95,
              "target": 90,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 86.31,
              "target": 90,
              "volume": 5757
            }
          ],
          "volume": 5757
        },
        "sla_pas": {
          "value": 94.32,
          "target": 95,
          "delta": -0.68,
          "status": "warning",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.37,
              "target": 95,
              "volume": 1346
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 86.29,
              "target": 95,
              "volume": 1260
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 82.75,
              "target": 95,
              "volume": 1134
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 78.05,
              "target": 95,
              "volume": 948
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 90.57,
              "target": 95,
              "volume": 1302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.2,
              "target": 95,
              "volume": 1099
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.39,
              "target": 95,
              "volume": 863
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.96,
              "target": 95,
              "volume": 1028
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.18,
              "target": 95,
              "volume": 1221
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 80.05,
              "target": 95,
              "volume": 1267
            }
          ],
          "volume": 1267
        },
        "fv_pas": {
          "value": 74.43,
          "target": 90,
          "delta": -15.57,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 81.05,
              "target": 90,
              "volume": 1346
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 74.73,
              "target": 90,
              "volume": 1260
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.31,
              "target": 90,
              "volume": 1134
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 75.33,
              "target": 90,
              "volume": 948
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 65.45,
              "target": 90,
              "volume": 1302
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 82.95,
              "target": 90,
              "volume": 1099
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.79,
              "target": 90,
              "volume": 863
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.88,
              "target": 90,
              "volume": 1028
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 78.18,
              "target": 90,
              "volume": 1221
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 72.27,
              "target": 90,
              "volume": 1267
            }
          ],
          "volume": 1267
        },
        "sla_expreso": {
          "value": 74.85,
          "target": 95,
          "volume": 342,
          "status": "danger",
          "delta": -20.15,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 86.26,
              "target": 95,
              "volume": 262
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 78.95,
              "target": 95,
              "volume": 209
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 80.18,
              "target": 95,
              "volume": 222
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 66.83,
              "target": 95,
              "volume": 208
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.85,
              "target": 95,
              "volume": 468
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.36,
              "target": 95,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 75.11,
              "target": 95,
              "volume": 221
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 68.97,
              "target": 95,
              "volume": 377
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 72.16,
              "target": 95,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 74.85,
              "target": 95,
              "volume": 342
            }
          ]
        },
        "fv_expreso": {
          "value": 87.72,
          "target": 90,
          "volume": 342,
          "status": "warning",
          "delta": -2.28,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 89.13,
              "target": 90,
              "volume": 262
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 83.46,
              "target": 90,
              "volume": 209
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 78.85,
              "target": 90,
              "volume": 222
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 86.55,
              "target": 90,
              "volume": 208
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 89.05,
              "target": 90,
              "volume": 468
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 85.62,
              "target": 90,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.18,
              "target": 90,
              "volume": 221
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.45,
              "target": 90,
              "volume": 377
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.93,
              "target": 90,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.72,
              "target": 90,
              "volume": 342
            }
          ]
        },
        "volume": 7024,
        "q": {
          "total": 7024,
          "paq_ar": 5757,
          "pas": 1267,
          "expreso": 342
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
          "value": 95.86,
          "target": 95,
          "delta": 0.86,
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
          "volume": 75103
        },
        "fv_paqar": {
          "value": 87.76,
          "target": 90,
          "delta": -2.24,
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
          "volume": 75103
        },
        "sla_pas": {
          "value": 94.44,
          "target": 95,
          "delta": -0.56,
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
          "volume": 16783
        },
        "fv_pas": {
          "value": 67.35,
          "target": 90,
          "delta": -22.65,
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
          "volume": 16783
        },
        "sla_expreso": {
          "value": 78.67,
          "target": 95,
          "volume": 6082,
          "status": "danger",
          "delta": -16.33
        },
        "fv_expreso": {
          "value": 83.53,
          "target": 90,
          "volume": 6082,
          "status": "danger",
          "delta": -6.47
        },
        "volume": 91886,
        "q": {
          "total": 91886,
          "paq_ar": 75103,
          "pas": 16783,
          "expreso": 6082
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 93.15,
          "target": 95,
          "delta": -1.85,
          "status": "warning",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 97.6,
              "target": 95,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 98.17,
              "target": 95,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.82,
              "target": 95,
              "volume": 5812
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 96.81,
              "target": 95,
              "volume": 4855
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 95.02,
              "target": 95,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 93.5,
              "target": 95,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 95.57,
              "target": 95,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.28,
              "target": 95,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.77,
              "target": 95,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 93.15,
              "target": 95,
              "volume": 6530
            }
          ],
          "volume": 6530
        },
        "fv_paqar": {
          "value": 86.98,
          "target": 90,
          "delta": -3.02,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 88.36,
              "target": 90,
              "volume": 4547
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 88.69,
              "target": 90,
              "volume": 5298
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 87.31,
              "target": 90,
              "volume": 5812
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 88.52,
              "target": 90,
              "volume": 4855
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 88.77,
              "target": 90,
              "volume": 4902
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.61,
              "target": 90,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.84,
              "target": 90,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.97,
              "target": 90,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 87.34,
              "target": 90,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 86.98,
              "target": 90,
              "volume": 6530
            }
          ],
          "volume": 6530
        },
        "sla_pas": {
          "value": 95.67,
          "target": 95,
          "delta": 0.67,
          "status": "ok",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 84.08,
              "target": 95,
              "volume": 1160
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.67,
              "target": 95,
              "volume": 814
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 94.32,
              "target": 95,
              "volume": 1383
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 94.16,
              "target": 95,
              "volume": 1235
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.37,
              "target": 95,
              "volume": 1324
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 91.07,
              "target": 95,
              "volume": 1405
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.76,
              "target": 95,
              "volume": 1322
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.28,
              "target": 95,
              "volume": 1172
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.78,
              "target": 95,
              "volume": 1267
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.55,
              "target": 95,
              "volume": 1202
            }
          ],
          "volume": 1202
        },
        "fv_pas": {
          "value": 68.72,
          "target": 90,
          "delta": -21.28,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 61.12,
              "target": 90,
              "volume": 1160
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 67.77,
              "target": 90,
              "volume": 814
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 77.36,
              "target": 90,
              "volume": 1383
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 65.91,
              "target": 90,
              "volume": 1235
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 70.82,
              "target": 90,
              "volume": 1324
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.29,
              "target": 90,
              "volume": 1405
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 77.09,
              "target": 90,
              "volume": 1322
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.62,
              "target": 90,
              "volume": 1172
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 66.83,
              "target": 90,
              "volume": 1267
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 74.17,
              "target": 90,
              "volume": 1202
            }
          ],
          "volume": 1202
        },
        "sla_expreso": {
          "value": 79.09,
          "target": 95,
          "volume": 574,
          "status": "danger",
          "delta": -15.91,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 91.49,
              "target": 95,
              "volume": 423
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 92.36,
              "target": 95,
              "volume": 406
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 85.16,
              "target": 95,
              "volume": 438
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 81.76,
              "target": 95,
              "volume": 340
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 79.53,
              "target": 95,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 63.54,
              "target": 95,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 66.5,
              "target": 95,
              "volume": 397
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 62.28,
              "target": 95,
              "volume": 639
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 73.5,
              "target": 95,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 79.09,
              "target": 95,
              "volume": 574
            }
          ]
        },
        "fv_expreso": {
          "value": 84.08,
          "target": 90,
          "volume": 574,
          "status": "danger",
          "delta": -5.92,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 79.57,
              "target": 90,
              "volume": 423
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 82.5,
              "target": 90,
              "volume": 406
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 83.09,
              "target": 90,
              "volume": 438
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 84.92,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 87.21,
              "target": 90,
              "volume": 772
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 84.21,
              "target": 90,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.45,
              "target": 90,
              "volume": 397
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 84.81,
              "target": 90,
              "volume": 639
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.6,
              "target": 90,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 84.08,
              "target": 90,
              "volume": 574
            }
          ]
        },
        "volume": 7732,
        "q": {
          "total": 7732,
          "paq_ar": 6530,
          "pas": 1202,
          "expreso": 574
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
          "value": 96.21,
          "target": 95,
          "delta": 1.21,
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
          "volume": 28110
        },
        "fv_paqar": {
          "value": 84.06,
          "target": 90,
          "delta": -5.94,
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
          "volume": 28110
        },
        "sla_pas": {
          "value": 86.15,
          "target": 95,
          "delta": -8.85,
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
          "volume": 787
        },
        "fv_pas": {
          "value": 60.48,
          "target": 90,
          "delta": -29.52,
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
          "volume": 787
        },
        "sla_expreso": {
          "value": 57.57,
          "target": 95,
          "volume": 945,
          "status": "danger",
          "delta": -37.43
        },
        "fv_expreso": {
          "value": 80.43,
          "target": 90,
          "volume": 945,
          "status": "danger",
          "delta": -9.57
        },
        "volume": 28897,
        "q": {
          "total": 28897,
          "paq_ar": 28110,
          "pas": 787,
          "expreso": 945
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.1,
          "target": 95,
          "delta": 2.1,
          "status": "ok",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 96.69,
              "target": 95,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 97.08,
              "target": 95,
              "volume": 2022
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 96.68,
              "target": 95,
              "volume": 2171
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 97.13,
              "target": 95,
              "volume": 1776
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 96.45,
              "target": 95,
              "volume": 1691
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 96.27,
              "target": 95,
              "volume": 1983
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 96.31,
              "target": 95,
              "volume": 3169
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 95.69,
              "target": 95,
              "volume": 2782
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 96.64,
              "target": 95,
              "volume": 2146
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 97.1,
              "target": 95,
              "volume": 2382
            }
          ],
          "volume": 2382
        },
        "fv_paqar": {
          "value": 82.41,
          "target": 90,
          "delta": -7.59,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 85.69,
              "target": 90,
              "volume": 1724
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 84.15,
              "target": 90,
              "volume": 2022
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 84.65,
              "target": 90,
              "volume": 2171
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 87.26,
              "target": 90,
              "volume": 1776
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 82.05,
              "target": 90,
              "volume": 1691
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 83.67,
              "target": 90,
              "volume": 1983
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.71,
              "target": 90,
              "volume": 3169
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 80.63,
              "target": 90,
              "volume": 2782
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 80.85,
              "target": 90,
              "volume": 2146
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.41,
              "target": 90,
              "volume": 2382
            }
          ],
          "volume": 2382
        },
        "sla_pas": {
          "value": 74.36,
          "target": 95,
          "delta": -20.64,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 77.71,
              "target": 95,
              "volume": 32
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 94.29,
              "target": 95,
              "volume": 18
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 73.61,
              "target": 95,
              "volume": 81
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 49.17,
              "target": 95,
              "volume": 67
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 71.27,
              "target": 95,
              "volume": 161
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.43,
              "target": 95,
              "volume": 65
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 75.93,
              "target": 95,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 75.47,
              "target": 95,
              "volume": 67
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 80,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 88.73,
              "target": 95,
              "volume": 78
            }
          ],
          "volume": 78
        },
        "fv_pas": {
          "value": 46.15,
          "target": 90,
          "delta": -43.85,
          "status": "danger",
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 90.48,
              "target": 90,
              "volume": 32
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 45.71,
              "target": 90,
              "volume": 18
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 88.72,
              "target": 90,
              "volume": 81
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 50,
              "target": 90,
              "volume": 67
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 82.37,
              "target": 90,
              "volume": 161
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 86.21,
              "target": 90,
              "volume": 65
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 56.17,
              "target": 90,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 56.42,
              "target": 90,
              "volume": 67
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 63.79,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 45.97,
              "target": 90,
              "volume": 78
            }
          ],
          "volume": 78
        },
        "sla_expreso": {
          "value": 63.54,
          "target": 95,
          "volume": 96,
          "status": "danger",
          "delta": -31.46,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 63.38,
              "target": 95,
              "volume": 71
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 65.08,
              "target": 95,
              "volume": 63
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 61.11,
              "target": 95,
              "volume": 72
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 60.71,
              "target": 95,
              "volume": 56
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 59.63,
              "target": 95,
              "volume": 109
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 59.38,
              "target": 95,
              "volume": 64
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 55,
              "target": 95,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 49.09,
              "target": 95,
              "volume": 110
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 58.57,
              "target": 95,
              "volume": 70
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 63.54,
              "target": 95,
              "volume": 96
            }
          ]
        },
        "fv_expreso": {
          "value": 61.54,
          "target": 90,
          "volume": 96,
          "status": "danger",
          "delta": -28.46,
          "series": [
            {
              "dateLabel": "4 Dic",
              "isoDate": "2026-12-04",
              "value": 95,
              "target": 90,
              "volume": 71
            },
            {
              "dateLabel": "9 Dic",
              "isoDate": "2026-12-09",
              "value": 85.71,
              "target": 90,
              "volume": 63
            },
            {
              "dateLabel": "10 Dic",
              "isoDate": "2026-12-10",
              "value": 79.49,
              "target": 90,
              "volume": 72
            },
            {
              "dateLabel": "11 Dic",
              "isoDate": "2026-12-11",
              "value": 90.91,
              "target": 90,
              "volume": 56
            },
            {
              "dateLabel": "14 Dic",
              "isoDate": "2026-12-14",
              "value": 78.57,
              "target": 90,
              "volume": 109
            },
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 70.59,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.82,
              "target": 90,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 83.67,
              "target": 90,
              "volume": 110
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 81.25,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 61.54,
              "target": 90,
              "volume": 96
            }
          ]
        },
        "volume": 2460,
        "q": {
          "total": 2460,
          "paq_ar": 2382,
          "pas": 78,
          "expreso": 96
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "4 Dic",
          96.55,
          22207
        ],
        [
          "9 Dic",
          96.8,
          26160
        ],
        [
          "10 Dic",
          96.31,
          27935
        ],
        [
          "11 Dic",
          96.87,
          23940
        ],
        [
          "14 Dic",
          95.04,
          23668
        ],
        [
          "15 Dic",
          94.4,
          26538
        ],
        [
          "16 Dic",
          95.22,
          40054
        ],
        [
          "17 Dic",
          93.38,
          39661
        ],
        [
          "18 Dic",
          93.14,
          29110
        ],
        [
          "21 Dic",
          91.96,
          32735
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
          "4 Dic",
          88.5,
          22207
        ],
        [
          "9 Dic",
          88.77,
          26160
        ],
        [
          "10 Dic",
          87.95,
          27935
        ],
        [
          "11 Dic",
          88.76,
          23940
        ],
        [
          "14 Dic",
          88.66,
          23668
        ],
        [
          "15 Dic",
          88.24,
          26538
        ],
        [
          "16 Dic",
          87.88,
          40054
        ],
        [
          "17 Dic",
          86.65,
          39661
        ],
        [
          "18 Dic",
          86.37,
          29110
        ],
        [
          "21 Dic",
          86.18,
          32735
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
          "4 Dic",
          91.16,
          6585
        ],
        [
          "9 Dic",
          90.98,
          5886
        ],
        [
          "10 Dic",
          92.01,
          5778
        ],
        [
          "11 Dic",
          88.35,
          6257
        ],
        [
          "14 Dic",
          90.92,
          6732
        ],
        [
          "15 Dic",
          84.53,
          6695
        ],
        [
          "16 Dic",
          86.37,
          6499
        ],
        [
          "17 Dic",
          89.8,
          6299
        ],
        [
          "18 Dic",
          86.6,
          6210
        ],
        [
          "21 Dic",
          90.22,
          5183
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
          "4 Dic",
          69.49,
          6585
        ],
        [
          "9 Dic",
          67.87,
          5886
        ],
        [
          "10 Dic",
          71.62,
          5778
        ],
        [
          "11 Dic",
          68.93,
          6257
        ],
        [
          "14 Dic",
          67.99,
          6732
        ],
        [
          "15 Dic",
          70.65,
          6695
        ],
        [
          "16 Dic",
          68.73,
          6499
        ],
        [
          "17 Dic",
          68.2,
          6299
        ],
        [
          "18 Dic",
          69.31,
          6210
        ],
        [
          "21 Dic",
          69.9,
          5183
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
          "4 Dic",
          82.25,
          1442
        ],
        [
          "9 Dic",
          83.01,
          1295
        ],
        [
          "10 Dic",
          70.47,
          1534
        ],
        [
          "11 Dic",
          71.25,
          1207
        ],
        [
          "14 Dic",
          76.79,
          2654
        ],
        [
          "15 Dic",
          62.23,
          1676
        ],
        [
          "16 Dic",
          62.98,
          1418
        ],
        [
          "17 Dic",
          60.45,
          2291
        ],
        [
          "18 Dic",
          64.97,
          1690
        ],
        [
          "21 Dic",
          65.96,
          2077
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
          "4 Dic",
          85.7,
          1442
        ],
        [
          "9 Dic",
          85.68,
          1295
        ],
        [
          "10 Dic",
          83.18,
          1534
        ],
        [
          "11 Dic",
          85.63,
          1207
        ],
        [
          "14 Dic",
          87.38,
          2654
        ],
        [
          "15 Dic",
          85.46,
          1676
        ],
        [
          "16 Dic",
          83.65,
          1418
        ],
        [
          "17 Dic",
          84.78,
          2291
        ],
        [
          "18 Dic",
          84.5,
          1690
        ],
        [
          "21 Dic",
          81.37,
          2077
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
      "latest": 3.09,
      "prev": 2.86,
      "delta": 0.23,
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
          3.09
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.47,
      "prev": 2.21,
      "delta": 0.26,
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
          2.47
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 1921131,
      "mes_prev": 2420411,
      "mes_delta_pct": -20.6,
      "mes_clasico": 1762948,
      "mes_expreso": 109586,
      "mes_nd": 48597,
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
          2420411
        ],
        [
          "Dic",
          1921131
        ]
      ],
      "dia_op_nro": 13,
      "dia_total": 177134,
      "dia_prev": 118613,
      "dia_delta_pct": 49.3,
      "dia_clasico": 154106,
      "dia_expreso": 15772,
      "dia_nd": 7256,
      "dia_series": [
        [
          "Día 4",
          115281
        ],
        [
          "Día 5",
          301556
        ],
        [
          "Día 6",
          143822
        ],
        [
          "Día 7",
          136842
        ],
        [
          "Día 8",
          190569
        ],
        [
          "Día 9",
          143408
        ],
        [
          "Día 10",
          127423
        ],
        [
          "Día 11",
          113181
        ],
        [
          "Día 12",
          118613
        ],
        [
          "Día 13",
          177134
        ]
      ]
    }
  }
};