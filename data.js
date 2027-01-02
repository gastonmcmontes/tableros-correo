window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "30/12/2026 15:28 hs",
  "lastSyncMoment": "01/01/2027 23:00 hs",
  "lastUpdate": "30/12/2026 15:28 hs",
  "pureDayLabel": "Día Hábil Anterior (29/12/2026)",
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
      "totalVolume": 615630,
      "vencidos": 615630,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 615630,
        "paq_ar": 500850,
        "pas": 114780,
        "expreso": 32135
      },
      "sla_paqar": {
        "value": 94.97,
        "target": 95,
        "volume": 500850,
        "status": "warning",
        "delta": -0.03,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 96.63,
        "target": 95,
        "delta": 1.63,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 70.73,
        "target": 95,
        "volume": 32135,
        "status": "danger",
        "delta": -24.27
      },
      "fv_expreso": {
        "value": 83.58,
        "target": 90,
        "volume": 32135,
        "status": "danger",
        "delta": -6.42
      },
      "fv_paqar": {
        "value": 87.18,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -2.82
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 114780,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 114780,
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
      "periodDetail": "29/12/2026 (Última jornada cerrada)",
      "totalVolume": 32295,
      "vencidos": 32295,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 32295,
        "paq_ar": 26958,
        "pas": 5337,
        "expreso": 1603
      },
      "sla_paqar": {
        "value": 95.82,
        "target": 95,
        "volume": 26958,
        "status": "ok",
        "delta": 0.82,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 97.36,
        "target": 95,
        "delta": 2.36,
        "status": "ok"
      },
      "sla_expreso": {
        "value": 71.43,
        "target": 95,
        "volume": 1603,
        "status": "danger",
        "delta": -23.57
      },
      "fv_expreso": {
        "value": 81.66,
        "target": 90,
        "volume": 1603,
        "status": "danger",
        "delta": -8.34
      },
      "fv_paqar": {
        "value": 86.03,
        "target": 90,
        "volume": 24295,
        "status": "danger",
        "delta": -3.97
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 5337,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 5337,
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
          "value": 95.73,
          "target": 95,
          "delta": 0.73,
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
          "volume": 83478
        },
        "fv_paqar": {
          "value": 89.73,
          "target": 90,
          "delta": -0.27,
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
          "volume": 83478
        },
        "sla_pas": {
          "value": 80.52,
          "target": 95,
          "delta": -14.48,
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
          "volume": 17506
        },
        "fv_pas": {
          "value": 73.37,
          "target": 90,
          "delta": -16.63,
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
          "volume": 17506
        },
        "sla_expreso": {
          "value": 65.8,
          "target": 95,
          "volume": 4099,
          "status": "danger",
          "delta": -29.2
        },
        "fv_expreso": {
          "value": 86.58,
          "target": 90,
          "volume": 4099,
          "status": "danger",
          "delta": -3.42
        },
        "volume": 100984,
        "q": {
          "total": 100984,
          "paq_ar": 83478,
          "pas": 17506,
          "expreso": 4099
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.92,
          "target": 95,
          "delta": -0.08,
          "status": "warning",
          "series": [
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
              "value": 95.51,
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
              "value": 95.59,
              "target": 95,
              "volume": 5530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 94.62,
              "target": 95,
              "volume": 5187
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 95.81,
              "target": 95,
              "volume": 4415
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 94.5,
              "target": 95,
              "volume": 4091
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 95.17,
              "target": 95,
              "volume": 3896
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 94.92,
              "target": 95,
              "volume": 4452
            }
          ],
          "volume": 4452
        },
        "fv_paqar": {
          "value": 89.2,
          "target": 90,
          "delta": -0.8,
          "status": "warning",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.12,
              "target": 90,
              "volume": 4563
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.79,
              "target": 90,
              "volume": 6885
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 87.98,
              "target": 90,
              "volume": 6576
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 89.52,
              "target": 90,
              "volume": 4955
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 86.56,
              "target": 90,
              "volume": 5530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.47,
              "target": 90,
              "volume": 5187
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 89.93,
              "target": 90,
              "volume": 4415
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 88.89,
              "target": 90,
              "volume": 4091
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 89.6,
              "target": 90,
              "volume": 3896
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 89.2,
              "target": 90,
              "volume": 4452
            }
          ],
          "volume": 4452
        },
        "sla_pas": {
          "value": 81.2,
          "target": 95,
          "delta": -13.8,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 75.01,
              "target": 95,
              "volume": 1097
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.8,
              "target": 95,
              "volume": 1161
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.83,
              "target": 95,
              "volume": 1165
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 71.04,
              "target": 95,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 75.45,
              "target": 95,
              "volume": 977
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 87.79,
              "target": 95,
              "volume": 1274
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 83.48,
              "target": 95,
              "volume": 1039
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 75.75,
              "target": 95,
              "volume": 665
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 82.76,
              "target": 95,
              "volume": 625
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 84.1,
              "target": 95,
              "volume": 665
            }
          ],
          "volume": 665
        },
        "fv_pas": {
          "value": 72.33,
          "target": 90,
          "delta": -17.67,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 80.14,
              "target": 90,
              "volume": 1097
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 82.27,
              "target": 90,
              "volume": 1161
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.1,
              "target": 90,
              "volume": 1165
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 79.06,
              "target": 90,
              "volume": 1048
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 79.88,
              "target": 90,
              "volume": 977
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 69.93,
              "target": 90,
              "volume": 1274
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.22,
              "target": 90,
              "volume": 1039
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 60.19,
              "target": 90,
              "volume": 665
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 78.99,
              "target": 90,
              "volume": 625
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 79.2,
              "target": 90,
              "volume": 665
            }
          ],
          "volume": 665
        },
        "sla_expreso": {
          "value": 55.38,
          "target": 95,
          "volume": 186,
          "status": "danger",
          "delta": -39.62,
          "series": [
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
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 54.77,
              "target": 95,
              "volume": 283
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.99,
              "target": 95,
              "volume": 287
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 74.63,
              "target": 95,
              "volume": 406
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 68.67,
              "target": 95,
              "volume": 249
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 55.38,
              "target": 95,
              "volume": 186
            }
          ]
        },
        "fv_expreso": {
          "value": 86.57,
          "target": 90,
          "volume": 186,
          "status": "danger",
          "delta": -3.43,
          "series": [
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
              "value": 87.04,
              "target": 90,
              "volume": 179
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 84.65,
              "target": 90,
              "volume": 309
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.15,
              "target": 90,
              "volume": 226
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 78.44,
              "target": 90,
              "volume": 263
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 88.83,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 83.93,
              "target": 90,
              "volume": 287
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 84.73,
              "target": 90,
              "volume": 406
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 90.91,
              "target": 90,
              "volume": 249
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 86.57,
              "target": 90,
              "volume": 186
            }
          ]
        },
        "volume": 5117,
        "q": {
          "total": 5117,
          "paq_ar": 4452,
          "pas": 665,
          "expreso": 186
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
          "value": 92.46,
          "target": 95,
          "delta": -2.54,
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
          "volume": 98379
        },
        "fv_paqar": {
          "value": 87.2,
          "target": 90,
          "delta": -2.8,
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
          "volume": 98379
        },
        "sla_pas": {
          "value": 94.01,
          "target": 95,
          "delta": -0.99,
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
          "volume": 29421
        },
        "fv_pas": {
          "value": 68.65,
          "target": 90,
          "delta": -21.35,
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
          "volume": 29421
        },
        "sla_expreso": {
          "value": 64.83,
          "target": 95,
          "volume": 6699,
          "status": "danger",
          "delta": -30.17
        },
        "fv_expreso": {
          "value": 88.99,
          "target": 90,
          "volume": 6699,
          "status": "warning",
          "delta": -1.01
        },
        "volume": 127800,
        "q": {
          "total": 127800,
          "paq_ar": 98379,
          "pas": 29421,
          "expreso": 6699
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.21,
          "target": 95,
          "delta": 0.21,
          "status": "ok",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 93.39,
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
              "value": 91.38,
              "target": 95,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 88.88,
              "target": 95,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.58,
              "target": 95,
              "volume": 6448
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 86.86,
              "target": 95,
              "volume": 6028
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 86,
              "target": 95,
              "volume": 5101
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 86.89,
              "target": 95,
              "volume": 4988
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 92.95,
              "target": 95,
              "volume": 4640
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 95.21,
              "target": 95,
              "volume": 5385
            }
          ],
          "volume": 5385
        },
        "fv_paqar": {
          "value": 86.6,
          "target": 90,
          "delta": -3.4,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 87.78,
              "target": 90,
              "volume": 4752
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.91,
              "target": 90,
              "volume": 8006
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.43,
              "target": 90,
              "volume": 7954
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 87.54,
              "target": 90,
              "volume": 5522
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.19,
              "target": 90,
              "volume": 6448
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 84.59,
              "target": 90,
              "volume": 6028
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 87.45,
              "target": 90,
              "volume": 5101
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 83.02,
              "target": 90,
              "volume": 4988
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 86.69,
              "target": 90,
              "volume": 4640
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 86.6,
              "target": 90,
              "volume": 5385
            }
          ],
          "volume": 5385
        },
        "sla_pas": {
          "value": 88.9,
          "target": 95,
          "delta": -6.1,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 95.99,
              "target": 95,
              "volume": 1992
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 91.53,
              "target": 95,
              "volume": 1858
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 82.68,
              "target": 95,
              "volume": 1391
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.22,
              "target": 95,
              "volume": 1051
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 87.98,
              "target": 95,
              "volume": 975
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 92.39,
              "target": 95,
              "volume": 2532
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 93.7,
              "target": 95,
              "volume": 1337
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 82.39,
              "target": 95,
              "volume": 833
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 93.76,
              "target": 95,
              "volume": 1905
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 91.67,
              "target": 95,
              "volume": 1342
            }
          ],
          "volume": 1342
        },
        "fv_pas": {
          "value": 70.34,
          "target": 90,
          "delta": -19.66,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 71.22,
              "target": 90,
              "volume": 1992
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.76,
              "target": 90,
              "volume": 1858
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.9,
              "target": 90,
              "volume": 1391
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 64.5,
              "target": 90,
              "volume": 1051
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 68.54,
              "target": 90,
              "volume": 975
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 66.06,
              "target": 90,
              "volume": 2532
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 70.32,
              "target": 90,
              "volume": 1337
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 64.41,
              "target": 90,
              "volume": 833
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 69.59,
              "target": 90,
              "volume": 1905
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 73.92,
              "target": 90,
              "volume": 1342
            }
          ],
          "volume": 1342
        },
        "sla_expreso": {
          "value": 72.46,
          "target": 95,
          "volume": 345,
          "status": "danger",
          "delta": -22.54,
          "series": [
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
              "value": 60.11,
              "target": 95,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 45.34,
              "target": 95,
              "volume": 461
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 49.75,
              "target": 95,
              "volume": 402
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 54.65,
              "target": 95,
              "volume": 452
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 63.56,
              "target": 95,
              "volume": 730
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 75.12,
              "target": 95,
              "volume": 422
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 72.46,
              "target": 95,
              "volume": 345
            }
          ]
        },
        "fv_expreso": {
          "value": 88.32,
          "target": 90,
          "volume": 345,
          "status": "warning",
          "delta": -1.68,
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 90.23,
              "target": 90,
              "volume": 340
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 92.52,
              "target": 90,
              "volume": 283
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 89.15,
              "target": 90,
              "volume": 458
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 90.77,
              "target": 90,
              "volume": 366
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 88.8,
              "target": 90,
              "volume": 461
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 87.17,
              "target": 90,
              "volume": 402
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 88.94,
              "target": 90,
              "volume": 452
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 88,
              "target": 90,
              "volume": 730
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 89.62,
              "target": 90,
              "volume": 422
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 88.32,
              "target": 90,
              "volume": 345
            }
          ]
        },
        "volume": 6727,
        "q": {
          "total": 6727,
          "paq_ar": 5385,
          "pas": 1342,
          "expreso": 345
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
          "value": 94.7,
          "target": 95,
          "delta": -0.3,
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
          "volume": 93253
        },
        "fv_paqar": {
          "value": 86.03,
          "target": 90,
          "delta": -3.97,
          "status": "danger",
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
          "volume": 93253
        },
        "sla_pas": {
          "value": 84.68,
          "target": 95,
          "delta": -10.32,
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
          "volume": 24919
        },
        "fv_pas": {
          "value": 63.93,
          "target": 90,
          "delta": -26.07,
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
          "volume": 24919
        },
        "sla_expreso": {
          "value": 64.21,
          "target": 95,
          "volume": 5558,
          "status": "danger",
          "delta": -30.79
        },
        "fv_expreso": {
          "value": 79.44,
          "target": 90,
          "volume": 5558,
          "status": "danger",
          "delta": -10.56
        },
        "volume": 118172,
        "q": {
          "total": 118172,
          "paq_ar": 93253,
          "pas": 24919,
          "expreso": 5558
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 94.79,
          "target": 95,
          "delta": -0.21,
          "status": "warning",
          "series": [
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
              "value": 94.14,
              "target": 95,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.72,
              "target": 95,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 93.3,
              "target": 95,
              "volume": 6088
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 93.13,
              "target": 95,
              "volume": 5924
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.55,
              "target": 95,
              "volume": 4975
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 93.08,
              "target": 95,
              "volume": 4799
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 94.49,
              "target": 95,
              "volume": 4860
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 94.79,
              "target": 95,
              "volume": 4990
            }
          ],
          "volume": 4990
        },
        "fv_paqar": {
          "value": 81.4,
          "target": 90,
          "delta": -8.6,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.36,
              "target": 90,
              "volume": 5714
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.25,
              "target": 90,
              "volume": 7059
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.67,
              "target": 90,
              "volume": 7252
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 83.59,
              "target": 90,
              "volume": 5701
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82,
              "target": 90,
              "volume": 6088
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 83.58,
              "target": 90,
              "volume": 5924
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 85.36,
              "target": 90,
              "volume": 4975
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 85.29,
              "target": 90,
              "volume": 4799
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 83.9,
              "target": 90,
              "volume": 4860
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 81.4,
              "target": 90,
              "volume": 4990
            }
          ],
          "volume": 4990
        },
        "sla_pas": {
          "value": 79.12,
          "target": 95,
          "delta": -15.88,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 73.03,
              "target": 95,
              "volume": 1043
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
              "value": 89.1,
              "target": 95,
              "volume": 1578
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 89.21,
              "target": 95,
              "volume": 746
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.04,
              "target": 95,
              "volume": 1776
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 80.39,
              "target": 95,
              "volume": 1897
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 89.51,
              "target": 95,
              "volume": 895
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 78.46,
              "target": 95,
              "volume": 1314
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 78.57,
              "target": 95,
              "volume": 1279
            }
          ],
          "volume": 1279
        },
        "fv_pas": {
          "value": 64.89,
          "target": 90,
          "delta": -25.11,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 65.18,
              "target": 90,
              "volume": 1043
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
              "value": 65.08,
              "target": 90,
              "volume": 1578
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 61.13,
              "target": 90,
              "volume": 746
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 68.35,
              "target": 90,
              "volume": 1776
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.8,
              "target": 90,
              "volume": 1897
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 53.66,
              "target": 90,
              "volume": 895
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 75.44,
              "target": 90,
              "volume": 1314
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 64.09,
              "target": 90,
              "volume": 1279
            }
          ],
          "volume": 1279
        },
        "sla_expreso": {
          "value": 61.75,
          "target": 95,
          "volume": 285,
          "status": "danger",
          "delta": -33.25,
          "series": [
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
              "value": 61.4,
              "target": 95,
              "volume": 272
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 63.64,
              "target": 95,
              "volume": 341
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 51.86,
              "target": 95,
              "volume": 430
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 65.91,
              "target": 95,
              "volume": 396
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 61.6,
              "target": 95,
              "volume": 513
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 69.69,
              "target": 95,
              "volume": 353
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 61.75,
              "target": 95,
              "volume": 285
            }
          ]
        },
        "fv_expreso": {
          "value": 77.94,
          "target": 90,
          "volume": 285,
          "status": "danger",
          "delta": -12.06,
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 81.44,
              "target": 90,
              "volume": 310
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 74.86,
              "target": 90,
              "volume": 278
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.43,
              "target": 90,
              "volume": 398
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 77.85,
              "target": 90,
              "volume": 272
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 73.63,
              "target": 90,
              "volume": 341
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 71.06,
              "target": 90,
              "volume": 430
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 73.66,
              "target": 90,
              "volume": 396
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 80,
              "target": 90,
              "volume": 513
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 78.39,
              "target": 90,
              "volume": 353
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 77.94,
              "target": 90,
              "volume": 285
            }
          ]
        },
        "volume": 6269,
        "q": {
          "total": 6269,
          "paq_ar": 4990,
          "pas": 1279,
          "expreso": 285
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
          "value": 95.61,
          "target": 95,
          "delta": 0.61,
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
          "volume": 85647
        },
        "fv_paqar": {
          "value": 87.83,
          "target": 90,
          "delta": -2.17,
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
          "volume": 85647
        },
        "sla_pas": {
          "value": 90.19,
          "target": 95,
          "delta": -4.81,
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
          "volume": 19949
        },
        "fv_pas": {
          "value": 72.47,
          "target": 90,
          "delta": -17.53,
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
          "volume": 19949
        },
        "sla_expreso": {
          "value": 76.05,
          "target": 95,
          "volume": 5202,
          "status": "danger",
          "delta": -18.95
        },
        "fv_expreso": {
          "value": 85.06,
          "target": 90,
          "volume": 5202,
          "status": "danger",
          "delta": -4.94
        },
        "volume": 105596,
        "q": {
          "total": 105596,
          "paq_ar": 85647,
          "pas": 19949,
          "expreso": 5202
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.75,
          "target": 95,
          "delta": 1.75,
          "status": "ok",
          "series": [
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
              "value": 95.76,
              "target": 95,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 93.61,
              "target": 95,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.38,
              "target": 95,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 94.15,
              "target": 95,
              "volume": 5757
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 94.52,
              "target": 95,
              "volume": 5251
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.76,
              "target": 95,
              "volume": 4373
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 94.64,
              "target": 95,
              "volume": 4200
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 94.76,
              "target": 95,
              "volume": 3991
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 96.75,
              "target": 95,
              "volume": 4735
            }
          ],
          "volume": 4735
        },
        "fv_paqar": {
          "value": 88.64,
          "target": 90,
          "delta": -1.36,
          "status": "warning",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.8,
              "target": 90,
              "volume": 4128
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.97,
              "target": 90,
              "volume": 7131
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 84.59,
              "target": 90,
              "volume": 6793
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 85.62,
              "target": 90,
              "volume": 4851
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.24,
              "target": 90,
              "volume": 5757
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 88.13,
              "target": 90,
              "volume": 5251
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 87.46,
              "target": 90,
              "volume": 4373
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 88.13,
              "target": 90,
              "volume": 4200
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 88.23,
              "target": 90,
              "volume": 3991
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 88.64,
              "target": 90,
              "volume": 4735
            }
          ],
          "volume": 4735
        },
        "sla_pas": {
          "value": 93.13,
          "target": 95,
          "delta": -1.87,
          "status": "warning",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 89.19,
              "target": 95,
              "volume": 1102
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.2,
              "target": 95,
              "volume": 872
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 88.91,
              "target": 95,
              "volume": 1035
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 84.18,
              "target": 95,
              "volume": 1225
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 80.25,
              "target": 95,
              "volume": 1291
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 82.23,
              "target": 95,
              "volume": 1149
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 87.6,
              "target": 95,
              "volume": 742
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 79.02,
              "target": 95,
              "volume": 521
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 88.1,
              "target": 95,
              "volume": 1128
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 89.49,
              "target": 95,
              "volume": 1096
            }
          ],
          "volume": 1096
        },
        "fv_pas": {
          "value": 77.55,
          "target": 90,
          "delta": -12.45,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 83.01,
              "target": 90,
              "volume": 1102
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 78.54,
              "target": 90,
              "volume": 872
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 78.95,
              "target": 90,
              "volume": 1035
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 78.23,
              "target": 90,
              "volume": 1225
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 72.27,
              "target": 90,
              "volume": 1291
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 73.99,
              "target": 90,
              "volume": 1149
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 68.64,
              "target": 90,
              "volume": 742
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 65.81,
              "target": 90,
              "volume": 521
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 72.17,
              "target": 90,
              "volume": 1128
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 82.1,
              "target": 90,
              "volume": 1096
            }
          ],
          "volume": 1096
        },
        "sla_expreso": {
          "value": 75.19,
          "target": 95,
          "volume": 266,
          "status": "danger",
          "delta": -19.81,
          "series": [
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
              "value": 73.99,
              "target": 95,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 77.49,
              "target": 95,
              "volume": 342
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 64.8,
              "target": 95,
              "volume": 321
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 70.54,
              "target": 95,
              "volume": 370
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 80.25,
              "target": 95,
              "volume": 481
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 75.38,
              "target": 95,
              "volume": 329
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 75.19,
              "target": 95,
              "volume": 266
            }
          ]
        },
        "fv_expreso": {
          "value": 92.75,
          "target": 90,
          "volume": 266,
          "status": "ok",
          "delta": 2.75,
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 85.16,
              "target": 90,
              "volume": 246
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.08,
              "target": 90,
              "volume": 221
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 86.14,
              "target": 90,
              "volume": 377
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 82.04,
              "target": 90,
              "volume": 273
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 86.03,
              "target": 90,
              "volume": 342
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 87.24,
              "target": 90,
              "volume": 321
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 86.34,
              "target": 90,
              "volume": 370
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 81.42,
              "target": 90,
              "volume": 481
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 81.12,
              "target": 90,
              "volume": 329
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 92.75,
              "target": 90,
              "volume": 266
            }
          ]
        },
        "volume": 5831,
        "q": {
          "total": 5831,
          "paq_ar": 4735,
          "pas": 1096,
          "expreso": 266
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
          "value": 95.95,
          "target": 95,
          "delta": 0.95,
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
          "volume": 102865
        },
        "fv_paqar": {
          "value": 86.94,
          "target": 90,
          "delta": -3.06,
          "status": "danger",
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
          "volume": 102865
        },
        "sla_pas": {
          "value": 93.64,
          "target": 95,
          "delta": -1.36,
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
          "volume": 21911
        },
        "fv_pas": {
          "value": 66.9,
          "target": 90,
          "delta": -23.1,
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
          "volume": 21911
        },
        "sla_expreso": {
          "value": 79.96,
          "target": 95,
          "volume": 9170,
          "status": "danger",
          "delta": -15.04
        },
        "fv_expreso": {
          "value": 80.8,
          "target": 90,
          "volume": 9170,
          "status": "danger",
          "delta": -9.2
        },
        "volume": 124776,
        "q": {
          "total": 124776,
          "paq_ar": 102865,
          "pas": 21911,
          "expreso": 9170
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.77,
          "target": 95,
          "delta": 1.77,
          "status": "ok",
          "series": [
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
              "value": 95.6,
              "target": 95,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.91,
              "target": 95,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.92,
              "target": 95,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 94.56,
              "target": 95,
              "volume": 6530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 93.63,
              "target": 95,
              "volume": 6389
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 95.05,
              "target": 95,
              "volume": 5353
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 96.2,
              "target": 95,
              "volume": 5346
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 97.04,
              "target": 95,
              "volume": 5101
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 96.77,
              "target": 95,
              "volume": 5573
            }
          ],
          "volume": 5573
        },
        "fv_paqar": {
          "value": 86.47,
          "target": 90,
          "delta": -3.53,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 88.59,
              "target": 90,
              "volume": 5398
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 87.81,
              "target": 90,
              "volume": 7804
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.15,
              "target": 90,
              "volume": 8304
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 87.07,
              "target": 90,
              "volume": 5935
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.42,
              "target": 90,
              "volume": 6530
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 86,
              "target": 90,
              "volume": 6389
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 86.79,
              "target": 90,
              "volume": 5353
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 81.91,
              "target": 90,
              "volume": 5346
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 85.87,
              "target": 90,
              "volume": 5101
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 86.47,
              "target": 90,
              "volume": 5573
            }
          ],
          "volume": 5573
        },
        "sla_pas": {
          "value": 90.58,
          "target": 95,
          "delta": -4.42,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 91.07,
              "target": 95,
              "volume": 1407
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 90.76,
              "target": 95,
              "volume": 1324
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 94.28,
              "target": 95,
              "volume": 1173
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 93.78,
              "target": 95,
              "volume": 1268
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 85.55,
              "target": 95,
              "volume": 1207
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 85.56,
              "target": 95,
              "volume": 1321
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 94.98,
              "target": 95,
              "volume": 1102
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 82.37,
              "target": 95,
              "volume": 472
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 93.39,
              "target": 95,
              "volume": 1376
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 83.11,
              "target": 95,
              "volume": 841
            }
          ],
          "volume": 841
        },
        "fv_pas": {
          "value": 66.83,
          "target": 90,
          "delta": -23.17,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 72.3,
              "target": 90,
              "volume": 1407
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 77.03,
              "target": 90,
              "volume": 1324
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 71.71,
              "target": 90,
              "volume": 1173
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 66.84,
              "target": 90,
              "volume": 1268
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 74.2,
              "target": 90,
              "volume": 1207
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 66.61,
              "target": 90,
              "volume": 1321
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 69.16,
              "target": 90,
              "volume": 1102
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 52.6,
              "target": 90,
              "volume": 472
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 77.88,
              "target": 90,
              "volume": 1376
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 75.18,
              "target": 90,
              "volume": 841
            }
          ],
          "volume": 841
        },
        "sla_expreso": {
          "value": 82.54,
          "target": 95,
          "volume": 464,
          "status": "danger",
          "delta": -12.46,
          "series": [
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
              "value": 74.74,
              "target": 95,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.23,
              "target": 95,
              "volume": 574
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 71.87,
              "target": 95,
              "volume": 544
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 82.34,
              "target": 95,
              "volume": 606
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 84.5,
              "target": 95,
              "volume": 871
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 85.24,
              "target": 95,
              "volume": 603
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 82.54,
              "target": 95,
              "volume": 464
            }
          ]
        },
        "fv_expreso": {
          "value": 74.42,
          "target": 90,
          "volume": 464,
          "status": "danger",
          "delta": -15.58,
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 84.34,
              "target": 90,
              "volume": 469
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 81.89,
              "target": 90,
              "volume": 397
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 85.05,
              "target": 90,
              "volume": 639
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 82.87,
              "target": 90,
              "volume": 483
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 81.47,
              "target": 90,
              "volume": 574
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 89.34,
              "target": 90,
              "volume": 544
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 81.55,
              "target": 90,
              "volume": 606
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 64.62,
              "target": 90,
              "volume": 871
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 74.93,
              "target": 90,
              "volume": 603
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 74.42,
              "target": 90,
              "volume": 464
            }
          ]
        },
        "volume": 6414,
        "q": {
          "total": 6414,
          "paq_ar": 5573,
          "pas": 841,
          "expreso": 464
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
          "value": 96.35,
          "target": 95,
          "delta": 1.35,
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
          "volume": 37228
        },
        "fv_paqar": {
          "value": 83.8,
          "target": 90,
          "delta": -6.2,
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
          "volume": 37228
        },
        "sla_pas": {
          "value": 85.94,
          "target": 95,
          "delta": -9.06,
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
          "volume": 1074
        },
        "fv_pas": {
          "value": 61.45,
          "target": 90,
          "delta": -28.55,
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
          "volume": 1074
        },
        "sla_expreso": {
          "value": 59.06,
          "target": 95,
          "volume": 1407,
          "status": "danger",
          "delta": -35.94
        },
        "fv_expreso": {
          "value": 80.49,
          "target": 90,
          "volume": 1407,
          "status": "danger",
          "delta": -9.51
        },
        "volume": 38302,
        "q": {
          "total": 38302,
          "paq_ar": 37228,
          "pas": 1074,
          "expreso": 1407
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.31,
          "target": 95,
          "delta": 2.31,
          "status": "ok",
          "series": [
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
              "value": 95.94,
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
              "value": 97.15,
              "target": 95,
              "volume": 2382
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 96.74,
              "target": 95,
              "volume": 2148
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 96.25,
              "target": 95,
              "volume": 1839
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 96.01,
              "target": 95,
              "volume": 1679
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 97.05,
              "target": 95,
              "volume": 1629
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 97.31,
              "target": 95,
              "volume": 1823
            }
          ],
          "volume": 1823
        },
        "fv_paqar": {
          "value": 81.11,
          "target": 90,
          "delta": -8.89,
          "status": "danger",
          "series": [
            {
              "dateLabel": "15 Dic",
              "isoDate": "2026-12-15",
              "value": 83.69,
              "target": 90,
              "volume": 1983
            },
            {
              "dateLabel": "16 Dic",
              "isoDate": "2026-12-16",
              "value": 86.68,
              "target": 90,
              "volume": 3169
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 80.17,
              "target": 90,
              "volume": 2782
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 81.08,
              "target": 90,
              "volume": 2146
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 82.38,
              "target": 90,
              "volume": 2382
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 81.46,
              "target": 90,
              "volume": 2148
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 82.84,
              "target": 90,
              "volume": 1839
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 86.19,
              "target": 90,
              "volume": 1679
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 84.39,
              "target": 90,
              "volume": 1629
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 81.11,
              "target": 90,
              "volume": 1823
            }
          ],
          "volume": 1823
        },
        "sla_pas": {
          "value": 92.98,
          "target": 95,
          "delta": -2.02,
          "status": "warning",
          "series": [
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
              "value": 75.73,
              "target": 95,
              "volume": 61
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
              "value": 88.79,
              "target": 95,
              "volume": 79
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 69.42,
              "target": 95,
              "volume": 63
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 93.01,
              "target": 95,
              "volume": 38
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 87.78,
              "target": 95,
              "volume": 34
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 100,
              "target": 95,
              "volume": 35
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 68.53,
              "target": 95,
              "volume": 114
            }
          ],
          "volume": 114
        },
        "fv_pas": {
          "value": 72.81,
          "target": 90,
          "delta": -17.19,
          "status": "danger",
          "series": [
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
              "value": 55.59,
              "target": 90,
              "volume": 61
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
              "value": 46.24,
              "target": 90,
              "volume": 79
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 79.67,
              "target": 90,
              "volume": 63
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 41.91,
              "target": 90,
              "volume": 38
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 65.28,
              "target": 90,
              "volume": 34
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 50.64,
              "target": 90,
              "volume": 35
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 72.97,
              "target": 90,
              "volume": 114
            }
          ],
          "volume": 114
        },
        "sla_expreso": {
          "value": 57.89,
          "target": 95,
          "volume": 57,
          "status": "danger",
          "delta": -37.11,
          "series": [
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
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 61,
              "target": 95,
              "volume": 100
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 47.78,
              "target": 95,
              "volume": 90
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 66.43,
              "target": 95,
              "volume": 140
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 76,
              "target": 95,
              "volume": 75
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 57.89,
              "target": 95,
              "volume": 57
            }
          ]
        },
        "fv_expreso": {
          "value": 63.64,
          "target": 90,
          "volume": 57,
          "status": "danger",
          "delta": -26.36,
          "series": [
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
              "value": 79.41,
              "target": 90,
              "volume": 60
            },
            {
              "dateLabel": "17 Dic",
              "isoDate": "2026-12-17",
              "value": 83.02,
              "target": 90,
              "volume": 110
            },
            {
              "dateLabel": "18 Dic",
              "isoDate": "2026-12-18",
              "value": 82.5,
              "target": 90,
              "volume": 70
            },
            {
              "dateLabel": "21 Dic",
              "isoDate": "2026-12-21",
              "value": 69.49,
              "target": 90,
              "volume": 96
            },
            {
              "dateLabel": "22 Dic",
              "isoDate": "2026-12-22",
              "value": 81.82,
              "target": 90,
              "volume": 100
            },
            {
              "dateLabel": "23 Dic",
              "isoDate": "2026-12-23",
              "value": 83.33,
              "target": 90,
              "volume": 90
            },
            {
              "dateLabel": "24 Dic",
              "isoDate": "2026-12-24",
              "value": 86.3,
              "target": 90,
              "volume": 140
            },
            {
              "dateLabel": "28 Dic",
              "isoDate": "2026-12-28",
              "value": 74.29,
              "target": 90,
              "volume": 75
            },
            {
              "dateLabel": "29 Dic",
              "isoDate": "2026-12-29",
              "value": 63.64,
              "target": 90,
              "volume": 57
            }
          ]
        },
        "volume": 1937,
        "q": {
          "total": 1937,
          "paq_ar": 1823,
          "pas": 114,
          "expreso": 57
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "15 Dic",
          94.4,
          26538
        ],
        [
          "16 Dic",
          95.23,
          40054
        ],
        [
          "17 Dic",
          94.01,
          39661
        ],
        [
          "18 Dic",
          93.23,
          29110
        ],
        [
          "21 Dic",
          92.85,
          32735
        ],
        [
          "22 Dic",
          92.75,
          30927
        ],
        [
          "23 Dic",
          93.35,
          26056
        ],
        [
          "24 Dic",
          93.2,
          25103
        ],
        [
          "28 Dic",
          95.06,
          24117
        ],
        [
          "29 Dic",
          95.82,
          26958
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
          "15 Dic",
          88.18,
          26538
        ],
        [
          "16 Dic",
          87.77,
          40054
        ],
        [
          "17 Dic",
          85.46,
          39661
        ],
        [
          "18 Dic",
          86.17,
          29110
        ],
        [
          "21 Dic",
          85,
          32735
        ],
        [
          "22 Dic",
          85.95,
          30927
        ],
        [
          "23 Dic",
          86.97,
          26056
        ],
        [
          "24 Dic",
          85.28,
          25103
        ],
        [
          "28 Dic",
          86.51,
          24117
        ],
        [
          "29 Dic",
          86.03,
          26958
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
          "15 Dic",
          84.52,
          6706
        ],
        [
          "16 Dic",
          86.19,
          6525
        ],
        [
          "17 Dic",
          89.77,
          6319
        ],
        [
          "18 Dic",
          86.63,
          6223
        ],
        [
          "21 Dic",
          90.2,
          5275
        ],
        [
          "22 Dic",
          89.62,
          8115
        ],
        [
          "23 Dic",
          88.55,
          6155
        ],
        [
          "24 Dic",
          84.84,
          3420
        ],
        [
          "28 Dic",
          88.25,
          6383
        ],
        [
          "29 Dic",
          86.82,
          5337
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
          "15 Dic",
          70.71,
          6706
        ],
        [
          "16 Dic",
          68.74,
          6525
        ],
        [
          "17 Dic",
          68.3,
          6319
        ],
        [
          "18 Dic",
          69.32,
          6223
        ],
        [
          "21 Dic",
          69.76,
          5275
        ],
        [
          "22 Dic",
          69.45,
          8115
        ],
        [
          "23 Dic",
          66.6,
          6155
        ],
        [
          "24 Dic",
          62.25,
          3420
        ],
        [
          "28 Dic",
          71.14,
          6383
        ],
        [
          "29 Dic",
          70.26,
          5337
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
          65.74,
          1690
        ],
        [
          "21 Dic",
          67.45,
          2077
        ],
        [
          "22 Dic",
          59.52,
          2080
        ],
        [
          "23 Dic",
          68.56,
          2201
        ],
        [
          "24 Dic",
          73.16,
          3141
        ],
        [
          "28 Dic",
          76.46,
          2031
        ],
        [
          "29 Dic",
          71.43,
          1603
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
          "15 Dic",
          85.26,
          1676
        ],
        [
          "16 Dic",
          83.48,
          1418
        ],
        [
          "17 Dic",
          84.69,
          2291
        ],
        [
          "18 Dic",
          84.26,
          1690
        ],
        [
          "21 Dic",
          81.49,
          2077
        ],
        [
          "22 Dic",
          84.33,
          2080
        ],
        [
          "23 Dic",
          82.63,
          2201
        ],
        [
          "24 Dic",
          78.22,
          3141
        ],
        [
          "28 Dic",
          81.18,
          2031
        ],
        [
          "29 Dic",
          81.66,
          1603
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
      "latest": 2.86,
      "prev": 2.89,
      "delta": -0.03,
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
        ]
      ]
    },
    "lt_expreso": {
      "latest": 2.21,
      "prev": 2.26,
      "delta": -0.05,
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
        ]
      ]
    },
    "volumen_impuesto": {
      "mes_total": 2472640,
      "mes_prev": 2420411,
      "mes_delta_pct": 2.2,
      "mes_clasico": 2261598,
      "mes_expreso": 145636,
      "mes_nd": 65406,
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
          2472640
        ]
      ],
      "dia_op_nro": 18,
      "dia_total": 120427,
      "dia_prev": 174959,
      "dia_delta_pct": -31.2,
      "dia_clasico": 108582,
      "dia_expreso": 6880,
      "dia_nd": 4965,
      "dia_series": [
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
        ],
        [
          "Día 14",
          124669
        ],
        [
          "Día 15",
          104957
        ],
        [
          "Día 16",
          26497
        ],
        [
          "Día 17",
          174959
        ],
        [
          "Día 18",
          120427
        ]
      ]
    }
  }
};