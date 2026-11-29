window.PBA_DATA = {
  "region": "Región PBA",
  "regionFull": "Provincia de Buenos Aires / La Pampa",
  "maestroLastUpload": "27/11/2026 13:39 hs",
  "lastSyncMoment": "29/11/2026 20:19 hs",
  "lastUpdate": "27/11/2026 13:39 hs",
  "pureDayLabel": "Día Hábil Anterior (26/11/2026)",
  "monthLabel": "Mes en Curso Acumulado (Noviembre 2026)",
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
      "periodDetail": "Acumulado Noviembre 2026",
      "totalVolume": 466589,
      "vencidos": 466589,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 466589,
        "paq_ar": 388514,
        "pas": 78075,
        "expreso": 19912
      },
      "sla_paqar": {
        "value": 97.45,
        "target": 95,
        "volume": 388514,
        "status": "ok",
        "delta": 2.45,
        "activacion": 97.41,
        "encaminamiento": 97.38
      },
      "sla_clasico": {
        "value": 98.46,
        "target": 95,
        "status": "ok",
        "delta": 3.46
      },
      "sla_expreso": {
        "value": 80.18,
        "target": 95,
        "volume": 19912,
        "status": "danger",
        "delta": -14.82
      },
      "fv_expreso": {
        "value": 85.39,
        "target": 90,
        "volume": 19912,
        "status": "danger",
        "delta": -4.61
      },
      "fv_paqar": {
        "value": 88.76,
        "target": 90,
        "volume": 169895,
        "status": "warning",
        "delta": -1.24
      },
      "sla_pas": {
        "value": 88.69,
        "target": 95,
        "volume": 78075,
        "status": "warning",
        "delta": -6.31
      },
      "fv_pas": {
        "value": 63.94,
        "target": 90,
        "volume": 78075,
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
      "periodDetail": "26/11/2026 (Última jornada cerrada)",
      "totalVolume": 25992,
      "vencidos": 25992,
      "backlog": 1224,
      "a_vencer": 150002,
      "guarda_vencida": 1292,
      "q": {
        "total": 25992,
        "paq_ar": 20897,
        "pas": 5095,
        "expreso": 988
      },
      "sla_paqar": {
        "value": 97.13,
        "target": 95,
        "volume": 20897,
        "status": "ok",
        "delta": 2.13,
        "activacion": 97.28,
        "encaminamiento": 97.26
      },
      "sla_clasico": {
        "value": 98.5,
        "target": 95,
        "status": "ok",
        "delta": 3.5
      },
      "sla_expreso": {
        "value": 75,
        "target": 95,
        "volume": 988,
        "status": "danger",
        "delta": -20
      },
      "fv_expreso": {
        "value": 84.91,
        "target": 90,
        "volume": 988,
        "status": "danger",
        "delta": -5.09
      },
      "fv_paqar": {
        "value": 88.84,
        "target": 90,
        "volume": 24295,
        "status": "warning",
        "delta": -1.16
      },
      "sla_pas": {
        "value": 79.92,
        "target": 95,
        "volume": 5095,
        "status": "danger",
        "delta": -15.08
      },
      "fv_pas": {
        "value": 64.08,
        "target": 90,
        "volume": 5095,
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
          "value": 97.03,
          "target": 95,
          "delta": 2.03,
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
          "volume": 63756
        },
        "fv_paqar": {
          "value": 90.06,
          "target": 90,
          "delta": 0.06,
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
          "volume": 63756
        },
        "sla_pas": {
          "value": 85.02,
          "target": 95,
          "delta": -9.98,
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
          "volume": 11705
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
          "volume": 11705
        },
        "sla_expreso": {
          "value": 69.85,
          "target": 95,
          "volume": 2451,
          "status": "danger",
          "delta": -25.15
        },
        "fv_expreso": {
          "value": 87.52,
          "target": 90,
          "volume": 2451,
          "status": "warning",
          "delta": -2.48
        },
        "volume": 75461,
        "q": {
          "total": 75461,
          "paq_ar": 63756,
          "pas": 11705,
          "expreso": 2451
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 95.84,
          "target": 95,
          "delta": 0.84,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 97.96,
              "target": 95,
              "volume": 4226
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 96.86,
              "target": 95,
              "volume": 4110
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 97.4,
              "target": 95,
              "volume": 3808
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 96.58,
              "target": 95,
              "volume": 4070
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.66,
              "target": 95,
              "volume": 5253
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.55,
              "target": 95,
              "volume": 6495
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 96.77,
              "target": 95,
              "volume": 4798
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.01,
              "target": 95,
              "volume": 4351
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.61,
              "target": 95,
              "volume": 4106
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 95.84,
              "target": 95,
              "volume": 3343
            }
          ],
          "volume": 3343
        },
        "fv_paqar": {
          "value": 90.18,
          "target": 90,
          "delta": 0.18,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 90.85,
              "target": 90,
              "volume": 4226
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 88.37,
              "target": 90,
              "volume": 4110
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 88.26,
              "target": 90,
              "volume": 3808
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 89.57,
              "target": 90,
              "volume": 4070
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 90.89,
              "target": 90,
              "volume": 5253
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 90.01,
              "target": 90,
              "volume": 6495
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 90.5,
              "target": 90,
              "volume": 4798
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 89.1,
              "target": 90,
              "volume": 4351
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.43,
              "target": 90,
              "volume": 4106
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.18,
              "target": 90,
              "volume": 3343
            }
          ],
          "volume": 3343
        },
        "sla_pas": {
          "value": 88.36,
          "target": 95,
          "delta": -6.64,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 58.36,
              "target": 95,
              "volume": 640
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 59.67,
              "target": 95,
              "volume": 564
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 66.95,
              "target": 95,
              "volume": 348
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 68.19,
              "target": 95,
              "volume": 622
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 87.94,
              "target": 95,
              "volume": 876
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.1,
              "target": 95,
              "volume": 825
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.5,
              "target": 95,
              "volume": 789
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 81.27,
              "target": 95,
              "volume": 788
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 92.23,
              "target": 95,
              "volume": 744
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.76,
              "target": 95,
              "volume": 945
            }
          ],
          "volume": 945
        },
        "fv_pas": {
          "value": 70.26,
          "target": 90,
          "delta": -19.74,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 67.68,
              "target": 90,
              "volume": 640
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 64.06,
              "target": 90,
              "volume": 564
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 75.64,
              "target": 90,
              "volume": 348
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 73.45,
              "target": 90,
              "volume": 622
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 81.13,
              "target": 90,
              "volume": 876
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 76.44,
              "target": 90,
              "volume": 825
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 75.82,
              "target": 90,
              "volume": 789
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 75.61,
              "target": 90,
              "volume": 788
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 65.13,
              "target": 90,
              "volume": 744
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 82.63,
              "target": 90,
              "volume": 945
            }
          ],
          "volume": 945
        },
        "sla_expreso": {
          "value": 53.6,
          "target": 95,
          "volume": 125,
          "status": "danger",
          "delta": -41.4,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 83.33,
              "target": 95,
              "volume": 144
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 66.67,
              "target": 95,
              "volume": 174
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 79.64,
              "target": 95,
              "volume": 167
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 78.72,
              "target": 95,
              "volume": 235
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 69.57,
              "target": 95,
              "volume": 161
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 69.42,
              "target": 95,
              "volume": 206
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 67.11,
              "target": 95,
              "volume": 149
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 66.94,
              "target": 95,
              "volume": 124
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 62.32,
              "target": 95,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 53.6,
              "target": 95,
              "volume": 125
            }
          ]
        },
        "fv_expreso": {
          "value": 75.56,
          "target": 90,
          "volume": 125,
          "status": "danger",
          "delta": -14.44,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 88.66,
              "target": 90,
              "volume": 144
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 82.86,
              "target": 90,
              "volume": 174
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.05,
              "target": 90,
              "volume": 167
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 85.19,
              "target": 90,
              "volume": 235
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 93.07,
              "target": 90,
              "volume": 161
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.57,
              "target": 90,
              "volume": 206
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 87.37,
              "target": 90,
              "volume": 149
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.14,
              "target": 90,
              "volume": 124
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.11,
              "target": 90,
              "volume": 138
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 75.56,
              "target": 90,
              "volume": 125
            }
          ]
        },
        "volume": 4288,
        "q": {
          "total": 4288,
          "paq_ar": 3343,
          "pas": 945,
          "expreso": 125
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
          "value": 97.22,
          "target": 95,
          "delta": 2.22,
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
          "volume": 76973
        },
        "fv_paqar": {
          "value": 89.02,
          "target": 90,
          "delta": -0.98,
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
          "volume": 76973
        },
        "sla_pas": {
          "value": 96.94,
          "target": 95,
          "delta": 1.94,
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
          "volume": 21327
        },
        "fv_pas": {
          "value": 64.94,
          "target": 90,
          "delta": -25.06,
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
          "volume": 21327
        },
        "sla_expreso": {
          "value": 81.14,
          "target": 95,
          "volume": 4141,
          "status": "danger",
          "delta": -13.86
        },
        "fv_expreso": {
          "value": 90.23,
          "target": 90,
          "volume": 4141,
          "status": "ok",
          "delta": 0.23
        },
        "volume": 98300,
        "q": {
          "total": 98300,
          "paq_ar": 76973,
          "pas": 21327,
          "expreso": 4141
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.74,
          "target": 95,
          "delta": 2.74,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 96.56,
              "target": 95,
              "volume": 5091
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 97.69,
              "target": 95,
              "volume": 4941
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 97.34,
              "target": 95,
              "volume": 4543
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 97.28,
              "target": 95,
              "volume": 5364
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.4,
              "target": 95,
              "volume": 5306
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.68,
              "target": 95,
              "volume": 8106
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.08,
              "target": 95,
              "volume": 5934
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 96.73,
              "target": 95,
              "volume": 4991
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.49,
              "target": 95,
              "volume": 4906
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.74,
              "target": 95,
              "volume": 4163
            }
          ],
          "volume": 4163
        },
        "fv_paqar": {
          "value": 88.86,
          "target": 90,
          "delta": -1.14,
          "status": "warning",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 88.87,
              "target": 90,
              "volume": 5091
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 88.7,
              "target": 90,
              "volume": 4941
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 89.1,
              "target": 90,
              "volume": 4543
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 86.98,
              "target": 90,
              "volume": 5364
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 89.06,
              "target": 90,
              "volume": 5306
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.05,
              "target": 90,
              "volume": 8106
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.7,
              "target": 90,
              "volume": 5934
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 89.01,
              "target": 90,
              "volume": 4991
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 89.37,
              "target": 90,
              "volume": 4906
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.86,
              "target": 90,
              "volume": 4163
            }
          ],
          "volume": 4163
        },
        "sla_pas": {
          "value": 95.37,
          "target": 95,
          "delta": 0.37,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 84.9,
              "target": 95,
              "volume": 587
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 95.03,
              "target": 95,
              "volume": 457
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 96.48,
              "target": 95,
              "volume": 1420
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 91.52,
              "target": 95,
              "volume": 1330
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 93.53,
              "target": 95,
              "volume": 1484
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.09,
              "target": 95,
              "volume": 1734
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 99.06,
              "target": 95,
              "volume": 1615
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 94.73,
              "target": 95,
              "volume": 1292
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 98.52,
              "target": 95,
              "volume": 1813
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.04,
              "target": 95,
              "volume": 1474
            }
          ],
          "volume": 1474
        },
        "fv_pas": {
          "value": 63.98,
          "target": 90,
          "delta": -26.02,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 72.63,
              "target": 90,
              "volume": 587
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 64.08,
              "target": 90,
              "volume": 457
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 75.1,
              "target": 90,
              "volume": 1420
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 68.8,
              "target": 90,
              "volume": 1330
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 71.29,
              "target": 90,
              "volume": 1484
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 68.55,
              "target": 90,
              "volume": 1734
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 69.49,
              "target": 90,
              "volume": 1615
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 69.9,
              "target": 90,
              "volume": 1292
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 63.99,
              "target": 90,
              "volume": 1813
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 77.13,
              "target": 90,
              "volume": 1474
            }
          ],
          "volume": 1474
        },
        "sla_expreso": {
          "value": 78.44,
          "target": 95,
          "volume": 167,
          "status": "danger",
          "delta": -16.56,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 79.2,
              "target": 95,
              "volume": 226
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 77.65,
              "target": 95,
              "volume": 255
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 83.38,
              "target": 95,
              "volume": 331
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 85.81,
              "target": 95,
              "volume": 437
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 84.05,
              "target": 95,
              "volume": 257
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.34,
              "target": 95,
              "volume": 347
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 81.97,
              "target": 95,
              "volume": 233
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.92,
              "target": 95,
              "volume": 208
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 77.25,
              "target": 95,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 78.44,
              "target": 95,
              "volume": 167
            }
          ]
        },
        "fv_expreso": {
          "value": 83.78,
          "target": 90,
          "volume": 167,
          "status": "danger",
          "delta": -6.22,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 86.44,
              "target": 90,
              "volume": 226
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 87.18,
              "target": 90,
              "volume": 255
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 90.28,
              "target": 90,
              "volume": 331
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 90.53,
              "target": 90,
              "volume": 437
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 94.74,
              "target": 90,
              "volume": 257
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 93.1,
              "target": 90,
              "volume": 347
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.28,
              "target": 90,
              "volume": 233
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.35,
              "target": 90,
              "volume": 208
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.15,
              "target": 90,
              "volume": 211
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 83.78,
              "target": 90,
              "volume": 167
            }
          ]
        },
        "volume": 5637,
        "q": {
          "total": 5637,
          "paq_ar": 4163,
          "pas": 1474,
          "expreso": 167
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
          "value": 97.56,
          "target": 95,
          "delta": 2.56,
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
          "volume": 67798
        },
        "fv_paqar": {
          "value": 88.07,
          "target": 90,
          "delta": -1.93,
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
          "volume": 67798
        },
        "sla_pas": {
          "value": 80.55,
          "target": 95,
          "delta": -14.45,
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
          "volume": 15649
        },
        "fv_pas": {
          "value": 60.41,
          "target": 90,
          "delta": -29.59,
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
          "volume": 15649
        },
        "sla_expreso": {
          "value": 74.21,
          "target": 95,
          "volume": 3180,
          "status": "danger",
          "delta": -20.79
        },
        "fv_expreso": {
          "value": 81.97,
          "target": 90,
          "volume": 3180,
          "status": "danger",
          "delta": -8.03
        },
        "volume": 83447,
        "q": {
          "total": 83447,
          "paq_ar": 67798,
          "pas": 15649,
          "expreso": 3180
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.61,
          "target": 95,
          "delta": 1.61,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 98.33,
              "target": 95,
              "volume": 4308
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 97.73,
              "target": 95,
              "volume": 4134
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 97.97,
              "target": 95,
              "volume": 4096
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 97.22,
              "target": 95,
              "volume": 4424
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.94,
              "target": 95,
              "volume": 5724
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.72,
              "target": 95,
              "volume": 6620
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 98.22,
              "target": 95,
              "volume": 5400
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.94,
              "target": 95,
              "volume": 4372
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 96.74,
              "target": 95,
              "volume": 4418
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 96.61,
              "target": 95,
              "volume": 3600
            }
          ],
          "volume": 3600
        },
        "fv_paqar": {
          "value": 88.26,
          "target": 90,
          "delta": -1.74,
          "status": "warning",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 87.5,
              "target": 90,
              "volume": 4308
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 86.44,
              "target": 90,
              "volume": 4134
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 87.99,
              "target": 90,
              "volume": 4096
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 86.2,
              "target": 90,
              "volume": 4424
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 87.85,
              "target": 90,
              "volume": 5724
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.88,
              "target": 90,
              "volume": 6620
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.63,
              "target": 90,
              "volume": 5400
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 87.65,
              "target": 90,
              "volume": 4372
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 87.23,
              "target": 90,
              "volume": 4418
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.26,
              "target": 90,
              "volume": 3600
            }
          ],
          "volume": 3600
        },
        "sla_pas": {
          "value": 82.33,
          "target": 95,
          "delta": -12.67,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 56.75,
              "target": 95,
              "volume": 931
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 60.83,
              "target": 95,
              "volume": 606
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 72.73,
              "target": 95,
              "volume": 569
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 84.31,
              "target": 95,
              "volume": 132
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 79.95,
              "target": 95,
              "volume": 805
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.91,
              "target": 95,
              "volume": 1422
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 76.11,
              "target": 95,
              "volume": 1406
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.98,
              "target": 95,
              "volume": 1218
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 77.62,
              "target": 95,
              "volume": 1187
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.84,
              "target": 95,
              "volume": 730
            }
          ],
          "volume": 730
        },
        "fv_pas": {
          "value": 68.63,
          "target": 90,
          "delta": -21.37,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 64.78,
              "target": 90,
              "volume": 931
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 65.56,
              "target": 90,
              "volume": 606
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 62.38,
              "target": 90,
              "volume": 569
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 59.89,
              "target": 90,
              "volume": 132
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 65.24,
              "target": 90,
              "volume": 805
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 64.27,
              "target": 90,
              "volume": 1422
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 59.91,
              "target": 90,
              "volume": 1406
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 66.83,
              "target": 90,
              "volume": 1218
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 69.83,
              "target": 90,
              "volume": 1187
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 68.26,
              "target": 90,
              "volume": 730
            }
          ],
          "volume": 730
        },
        "sla_expreso": {
          "value": 65.45,
          "target": 95,
          "volume": 165,
          "status": "danger",
          "delta": -29.55,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 84.88,
              "target": 95,
              "volume": 172
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 77.23,
              "target": 95,
              "volume": 224
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 78.54,
              "target": 95,
              "volume": 233
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 76.07,
              "target": 95,
              "volume": 305
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 69.11,
              "target": 95,
              "volume": 191
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 78.3,
              "target": 95,
              "volume": 235
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 80.92,
              "target": 95,
              "volume": 173
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 82.05,
              "target": 95,
              "volume": 156
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 68.57,
              "target": 95,
              "volume": 210
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 65.45,
              "target": 95,
              "volume": 165
            }
          ]
        },
        "fv_expreso": {
          "value": 73.97,
          "target": 90,
          "volume": 165,
          "status": "danger",
          "delta": -16.03,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 80,
              "target": 90,
              "volume": 172
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 81.29,
              "target": 90,
              "volume": 224
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.26,
              "target": 90,
              "volume": 233
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 76.67,
              "target": 90,
              "volume": 305
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 77.19,
              "target": 90,
              "volume": 191
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.33,
              "target": 90,
              "volume": 235
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 79.82,
              "target": 90,
              "volume": 173
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 80.41,
              "target": 90,
              "volume": 156
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 79.41,
              "target": 90,
              "volume": 210
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 73.97,
              "target": 90,
              "volume": 165
            }
          ]
        },
        "volume": 4330,
        "q": {
          "total": 4330,
          "paq_ar": 3600,
          "pas": 730,
          "expreso": 165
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
          "value": 97.71,
          "target": 95,
          "delta": 2.71,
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
          "volume": 67353
        },
        "fv_paqar": {
          "value": 89.67,
          "target": 90,
          "delta": -0.33,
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
          "volume": 67353
        },
        "sla_pas": {
          "value": 92.17,
          "target": 95,
          "delta": -2.83,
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
          "volume": 13527
        },
        "fv_pas": {
          "value": 70.19,
          "target": 90,
          "delta": -19.81,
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
          "volume": 13527
        },
        "sla_expreso": {
          "value": 83.97,
          "target": 95,
          "volume": 3231,
          "status": "danger",
          "delta": -11.03
        },
        "fv_expreso": {
          "value": 86.27,
          "target": 90,
          "volume": 3231,
          "status": "danger",
          "delta": -3.73
        },
        "volume": 80880,
        "q": {
          "total": 80880,
          "paq_ar": 67353,
          "pas": 13527,
          "expreso": 3231
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.26,
          "target": 95,
          "delta": 2.26,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 97.83,
              "target": 95,
              "volume": 4421
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 98,
              "target": 95,
              "volume": 4304
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 98.03,
              "target": 95,
              "volume": 4017
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 97.21,
              "target": 95,
              "volume": 4368
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.53,
              "target": 95,
              "volume": 5058
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.9,
              "target": 95,
              "volume": 6720
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.3,
              "target": 95,
              "volume": 4925
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.06,
              "target": 95,
              "volume": 4594
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 98.46,
              "target": 95,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.26,
              "target": 95,
              "volume": 3653
            }
          ],
          "volume": 3653
        },
        "fv_paqar": {
          "value": 90.29,
          "target": 90,
          "delta": 0.29,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 89.56,
              "target": 90,
              "volume": 4421
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 90.06,
              "target": 90,
              "volume": 4304
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 90.39,
              "target": 90,
              "volume": 4017
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 87.85,
              "target": 90,
              "volume": 4368
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 88.84,
              "target": 90,
              "volume": 5058
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.78,
              "target": 90,
              "volume": 6720
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 89.33,
              "target": 90,
              "volume": 4925
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 90.03,
              "target": 90,
              "volume": 4594
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 90.34,
              "target": 90,
              "volume": 4342
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 90.29,
              "target": 90,
              "volume": 3653
            }
          ],
          "volume": 3653
        },
        "sla_pas": {
          "value": 78.84,
          "target": 95,
          "delta": -16.16,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 76.85,
              "target": 95,
              "volume": 608
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 85.06,
              "target": 95,
              "volume": 386
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.24,
              "target": 95,
              "volume": 493
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 93.39,
              "target": 95,
              "volume": 577
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.33,
              "target": 95,
              "volume": 927
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 85.62,
              "target": 95,
              "volume": 1186
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 93.93,
              "target": 95,
              "volume": 1212
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 88.74,
              "target": 95,
              "volume": 1101
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 91.25,
              "target": 95,
              "volume": 851
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 81.14,
              "target": 95,
              "volume": 613
            }
          ],
          "volume": 613
        },
        "fv_pas": {
          "value": 63.3,
          "target": 90,
          "delta": -26.7,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 76.31,
              "target": 90,
              "volume": 608
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 66.45,
              "target": 90,
              "volume": 386
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 72.39,
              "target": 90,
              "volume": 493
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 75.6,
              "target": 90,
              "volume": 577
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.09,
              "target": 90,
              "volume": 927
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 75.45,
              "target": 90,
              "volume": 1186
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 75.01,
              "target": 90,
              "volume": 1212
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 72.4,
              "target": 90,
              "volume": 1101
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 66.67,
              "target": 90,
              "volume": 851
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 72.59,
              "target": 90,
              "volume": 613
            }
          ],
          "volume": 613
        },
        "sla_expreso": {
          "value": 78.11,
          "target": 95,
          "volume": 169,
          "status": "danger",
          "delta": -16.89,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 87.13,
              "target": 95,
              "volume": 202
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 81.28,
              "target": 95,
              "volume": 203
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 89.81,
              "target": 95,
              "volume": 265
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 86.58,
              "target": 95,
              "volume": 298
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 78.33,
              "target": 95,
              "volume": 180
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 85.45,
              "target": 95,
              "volume": 275
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 84.02,
              "target": 95,
              "volume": 169
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.62,
              "target": 95,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.4,
              "target": 95,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 78.11,
              "target": 95,
              "volume": 169
            }
          ]
        },
        "fv_expreso": {
          "value": 96.63,
          "target": 90,
          "volume": 169,
          "status": "ok",
          "delta": 6.63,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 84.21,
              "target": 90,
              "volume": 202
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 85,
              "target": 90,
              "volume": 203
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 88.04,
              "target": 90,
              "volume": 265
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 83.9,
              "target": 90,
              "volume": 298
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 86.09,
              "target": 90,
              "volume": 180
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 89.74,
              "target": 90,
              "volume": 275
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 83.33,
              "target": 90,
              "volume": 169
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 84.38,
              "target": 90,
              "volume": 157
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 87.18,
              "target": 90,
              "volume": 181
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 96.63,
              "target": 90,
              "volume": 169
            }
          ]
        },
        "volume": 4266,
        "q": {
          "total": 4266,
          "paq_ar": 3653,
          "pas": 613,
          "expreso": 169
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
          "value": 97.87,
          "target": 95,
          "delta": 2.87,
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
          "volume": 82220
        },
        "fv_paqar": {
          "value": 88.75,
          "target": 90,
          "delta": -1.25,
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
          "volume": 82220
        },
        "sla_pas": {
          "value": 96.38,
          "target": 95,
          "delta": 1.38,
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
          "volume": 15236
        },
        "fv_pas": {
          "value": 63.5,
          "target": 90,
          "delta": -26.5,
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
          "volume": 15236
        },
        "sla_expreso": {
          "value": 87.33,
          "target": 95,
          "volume": 6102,
          "status": "danger",
          "delta": -7.67
        },
        "fv_expreso": {
          "value": 83.78,
          "target": 90,
          "volume": 6102,
          "status": "danger",
          "delta": -6.22
        },
        "volume": 97456,
        "q": {
          "total": 97456,
          "paq_ar": 82220,
          "pas": 15236,
          "expreso": 6102
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 97.99,
          "target": 95,
          "delta": 2.99,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 98.05,
              "target": 95,
              "volume": 5229
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 97.61,
              "target": 95,
              "volume": 5019
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 98.15,
              "target": 95,
              "volume": 4865
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 96.31,
              "target": 95,
              "volume": 5529
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 97.31,
              "target": 95,
              "volume": 6130
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 98.26,
              "target": 95,
              "volume": 8312
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.89,
              "target": 95,
              "volume": 7101
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.6,
              "target": 95,
              "volume": 5592
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.47,
              "target": 95,
              "volume": 5419
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 97.99,
              "target": 95,
              "volume": 4429
            }
          ],
          "volume": 4429
        },
        "fv_paqar": {
          "value": 87.92,
          "target": 90,
          "delta": -2.08,
          "status": "warning",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 86.93,
              "target": 90,
              "volume": 5229
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 87.46,
              "target": 90,
              "volume": 5019
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 87.23,
              "target": 90,
              "volume": 4865
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 88.51,
              "target": 90,
              "volume": 5529
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 86.85,
              "target": 90,
              "volume": 6130
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 87.43,
              "target": 90,
              "volume": 8312
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.88,
              "target": 90,
              "volume": 7101
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 90.17,
              "target": 90,
              "volume": 5592
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.5,
              "target": 90,
              "volume": 5419
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 87.92,
              "target": 90,
              "volume": 4429
            }
          ],
          "volume": 4429
        },
        "sla_pas": {
          "value": 95.88,
          "target": 95,
          "delta": 0.88,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 94.8,
              "target": 95,
              "volume": 524
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 89.57,
              "target": 95,
              "volume": 406
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 94.43,
              "target": 95,
              "volume": 559
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 90.59,
              "target": 95,
              "volume": 815
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 98.29,
              "target": 95,
              "volume": 1120
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 96.68,
              "target": 95,
              "volume": 1394
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 96.36,
              "target": 95,
              "volume": 1207
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 85.89,
              "target": 95,
              "volume": 1146
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 92.87,
              "target": 95,
              "volume": 1108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 93.79,
              "target": 95,
              "volume": 1290
            }
          ],
          "volume": 1290
        },
        "fv_pas": {
          "value": 64.03,
          "target": 90,
          "delta": -25.97,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 68.42,
              "target": 90,
              "volume": 524
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 79.29,
              "target": 90,
              "volume": 406
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 70.16,
              "target": 90,
              "volume": 559
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 70.93,
              "target": 90,
              "volume": 815
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 74.28,
              "target": 90,
              "volume": 1120
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 71.16,
              "target": 90,
              "volume": 1394
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 64.2,
              "target": 90,
              "volume": 1207
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 62.12,
              "target": 90,
              "volume": 1146
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 68.9,
              "target": 90,
              "volume": 1108
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 66.08,
              "target": 90,
              "volume": 1290
            }
          ],
          "volume": 1290
        },
        "sla_expreso": {
          "value": 88.46,
          "target": 95,
          "volume": 312,
          "status": "danger",
          "delta": -6.54,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 91.12,
              "target": 95,
              "volume": 349
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 85.38,
              "target": 95,
              "volume": 390
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 87.61,
              "target": 95,
              "volume": 460
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 79.43,
              "target": 95,
              "volume": 671
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 89.24,
              "target": 95,
              "volume": 381
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 88.66,
              "target": 95,
              "volume": 485
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 88.32,
              "target": 95,
              "volume": 411
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.43,
              "target": 95,
              "volume": 339
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 88.76,
              "target": 95,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.46,
              "target": 95,
              "volume": 312
            }
          ]
        },
        "fv_expreso": {
          "value": 88.16,
          "target": 90,
          "volume": 312,
          "status": "warning",
          "delta": -1.84,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 82.3,
              "target": 90,
              "volume": 349
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 87.61,
              "target": 90,
              "volume": 390
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 82.72,
              "target": 90,
              "volume": 460
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 85.89,
              "target": 90,
              "volume": 671
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 67.7,
              "target": 90,
              "volume": 381
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 71.43,
              "target": 90,
              "volume": 485
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 74.09,
              "target": 90,
              "volume": 411
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 84.09,
              "target": 90,
              "volume": 339
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 83.09,
              "target": 90,
              "volume": 356
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 88.16,
              "target": 90,
              "volume": 312
            }
          ]
        },
        "volume": 5719,
        "q": {
          "total": 5719,
          "paq_ar": 4429,
          "pas": 1290,
          "expreso": 312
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
          "value": 96.98,
          "target": 95,
          "delta": 1.98,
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
          "volume": 30414
        },
        "fv_paqar": {
          "value": 85.14,
          "target": 90,
          "delta": -4.86,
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
          "volume": 30414
        },
        "sla_pas": {
          "value": 72.43,
          "target": 95,
          "delta": -22.57,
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
          "volume": 631
        },
        "fv_pas": {
          "value": 65.93,
          "target": 90,
          "delta": -24.07,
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
          "volume": 631
        },
        "sla_expreso": {
          "value": 60.84,
          "target": 95,
          "volume": 807,
          "status": "danger",
          "delta": -34.16
        },
        "fv_expreso": {
          "value": 75.59,
          "target": 90,
          "volume": 807,
          "status": "danger",
          "delta": -14.41
        },
        "volume": 31045,
        "q": {
          "total": 31045,
          "paq_ar": 30414,
          "pas": 631,
          "expreso": 807
        }
      },
      "dia_puro": {
        "sla_paqar": {
          "value": 96.78,
          "target": 95,
          "delta": 1.78,
          "status": "ok",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 96.98,
              "target": 95,
              "volume": 1887
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 97.26,
              "target": 95,
              "volume": 1787
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 95.96,
              "target": 95,
              "volume": 1756
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 96.92,
              "target": 95,
              "volume": 2239
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 96.69,
              "target": 95,
              "volume": 2082
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 97.9,
              "target": 95,
              "volume": 1807
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 97.74,
              "target": 95,
              "volume": 1772
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 97.26,
              "target": 95,
              "volume": 2046
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 97.5,
              "target": 95,
              "volume": 1963
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 96.78,
              "target": 95,
              "volume": 1709
            }
          ],
          "volume": 1709
        },
        "fv_paqar": {
          "value": 86.95,
          "target": 90,
          "delta": -3.05,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 87,
              "target": 90,
              "volume": 1887
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 86.72,
              "target": 90,
              "volume": 1787
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 85.36,
              "target": 90,
              "volume": 1756
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 81.62,
              "target": 90,
              "volume": 2239
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 81.12,
              "target": 90,
              "volume": 2082
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 83.27,
              "target": 90,
              "volume": 1807
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 82.32,
              "target": 90,
              "volume": 1772
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 86.1,
              "target": 90,
              "volume": 2046
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 86.21,
              "target": 90,
              "volume": 1963
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 86.95,
              "target": 90,
              "volume": 1709
            }
          ],
          "volume": 1709
        },
        "sla_pas": {
          "value": 81.39,
          "target": 95,
          "delta": -13.61,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 41.73,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 56.67,
              "target": 95,
              "volume": 32
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 66.67,
              "target": 95,
              "volume": 12
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 53.97,
              "target": 95,
              "volume": 24
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 71.53,
              "target": 95,
              "volume": 34
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 95.4,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 81.24,
              "target": 95,
              "volume": 50
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 76.67,
              "target": 95,
              "volume": 24
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 63.1,
              "target": 95,
              "volume": 25
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 76.19,
              "target": 95,
              "volume": 43
            }
          ],
          "volume": 43
        },
        "fv_pas": {
          "value": 55.81,
          "target": 90,
          "delta": -34.19,
          "status": "danger",
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 59.27,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 85.83,
              "target": 90,
              "volume": 32
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 72,
              "target": 90,
              "volume": 12
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 48.81,
              "target": 90,
              "volume": 24
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 52.24,
              "target": 90,
              "volume": 34
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 54.26,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 62.33,
              "target": 90,
              "volume": 50
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 49,
              "target": 90,
              "volume": 24
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 60.24,
              "target": 90,
              "volume": 25
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 70.27,
              "target": 90,
              "volume": 43
            }
          ],
          "volume": 43
        },
        "sla_expreso": {
          "value": 54,
          "target": 95,
          "volume": 50,
          "status": "danger",
          "delta": -41,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 74.36,
              "target": 95,
              "volume": 39
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 73.13,
              "target": 95,
              "volume": 67
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 62.71,
              "target": 95,
              "volume": 59
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 59.38,
              "target": 95,
              "volume": 64
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.04,
              "target": 95,
              "volume": 53
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 68.09,
              "target": 95,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 69.05,
              "target": 95,
              "volume": 42
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 65.79,
              "target": 95,
              "volume": 38
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 47.73,
              "target": 95,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 54,
              "target": 95,
              "volume": 50
            }
          ]
        },
        "fv_expreso": {
          "value": 63.64,
          "target": 90,
          "volume": 50,
          "status": "danger",
          "delta": -26.36,
          "series": [
            {
              "dateLabel": "12 Nov",
              "isoDate": "2026-11-12",
              "value": 80,
              "target": 90,
              "volume": 39
            },
            {
              "dateLabel": "13 Nov",
              "isoDate": "2026-11-13",
              "value": 70.59,
              "target": 90,
              "volume": 67
            },
            {
              "dateLabel": "16 Nov",
              "isoDate": "2026-11-16",
              "value": 82.35,
              "target": 90,
              "volume": 59
            },
            {
              "dateLabel": "17 Nov",
              "isoDate": "2026-11-17",
              "value": 62.5,
              "target": 90,
              "volume": 64
            },
            {
              "dateLabel": "18 Nov",
              "isoDate": "2026-11-18",
              "value": 66.67,
              "target": 90,
              "volume": 53
            },
            {
              "dateLabel": "19 Nov",
              "isoDate": "2026-11-19",
              "value": 66.67,
              "target": 90,
              "volume": 47
            },
            {
              "dateLabel": "20 Nov",
              "isoDate": "2026-11-20",
              "value": 58.33,
              "target": 90,
              "volume": 42
            },
            {
              "dateLabel": "24 Nov",
              "isoDate": "2026-11-24",
              "value": 55,
              "target": 90,
              "volume": 38
            },
            {
              "dateLabel": "25 Nov",
              "isoDate": "2026-11-25",
              "value": 80,
              "target": 90,
              "volume": 44
            },
            {
              "dateLabel": "26 Nov",
              "isoDate": "2026-11-26",
              "value": 63.64,
              "target": 90,
              "volume": 50
            }
          ]
        },
        "volume": 1752,
        "q": {
          "total": 1752,
          "paq_ar": 1709,
          "pas": 43,
          "expreso": 50
        }
      }
    }
  ],
  "series": {
    "slaPaq": {
      "Último día operativo": [
        [
          "12 Nov",
          97.66,
          25162
        ],
        [
          "13 Nov",
          97.56,
          24295
        ],
        [
          "16 Nov",
          97.65,
          23085
        ],
        [
          "17 Nov",
          96.91,
          25994
        ],
        [
          "18 Nov",
          97.5,
          29553
        ],
        [
          "19 Nov",
          97.84,
          38060
        ],
        [
          "20 Nov",
          97.5,
          29930
        ],
        [
          "24 Nov",
          97.27,
          25946
        ],
        [
          "25 Nov",
          97.38,
          25154
        ],
        [
          "26 Nov",
          97.13,
          20897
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
          "12 Nov",
          88.49,
          25162
        ],
        [
          "13 Nov",
          88.08,
          24295
        ],
        [
          "16 Nov",
          88.29,
          23085
        ],
        [
          "17 Nov",
          87.27,
          25994
        ],
        [
          "18 Nov",
          87.98,
          29553
        ],
        [
          "19 Nov",
          88.45,
          38060
        ],
        [
          "20 Nov",
          88.74,
          29930
        ],
        [
          "24 Nov",
          89.04,
          25946
        ],
        [
          "25 Nov",
          88.57,
          25154
        ],
        [
          "26 Nov",
          88.84,
          20897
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
          "12 Nov",
          80.07,
          3337
        ],
        [
          "13 Nov",
          79.15,
          2451
        ],
        [
          "16 Nov",
          90.36,
          3401
        ],
        [
          "17 Nov",
          92.32,
          3500
        ],
        [
          "18 Nov",
          95.35,
          5246
        ],
        [
          "19 Nov",
          94.78,
          6608
        ],
        [
          "20 Nov",
          91.71,
          6279
        ],
        [
          "24 Nov",
          91.13,
          5569
        ],
        [
          "25 Nov",
          93.37,
          5728
        ],
        [
          "26 Nov",
          90.22,
          5095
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
          "12 Nov",
          65.18,
          3337
        ],
        [
          "13 Nov",
          63.57,
          2451
        ],
        [
          "16 Nov",
          67.07,
          3401
        ],
        [
          "17 Nov",
          67.54,
          3500
        ],
        [
          "18 Nov",
          67.44,
          5246
        ],
        [
          "19 Nov",
          66.63,
          6608
        ],
        [
          "20 Nov",
          65.65,
          6279
        ],
        [
          "24 Nov",
          65.52,
          5569
        ],
        [
          "25 Nov",
          65.82,
          5728
        ],
        [
          "26 Nov",
          65.67,
          5095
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
          "12 Nov",
          85.51,
          1132
        ],
        [
          "13 Nov",
          78.75,
          1313
        ],
        [
          "16 Nov",
          83.83,
          1515
        ],
        [
          "17 Nov",
          80.65,
          2010
        ],
        [
          "18 Nov",
          79.8,
          1223
        ],
        [
          "19 Nov",
          83.64,
          1595
        ],
        [
          "20 Nov",
          81.99,
          1177
        ],
        [
          "24 Nov",
          80.72,
          1022
        ],
        [
          "25 Nov",
          78.07,
          1140
        ],
        [
          "26 Nov",
          75,
          988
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
          "12 Nov",
          83.87,
          1132
        ],
        [
          "13 Nov",
          84.63,
          1313
        ],
        [
          "16 Nov",
          86.02,
          1515
        ],
        [
          "17 Nov",
          84.31,
          2010
        ],
        [
          "18 Nov",
          81.03,
          1223
        ],
        [
          "19 Nov",
          83.56,
          1595
        ],
        [
          "20 Nov",
          80.46,
          1177
        ],
        [
          "24 Nov",
          83.63,
          1022
        ],
        [
          "25 Nov",
          84.65,
          1140
        ],
        [
          "26 Nov",
          84.91,
          988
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
  }
};